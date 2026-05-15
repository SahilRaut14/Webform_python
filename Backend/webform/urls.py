from django.urls import path
from .views import submit_form, get_forms

urlpatterns = [
    path('submit/', submit_form),
    path('forms/', get_forms),
]


#we are required set up passwords to mark the sustem update!

