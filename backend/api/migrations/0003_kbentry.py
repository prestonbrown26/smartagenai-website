from django.db import migrations, models
import django.contrib.postgres.search
import django.contrib.postgres.indexes


class Migration(migrations.Migration):
    dependencies = [
        ("api", "0002_calllog"),
    ]

    operations = [
        migrations.CreateModel(
            name="KBEntry",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("title", models.CharField(max_length=255)),
                ("content", models.TextField()),
                ("search_vector", django.contrib.postgres.search.SearchVectorField(blank=True, null=True)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("updated_at", models.DateTimeField(auto_now=True)),
            ],
            options={"ordering": ["-created_at"]},
        ),
        migrations.AddIndex(
            model_name="kbentry",
            index=django.contrib.postgres.indexes.GinIndex(fields=["search_vector"], name="kbentry_search_vector_gin"),
        ),
    ]

