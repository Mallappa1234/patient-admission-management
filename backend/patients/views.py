
from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework import status

from .models import Patient
from .serializers import PatientSerializer


class PatientViewSet(viewsets.ModelViewSet):
    queryset = Patient.objects.all().order_by('-id')
    serializer_class = PatientSerializer

    def get_queryset(self):
        queryset = super().get_queryset()

        name = self.request.query_params.get('search')
        ward = self.request.query_params.get('ward')
        department = self.request.query_params.get('department')
        doctor = self.request.query_params.get('doctor')

        if name:
            queryset = queryset.filter(name__icontains=name)

        if ward:
            queryset = queryset.filter(ward=ward)

        if department:
            queryset = queryset.filter(department=department)

        if doctor:
            queryset = queryset.filter(doctor=doctor)

        return queryset

    @action(detail=True, methods=['patch'])
    def discharge(self, request, pk=None):
        patient = self.get_object()
        patient.status = 'Discharged'
        patient.save()

        return Response({
            'message': 'Patient discharged successfully.',
            'patient': PatientSerializer(patient).data
        }, status=status.HTTP_200_OK)
