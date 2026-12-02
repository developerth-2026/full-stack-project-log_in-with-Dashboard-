from django.db import models
from django.contrib.auth.models import AbstractUser
import uuid

class Profile(AbstractUser):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    firstname = models.CharField(max_length=50, blank=False)
    lastname = models.CharField(max_length=50, blank=False)
    phone = models.CharField(max_length=12, blank=True)
    email = models.EmailField(unique=True, blank=False)
    number_id = models.CharField(max_length=12, unique=True, blank=False)
    job = models.CharField(max_length=50, blank=True)

    def __str__(self):
        return f"{self.firstname} {self.lastname}"