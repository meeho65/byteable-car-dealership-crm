from django.db import models

# Create your models here.
class Customer(models.Model):
    id = models.BigAutoField(primary_key=True)
    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=15)
    def __str__(self):
        return self.name

class Vehicle(models.Model):
    id = models.BigAutoField(primary_key=True)
    customer = models.ForeignKey(Customer, on_delete=models.CASCADE)
    make = models.CharField(max_length=50)
    model = models.CharField(max_length=50)
    year = models.IntegerField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    picture = models.ImageField(upload_to="vehicles/", blank=True, null=True)

    # ✅ NEW: AI / manual description
    description = models.TextField(blank=True, null=True)

    def __str__(self):
        return f"{self.make} {self.model} ({self.year})"
