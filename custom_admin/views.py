from django.shortcuts import render
from django.contrib.auth.decorators import login_required, user_passes_test
from django.contrib import messages
from django.db.models import Count
from users.models import CustomUser
from images.models import Patient, RetinaImage
from detection.models import DetectionResult

def admin_required(function):
    actual_decorator = user_passes_test(
        lambda u: u.is_authenticated and u.role == 'admin',
        login_url='/users/login/'
    )
    return actual_decorator(function)

@login_required
@admin_required
def admin_dashboard(request):
    total_users = CustomUser.objects.count()
    total_patients = Patient.objects.count()
    total_images = RetinaImage.objects.count()
    total_detections = DetectionResult.objects.count()
    
    recent_users = CustomUser.objects.order_by('-date_joined')[:5]
    recent_images = RetinaImage.objects.select_related('patient', 'uploaded_by').order_by('-upload_date')[:5]
    
    context = {
        'total_users': total_users,
        'total_patients': total_patients,
        'total_images': total_images,
        'total_detections': total_detections,
        'recent_users': recent_users,
        'recent_images': recent_images,
    }
    
    return render(request, 'custom_admin/dashboard.html', context)

@login_required
@admin_required
def user_management(request):
    users = CustomUser.objects.all()
    return render(request, 'custom_admin/user_management.html', {'users': users})

@login_required
@admin_required
def system_monitoring(request):
    return render(request, 'custom_admin/system_monitoring.html')