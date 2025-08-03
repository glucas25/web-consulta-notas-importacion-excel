import pandas as pd
import sys

def inspect_excel(file_path):
    try:
        # Obtener nombres de todas las hojas
        xl_file = pd.ExcelFile(file_path)
        print(f"Hojas disponibles: {xl_file.sheet_names}")
        
        # Buscar la hoja R-FINAL
        if 'R-FINAL' in xl_file.sheet_names:
            print(f"\n=== Inspeccionando hoja 'R-FINAL' ===")
            
            # Leer hoja sin header para ver estructura raw
            df_raw = pd.read_excel(file_path, sheet_name='R-FINAL', header=None)
            
            print(f"Dimensiones: {df_raw.shape} (filas x columnas)")
            print(f"Número total de columnas: {len(df_raw.columns)}")
            
            # Mostrar las primeras 5 filas
            print(f"\nPrimeras 5 filas (raw):")
            for i in range(min(5, len(df_raw))):
                print(f"Fila {i}: {list(df_raw.iloc[i])}")
            
            # Mostrar headers si es que existen
            print(f"\nPrimera fila como posibles headers:")
            if len(df_raw) > 0:
                headers = df_raw.iloc[0].tolist()
                for i, header in enumerate(headers):
                    print(f"Columna {i}: '{header}'")
            
            # Intentar detectar donde empiezan los datos reales
            print(f"\nBuscando fila de inicio de datos...")
            for i in range(min(10, len(df_raw))):
                row = df_raw.iloc[i]
                non_null = row.notna().sum()
                print(f"Fila {i}: {non_null} columnas con datos")
                if non_null > 5:  # Si tiene más de 5 columnas con datos
                    print(f"  Contenido: {row.tolist()[:10]}...")  # Mostrar primeras 10 columnas
            
            # Revisar diferentes rangos para encontrar la estructura real
            print(f"\n=== Analizando estructura de datos ===")
            
            # Probar leer desde fila 1 (asumiendo header en fila 0)
            try:
                df_with_header = pd.read_excel(file_path, sheet_name='R-FINAL', header=0)
                print(f"Con header en fila 0:")
                print(f"  Columnas: {list(df_with_header.columns)}")
                print(f"  Número de columnas: {len(df_with_header.columns)}")
                print(f"  Filas de datos: {len(df_with_header)}")
                
                # Mostrar algunas filas de ejemplo
                print(f"  Primeras 3 filas de datos:")
                for i in range(min(3, len(df_with_header))):
                    print(f"    Fila {i}: {df_with_header.iloc[i].tolist()}")
                    
            except Exception as e:
                print(f"Error leyendo con header: {e}")
            
        else:
            print(f"No se encontró la hoja 'R-FINAL'")
            print(f"Hojas disponibles: {xl_file.sheet_names}")
            
            # Inspeccionar la primera hoja disponible
            if xl_file.sheet_names:
                first_sheet = xl_file.sheet_names[0]
                print(f"\nInspeccionando primera hoja '{first_sheet}':")
                df_first = pd.read_excel(file_path, sheet_name=first_sheet, header=None)
                print(f"Dimensiones: {df_first.shape}")
                print(f"Primeras 3 filas:")
                for i in range(min(3, len(df_first))):
                    print(f"  Fila {i}: {df_first.iloc[i].tolist()}")
        
    except Exception as e:
        print(f"Error al leer archivo: {e}")
        print(f"Tipo de error: {type(e).__name__}")

if __name__ == "__main__":
    file_path = "1BGU-C-MATEMATICA-GELA-NEW - Copy.xlsx"
    inspect_excel(file_path)