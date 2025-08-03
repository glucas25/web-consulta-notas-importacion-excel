from django.core.management.base import BaseCommand
from gestion.import_data import import_data

class Command(BaseCommand):
    help = 'Importa datos desde archivos Excel'

    def add_arguments(self, parser):
        parser.add_argument('files', nargs='+', type=str)

    def handle(self, *args, **options):
        files = {}
        for file_path in options['files']:
            if 'Datos-Estudiantes' in file_path:
                files['Datos-Estudiantes.xlsx'] = file_path
            elif '1BGU-C-MATEMATICA-GELA' in file_path:
                files['1BGU-C-MATEMATICA-GELA.xlsx'] = file_path
        
        import_data(files)
        self.stdout.write(self.style.SUCCESS('Datos importados exitosamente'))
