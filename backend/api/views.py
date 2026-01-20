from datetime import datetime, timedelta, timezone as dt_timezone
from django.conf import settings
from django.contrib.auth.models import User
from django.core.cache import cache
from django.db import transaction
from django.utils import timezone
from django.contrib.postgres.search import SearchQuery, SearchRank
from rest_framework import generics, status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from api.models import CallLog, Invite, KBEntry
from api.permissions import IsStaff
from api.serializers import (
    CallLogSerializer,
    ContactSerializer,
    InviteAcceptSerializer,
    InviteCreateSerializer,
    KBEntrySerializer,
)
from api.services.resend import send_contact_email, send_invite_email


class HealthView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        return Response({"status": "ok"})


class InviteCreateView(APIView):
    permission_classes = [IsStaff]

    def post(self, request):
        serializer = InviteCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        email = serializer.validated_data["email"]

        expires_at = timezone.now() + timedelta(hours=settings.INVITE_EXPIRY_HOURS)
        invite = Invite.objects.create(
            email=email,
            expires_at=expires_at,
            created_by=request.user,
        )

        invite_link = f"{settings.INVITE_BASE_URL}?token={invite.token}"
        send_invite_email(email, invite_link)

        return Response(
            {"email": email, "token": str(invite.token), "expires_at": invite.expires_at},
            status=status.HTTP_201_CREATED,
        )


class InviteAcceptView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = InviteAcceptSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        invite = serializer.validated_data["invite"]
        password = serializer.validated_data["password"]

        with transaction.atomic():
            user = User.objects.create_user(
                username=invite.email,
                email=invite.email,
                password=password,
                is_staff=True,
            )
            invite.mark_used()

        return Response(
            {"id": user.id, "email": user.email},
            status=status.HTTP_201_CREATED,
        )


def _parse_datetime(value):
    if not value:
        return None
    if isinstance(value, (int, float)):
        return datetime.fromtimestamp(value, tz=dt_timezone.utc)
    if isinstance(value, str):
        raw = value.replace("Z", "+00:00")
        try:
            parsed = datetime.fromisoformat(raw)
        except ValueError:
            return None
        if parsed.tzinfo is None:
            parsed = parsed.replace(tzinfo=dt_timezone.utc)
        return parsed
    return None


def _parse_duration(value):
    if value is None:
        return None
    if isinstance(value, (int, float)):
        return int(value)
    if isinstance(value, str) and value.isdigit():
        return int(value)
    return None


def _get_first(payload, keys):
    for key in keys:
        if key in payload and payload[key]:
            return payload[key]
    return None


class RetellWebhookView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        payload = request.data if isinstance(request.data, dict) else {}
        external_id = _get_first(payload, ["external_id", "call_id", "id"])
        if not external_id:
            return Response({"detail": "external_id missing"}, status=status.HTTP_400_BAD_REQUEST)

        started_at = _parse_datetime(
            _get_first(payload, ["started_at", "start_time", "startedAt"])
        )
        ended_at = _parse_datetime(_get_first(payload, ["ended_at", "end_time", "endedAt"]))

        call_log, _ = CallLog.objects.update_or_create(
            external_id=str(external_id),
            defaults={
                "raw_payload": payload,
                "phone_number": str(
                    _get_first(payload, ["from", "caller", "caller_number", "phone_number"]) or ""
                ),
                "started_at": started_at,
                "ended_at": ended_at,
                "duration_seconds": _parse_duration(
                    _get_first(payload, ["duration", "duration_seconds", "durationSeconds"])
                ),
                "transcript": str(_get_first(payload, ["transcript", "call_transcript"]) or ""),
                "recording_url": str(
                    _get_first(payload, ["recording_url", "recordingUrl", "recording"]) or ""
                ),
            },
        )

        return Response({"id": call_log.id}, status=status.HTTP_200_OK)


class CallLogListView(generics.ListAPIView):
    permission_classes = [IsStaff]
    serializer_class = CallLogSerializer

    def get_queryset(self):
        queryset = CallLog.objects.all()
        start_date = self.request.query_params.get("start_date")
        end_date = self.request.query_params.get("end_date")
        reviewed = self.request.query_params.get("reviewed")

        if start_date:
            parsed = _parse_datetime(start_date)
            if parsed:
                queryset = queryset.filter(created_at__gte=parsed)
        if end_date:
            parsed = _parse_datetime(end_date)
            if parsed:
                queryset = queryset.filter(created_at__lte=parsed)
        if reviewed is not None:
            if reviewed.lower() in ("true", "1", "yes"):
                queryset = queryset.filter(reviewed=True)
            elif reviewed.lower() in ("false", "0", "no"):
                queryset = queryset.filter(reviewed=False)

        return queryset


class KBEntryListCreateView(generics.ListCreateAPIView):
    permission_classes = [IsStaff]
    serializer_class = KBEntrySerializer
    queryset = KBEntry.objects.all()


class KBEntryDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = [IsStaff]
    serializer_class = KBEntrySerializer
    queryset = KBEntry.objects.all()


class KBEntrySearchView(APIView):
    permission_classes = [IsStaff]

    def get(self, request):
        query_text = request.query_params.get("q", "").strip()
        if not query_text:
            return Response({"results": []})

        query = SearchQuery(query_text)
        results = (
            KBEntry.objects.annotate(rank=SearchRank("search_vector", query))
            .filter(search_vector=query)
            .order_by("-rank")[:50]
        )
        serializer = KBEntrySerializer(results, many=True)
        return Response({"results": serializer.data})


class ContactView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = ContactSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        if serializer.validated_data.get("website"):
            return Response({"status": "ok"}, status=status.HTTP_200_OK)

        client_ip = request.META.get("REMOTE_ADDR", "unknown")
        cache_key = f"contact:{client_ip}"
        current = cache.get(cache_key, 0)
        if current >= settings.CONTACT_RATE_LIMIT_PER_HOUR:
            return Response({"detail": "Rate limit exceeded."}, status=status.HTTP_429_TOO_MANY_REQUESTS)

        cache.set(cache_key, current + 1, timeout=60 * 60)

        send_contact_email(
            sender_email=serializer.validated_data["email"],
            name=serializer.validated_data["name"],
            message=serializer.validated_data["message"],
        )
        return Response({"status": "sent"}, status=status.HTTP_200_OK)

