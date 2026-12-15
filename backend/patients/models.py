
from django.db import models


class Patient(models.Model):

    GENDER_CHOICES = [
        ('Male', 'Male'),
        ('Female', 'Female'),
        ('Other', 'Other'),
    ]

    STATUS_CHOICES = [
        ('Admitted', 'Admitted'),
        ('Discharged', 'Discharged'),
    ]

    WARD_CHOICES = [
        ('General Ward', 'General Ward'),
        ('ICU', 'ICU'),
        ('Private Ward', 'Private Ward'),
        ('Emergency Ward', 'Emergency Ward'),
    ]

    DEPARTMENT_CHOICES = [
        ('Cardiology', 'Cardiology'),
        ('Neurology', 'Neurology'),
        ('Orthopedics', 'Orthopedics'),
        ('Pediatrics', 'Pediatrics'),
        ('General Medicine', 'General Medicine'),
    ]

    DOCTOR_CHOICES = [
        ('Dr. Kumar', 'Dr. Kumar'),
        ('Dr. Priya', 'Dr. Priya'),
        ('Dr. Raj', 'Dr. Raj'),
        ('Dr. Anjali', 'Dr. Anjali'),
    ]

    name = models.CharField(max_length=100)
    age = models.PositiveSmallIntegerField()
    gender = models.CharField(max_length=10, choices=GENDER_CHOICES)
    ward = models.CharField(max_length=50, choices=WARD_CHOICES)
    department = models.CharField(max_length=50, choices=DEPARTMENT_CHOICES)
    doctor = models.CharField(max_length=100, choices=DOCTOR_CHOICES)
    admission_date = models.DateField()
    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='Admitted'
    )

    def __str__(self):
        return self.name
