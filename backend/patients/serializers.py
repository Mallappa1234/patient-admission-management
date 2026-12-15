
from rest_framework import serializers
from django.utils import timezone
from .models import Patient


class PatientSerializer(serializers.ModelSerializer):

    class Meta:
        model = Patient
        fields = '__all__'

    def validate_name(self, value):
        if not value.strip():
            raise serializers.ValidationError("Name is required.")

        if not all(char.isalpha() or char.isspace() for char in value):
            raise serializers.ValidationError(
                "Name must contain letters only."
            )

        return value.strip()

    def validate_age(self, value):
        if value < 0 or value > 120:
            raise serializers.ValidationError(
                "Age must be between 0 and 120."
            )
        return value

    def validate_admission_date(self, value):
        if value > timezone.localdate():
            raise serializers.ValidationError(
                "Admission date cannot be in the future."
            )
        return value
