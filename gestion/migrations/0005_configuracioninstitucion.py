# Generated manually for ConfiguracionInstitucion model

from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('gestion', '0004_remove_estudiante_fields'),
    ]

    operations = [
        migrations.CreateModel(
            name='ConfiguracionInstitucion',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('nombre_institucion', models.CharField(default='Institución Educativa', max_length=200)),
                ('periodo_lectivo_actual', models.CharField(default='2025-2026', max_length=20)),
                ('direccion', models.TextField(blank=True, null=True)),
                ('telefono', models.CharField(blank=True, max_length=20, null=True)),
                ('email', models.EmailField(blank=True, max_length=254, null=True)),
            ],
            options={
                'verbose_name': 'Configuración de la Institución',
                'verbose_name_plural': 'Configuración de la Institución',
            },
        ),
    ]