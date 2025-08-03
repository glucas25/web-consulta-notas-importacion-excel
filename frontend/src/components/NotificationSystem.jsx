import { useState, useEffect, createContext, useContext } from 'react';

const NotificationContext = createContext();

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};

function Notification({ notification, onRemove }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => onRemove(notification.id), 300);
    }, notification.duration || 5000);

    return () => clearTimeout(timer);
  }, [notification, onRemove]);

  const getNotificationClass = () => {
    const baseClass = `alert alert-dismissible fade ${isVisible ? 'show' : ''}`;
    switch (notification.type) {
      case 'success':
        return `${baseClass} alert-success`;
      case 'error':
        return `${baseClass} alert-danger`;
      case 'warning':
        return `${baseClass} alert-warning`;
      case 'info':
        return `${baseClass} alert-info`;
      default:
        return `${baseClass} alert-primary`;
    }
  };

  const getIcon = () => {
    switch (notification.type) {
      case 'success':
        return 'fas fa-check-circle';
      case 'error':
        return 'fas fa-exclamation-circle';
      case 'warning':
        return 'fas fa-exclamation-triangle';
      case 'info':
        return 'fas fa-info-circle';
      default:
        return 'fas fa-bell';
    }
  };

  return (
    <div className={getNotificationClass()} role="alert">
      <div className="d-flex align-items-center">
        <i className={`${getIcon()} me-2`}></i>
        <div>
          {notification.title && <strong>{notification.title}</strong>}
          {notification.title && notification.message && <br />}
          {notification.message}
        </div>
      </div>
      <button
        type="button"
        className="btn-close"
        onClick={() => {
          setIsVisible(false);
          setTimeout(() => onRemove(notification.id), 300);
        }}
      ></button>
    </div>
  );
}

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]);

  const addNotification = (notification) => {
    const id = Date.now() + Math.random();
    setNotifications(prev => [...prev, { ...notification, id }]);
  };

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  };

  const showSuccess = (message, title = 'Éxito') => {
    addNotification({ type: 'success', title, message });
  };

  const showError = (message, title = 'Error') => {
    addNotification({ type: 'error', title, message });
  };

  const showWarning = (message, title = 'Advertencia') => {
    addNotification({ type: 'warning', title, message });
  };

  const showInfo = (message, title = 'Información') => {
    addNotification({ type: 'info', title, message });
  };

  return (
    <NotificationContext.Provider value={{ 
      showSuccess, 
      showError, 
      showWarning, 
      showInfo 
    }}>
      {children}
      
      <div 
        className="notification-container" 
        style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          zIndex: 9999,
          maxWidth: '400px'
        }}
      >
        {notifications.map(notification => (
          <Notification
            key={notification.id}
            notification={notification}
            onRemove={removeNotification}
          />
        ))}
      </div>
    </NotificationContext.Provider>
  );
}