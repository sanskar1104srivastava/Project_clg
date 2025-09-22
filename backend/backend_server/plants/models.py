from django.db import models

from django.db import models

class Plant(models.Model):
    org_name = models.CharField(max_length=100)
    trivial_name = models.CharField(max_length=100)
    scientific_name = models.CharField(max_length=100)
    origin = models.CharField(max_length=100)
    uses = models.CharField(max_length=200)
    benefits = models.TextField()
    side_effects = models.TextField()
    source = models.CharField(max_length=300)
    created_at = models.DateField(auto_now_add=True)  # optional, auto timestamp



    def __str__(self):
        return self.org_name

    class Meta:
        db_table = 'medicinal_plants'
        managed = False 