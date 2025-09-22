from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import Plant

class FetchDataView(APIView):
    authentication_classes = []  # no auth for now
    permission_classes = []      # no permissions

    def post(self, request):
        input_value = request.data.get("org_name")
        if not input_value:
            return Response({"error": "Value is required"}, status=status.HTTP_400_BAD_REQUEST)

        try:
            # Match against org_name column (case-insensitive)
            plant = Plant.objects.get(org_name__iexact=input_value)

            result = {
                "id": plant.id,
                "org_name": plant.org_name,
                "trivial_name": plant.trivial_name,
                "scientific_name": plant.scientific_name,
                "origin": plant.origin,
                "uses": plant.uses,
                "benefits": plant.benefits,
                "side_effects": plant.side_effects,
                "source": plant.source,
                "created_at": plant.created_at,
            }
            return Response(result, status=status.HTTP_200_OK)

        except Plant.DoesNotExist:
            return Response({"error": "No data found"}, status=status.HTTP_404_NOT_FOUND)

