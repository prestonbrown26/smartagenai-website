from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView

from api.auth import StaffTokenObtainPairView
from api.views import (
    CallLogListView,
    ContactView,
    HealthView,
    InviteAcceptView,
    InviteCreateView,
    KBEntryDetailView,
    KBEntryListCreateView,
    KBEntrySearchView,
    RetellWebhookView,
)

urlpatterns = [
    path("health/", HealthView.as_view(), name="health"),
    path("invites/", InviteCreateView.as_view(), name="invite-create"),
    path("invites/accept/", InviteAcceptView.as_view(), name="invite-accept"),
    path("auth/token/", StaffTokenObtainPairView.as_view(), name="token-obtain-pair"),
    path("auth/token/refresh/", TokenRefreshView.as_view(), name="token-refresh"),
    path("webhooks/retell/", RetellWebhookView.as_view(), name="retell-webhook"),
    path("call-logs/", CallLogListView.as_view(), name="call-log-list"),
    path("kb/", KBEntryListCreateView.as_view(), name="kb-list-create"),
    path("kb/search/", KBEntrySearchView.as_view(), name="kb-search"),
    path("kb/<int:pk>/", KBEntryDetailView.as_view(), name="kb-detail"),
    path("contact/", ContactView.as_view(), name="contact"),
]

