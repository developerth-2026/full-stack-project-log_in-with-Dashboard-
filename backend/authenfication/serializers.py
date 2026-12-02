from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers

from profiles.models import Profile


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, validators=[validate_password])

    class Meta:
        model = Profile
        fields = (
            "id", "username", "password",
            "firstname", "lastname", "phone", "email", "number_id", "job",
        )
        read_only_fields = ("id",)

    def create(self, validated_data):
        return Profile.objects.create_user(**validated_data)


class ProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = Profile
        fields = (
            "id", "username",
            "firstname", "lastname", "phone", "email", "number_id", "job",
        )
        read_only_fields = ("id", "username")