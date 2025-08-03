import { createContext, useContext, useState, useEffect } from 'react';
import { configService } from '../services/api';

const ConfigContext = createContext();

export const useConfig = () => {
  const context = useContext(ConfigContext);
  if (!context) {
    throw new Error('useConfig debe usarse dentro de ConfigProvider');
  }
  return context;
};

export const ConfigProvider = ({ children }) => {
  const [config, setConfig] = useState({
    nombre_institucion: 'Institución Educativa',
    periodo_lectivo_actual: '2025-2026',
    direccion: '',
    telefono: '',
    email: ''
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadConfig();
  }, []);

  const loadConfig = async () => {
    try {
      setLoading(true);
      const response = await configService.get();
      setConfig(response.data);
    } catch (error) {
      console.error('Error loading config:', error);
      // Usar valores por defecto si no se puede cargar
    } finally {
      setLoading(false);
    }
  };

  const updateConfig = async (newConfig) => {
    try {
      const response = await configService.update(newConfig);
      setConfig(response.data);
      return response.data;
    } catch (error) {
      console.error('Error updating config:', error);
      throw error;
    }
  };

  const value = {
    config,
    updateConfig,
    loadConfig,
    loading
  };

  return (
    <ConfigContext.Provider value={value}>
      {children}
    </ConfigContext.Provider>
  );
};