from django.contrib import admin
from .models import UserProfile, Store, SavedStore, PrintTemplate, Order

# Register your models here.

@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = ['user', 'user_type', 'phone_number', 'created_at']
    list_filter = ['user_type', 'created_at']
    search_fields = ['user__username', 'user__email', 'phone_number']
    readonly_fields = ['created_at', 'updated_at']

@admin.register(Store)
class StoreAdmin(admin.ModelAdmin):
    list_display = ['name', 'shopkeeper', 'phone_number', 'is_active', 'created_at']
    list_filter = ['is_active', 'created_at']
    search_fields = ['name', 'shopkeeper__username', 'address', 'phone_number']
    readonly_fields = ['created_at']

@admin.register(SavedStore)
class SavedStoreAdmin(admin.ModelAdmin):
    list_display = ['user', 'store', 'saved_at']
    list_filter = ['saved_at']
    search_fields = ['user__username', 'store__name']
    readonly_fields = ['saved_at']

@admin.register(PrintTemplate)
class PrintTemplateAdmin(admin.ModelAdmin):
    list_display = ['name', 'shopkeeper', 'price', 'is_active', 'created_at']
    list_filter = ['is_active', 'created_at']
    search_fields = ['name', 'shopkeeper__username', 'description']
    readonly_fields = ['created_at']

@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ['order_number', 'customer', 'store', 'status', 'total_price', 'created_at']
    list_filter = ['status', 'created_at']
    search_fields = ['order_number', 'customer__username', 'store__name', 'description']
    readonly_fields = ['order_number', 'created_at', 'updated_at']
    list_editable = ['status']
