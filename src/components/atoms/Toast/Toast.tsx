import React, { useEffect } from 'react';
import styles from './Toast.module.scss';

export interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  duration?: number;
}

interface ToastProps {
  toast: Toast;
  onRemove: (id: number) => void;
}

const Toast: React.FC<ToastProps> = ({ toast, onRemove }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onRemove(toast.id);
    }, toast.duration || 3000);

    return () => clearTimeout(timer);
  }, [toast.id, toast.duration, onRemove]);

  const toastClasses = [
    styles.toast,
    styles[`toast--${toast.type}`],
  ].join(' ');

  return (
    <div className={toastClasses} role="alert">
      <div className={styles.toast__content}>
        <span className={styles.toast__message}>{toast.message}</span>
        <button
          className={styles.toast__close}
          onClick={() => onRemove(toast.id)}
          aria-label="Cerrar notificación"
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default Toast;
