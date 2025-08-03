

import pandas as pd

def inspect_excel(file_path):
    try:
        xls = pd.ExcelFile(file_path)
        for sheet_name in xls.sheet_names:
            df = pd.read_excel(xls, sheet_name=sheet_name)
            print(f'\nSheet: {sheet_name}')
            print(f'Columns: {list(df.columns)}')
    except Exception as e:
        print(f'Error reading {file_path}: {e}')

print('--- Inspecting Datos-Estudiantes.xlsx ---')
inspect_excel('Datos-Estudiantes.xlsx')

print('\n--- Inspecting 1BGU-C-MATEMATICA-GELA.xlsx ---')
inspect_excel('1BGU-C-MATEMATICA-GELA.xlsx')


