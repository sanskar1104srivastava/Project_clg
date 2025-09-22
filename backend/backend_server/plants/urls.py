from django.urls import path
from .views import FetchDataView

urlpatterns = [
    path("api/fetch-data/", FetchDataView.as_view(), name="fetch-data"),
]
