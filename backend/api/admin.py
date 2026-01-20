from django.contrib import admin

from api.models import CallLog, Invite, KBEntry


@admin.register(Invite)
class InviteAdmin(admin.ModelAdmin):
    list_display = ("email", "token", "expires_at", "used_at", "created_at")
    search_fields = ("email", "token")
    readonly_fields = ("token", "created_at", "used_at")


@admin.register(CallLog)
class CallLogAdmin(admin.ModelAdmin):
    list_display = ("external_id", "phone_number", "started_at", "reviewed", "created_at")
    search_fields = ("external_id", "phone_number")
    list_filter = ("reviewed",)
    readonly_fields = ("raw_payload", "created_at", "updated_at")


@admin.register(KBEntry)
class KBEntryAdmin(admin.ModelAdmin):
    list_display = ("title", "created_at", "updated_at")
    search_fields = ("title", "content")

