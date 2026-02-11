from django.urls import path
from .views import customer_detail, customers, vehicle_detail, vehicles

urlpatterns = [
    path("customers/", customers),
    path("customers/<int:pk>/", customer_detail),
    path("vehicles/", vehicles),
    path("vehicles/<int:pk>/", vehicle_detail),
]
