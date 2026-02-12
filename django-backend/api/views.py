from rest_framework.decorators import api_view, parser_classes
from rest_framework.parsers import JSONParser, FormParser, MultiPartParser
from rest_framework.response import Response
from rest_framework import status
from .models import Customer, Vehicle
from .serializers import CustomerSerializer, VehicleSerializer
from .ai import generate_vehicle_description

@api_view(["GET", "POST"])
@parser_classes([MultiPartParser, FormParser, JSONParser])
def vehicles(request):
    if request.method == "GET":
        vehicles_qs = Vehicle.objects.all()
        serializer = VehicleSerializer(vehicles_qs, many=True)
        return Response(serializer.data)

    # If description not provided, generate it
    data = request.data.copy()
    if not data.get("description"):
        make = data.get("make", "")
        model = data.get("model", "")
        year = data.get("year", "")
        price = data.get("price", "")
        data["description"] = generate_vehicle_description(make, model, year, price)

    serializer = VehicleSerializer(data=data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(["GET", "POST"])
@parser_classes([JSONParser, FormParser])   # form-style posting for customers
def customers(request):
    if request.method == "GET":
        customers_qs = Customer.objects.all()
        serializer = CustomerSerializer(customers_qs, many=True)
        return Response(serializer.data)

    serializer = CustomerSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["GET", "POST"])
@parser_classes([MultiPartParser, FormParser, JSONParser])  # allows file upload + form fields + JSON
def vehicles(request):
    if request.method == "GET":
        vehicles_qs = Vehicle.objects.all()
        serializer = VehicleSerializer(vehicles_qs, many=True)
        return Response(serializer.data)

    serializer = VehicleSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(["GET", "PATCH", "PUT", "DELETE"])
@parser_classes([JSONParser, FormParser])
def customer_detail(request, pk):
    try:
        customer = Customer.objects.get(pk=pk)
    except Customer.DoesNotExist:
        return Response({"detail": "Not found"}, status=status.HTTP_404_NOT_FOUND)

    if request.method == "GET":
        return Response(CustomerSerializer(customer).data)

    if request.method in ["PATCH", "PUT"]:
        serializer = CustomerSerializer(customer, data=request.data, partial=(request.method == "PATCH"))
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    # DELETE
    customer.delete()
    return Response(status=status.HTTP_204_NO_CONTENT)

@api_view(["GET", "PATCH", "PUT", "DELETE"])
@parser_classes([MultiPartParser, FormParser, JSONParser])
def vehicle_detail(request, pk):
    try:
        vehicle = Vehicle.objects.get(pk=pk)
    except Vehicle.DoesNotExist:
        return Response({"detail": "Not found"}, status=status.HTTP_404_NOT_FOUND)

    if request.method == "GET":
        return Response(VehicleSerializer(vehicle).data)

    if request.method in ["PATCH", "PUT"]:
        serializer = VehicleSerializer(vehicle, data=request.data, partial=(request.method == "PATCH"))
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    # DELETE
    vehicle.delete()
    return Response(status=status.HTTP_204_NO_CONTENT)