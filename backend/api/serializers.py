from django.contrib.auth.models import User
from rest_framework import serializers

from api.models import CallLog, Invite, KBEntry


class InviteCreateSerializer(serializers.Serializer):
    email = serializers.EmailField()


class InviteAcceptSerializer(serializers.Serializer):
    token = serializers.UUIDField()
    password = serializers.CharField(min_length=8, write_only=True)

    def validate(self, attrs):
        token = attrs["token"]
        invite = Invite.objects.filter(token=token).first()
        if not invite:
            raise serializers.ValidationError("Invite token not found.")
        if not invite.is_valid:
            raise serializers.ValidationError("Invite token is expired or used.")
        if User.objects.filter(email=invite.email).exists():
            raise serializers.ValidationError("User already exists.")
        attrs["invite"] = invite
        return attrs


class CallLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = CallLog
        fields = [
            "id",
            "external_id",
            "phone_number",
            "started_at",
            "ended_at",
            "duration_seconds",
            "transcript",
            "recording_url",
            "reviewed",
            "created_at",
        ]


class KBEntrySerializer(serializers.ModelSerializer):
    class Meta:
        model = KBEntry
        fields = ["id", "title", "content", "created_at", "updated_at"]


class ContactSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=255)
    email = serializers.EmailField()
    message = serializers.CharField()
    website = serializers.CharField(required=False, allow_blank=True)

