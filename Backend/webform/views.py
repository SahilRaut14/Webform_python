from rest_framework.response import Response
from rest_framework.decorators import api_view
from rest_framework import status

from .models import Contact
from .serializers import ContactSerializer


@api_view(['POST'])
def submit_form(request):

    serializer = ContactSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response(
            {"message": "Form submitted successfully"},
            status=status.HTTP_201_CREATED
        )

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
def get_forms(request):

    contacts = Contact.objects.all()
    serializer = ContactSerializer(contacts, many=True)

    return Response(serializer.data)