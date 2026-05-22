from django.db import models
from django.contrib.auth.models import AbstractUser

class CustomUser(AbstractUser):
    """
    Custom user model for the Diabetic Retinopathy system.
    Extends the default Django AbstractUser to include role-based access control
    and contact information.
    """
    ROLE_CHOICES = (
        ('Clinician', 'Clinician'),
        ('Ophthalmologist', 'Ophthalmologist'), # Fixed spelling of Ophthalmologist
        ('admin', 'Administrator'),
    )
    role = models.CharField(
        max_length=20, 
        choices=ROLE_CHOICES, 
        default='Clinician', # Fixed case to match choices
        help_text="The user's role within the system."
    )
    phone = models.CharField(max_length=15, blank=True, help_text="Contact phone number.")
    department = models.CharField(max_length=100, blank=True, help_text="Associated department.")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = 'User'
        verbose_name_plural = 'Users'

    def __str__(self):
        return f"{self.get_full_name() or self.username} ({self.get_role_display()})"