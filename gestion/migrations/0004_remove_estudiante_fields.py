# Generated migration to remove unnecessary fields from Estudiante model

from django.db import migrations


class Migration(migrations.Migration):

    dependencies = [
        ('gestion', '0003_alter_estudiante_representante_telefono_and_more'),
    ]

    operations = [
        migrations.RemoveField(
            model_name='estudiante',
            name='sexo',
        ),
        migrations.RemoveField(
            model_name='estudiante',
            name='nacionalidad',
        ),
        migrations.RemoveField(
            model_name='estudiante',
            name='fecha_nacimiento',
        ),
        migrations.RemoveField(
            model_name='estudiante',
            name='discapacidad',
        ),
        migrations.RemoveField(
            model_name='estudiante',
            name='observaciones',
        ),
        migrations.RemoveField(
            model_name='estudiante',
            name='telefono',
        ),
        migrations.RemoveField(
            model_name='estudiante',
            name='hermanos',
        ),
        migrations.RemoveField(
            model_name='estudiante',
            name='repitencia',
        ),
        migrations.RemoveField(
            model_name='estudiante',
            name='canton',
        ),
        migrations.RemoveField(
            model_name='estudiante',
            name='direccion',
        ),
        migrations.RemoveField(
            model_name='estudiante',
            name='representante_cedula',
        ),
        migrations.RemoveField(
            model_name='estudiante',
            name='representante_apellidos',
        ),
        migrations.RemoveField(
            model_name='estudiante',
            name='representante_nombres',
        ),
        migrations.RemoveField(
            model_name='estudiante',
            name='parentesco',
        ),
        migrations.RemoveField(
            model_name='estudiante',
            name='representante_telefono',
        ),
    ]