import React, { useEffect, useState } from "react";
import type { ToastProps } from "./Toast.types";
import styles from "./Toast.module.css";

export const Toast: React.FC<ToastProps> = ({
  message,
  type = "info",
  duration = 3000,
  onClose,
  showCloseButton = true,
}) => {
  const [isVisible, setIsVisible] = useState(true);

  const closeToast = () => {
    setIsVisible(false);
    setTimeout(() => {
      onClose?.();
    }, 1000);
  };

  useEffect(() => {
    if (!duration) return;
    const id = setTimeout(() => {
      closeToast();
    }, duration);
    return () => clearTimeout(id);
  }, [duration, onClose]);

  return (
    <div
      className={`${styles.toast} ${!isVisible ? styles.hidden : ""} ${
        !showCloseButton ? styles.noCloseButton : ""
      } ${styles[type] || ""}`}
    >
      <span>{message}</span>
      {showCloseButton && (
        <button
          type="button"
          className={styles.closeButton}
          onClick={closeToast}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50">
            <line x1="10" y1="10" x2="40" y2="40" />
            <line x1="40" y1="10" x2="10" y2="40" />
          </svg>
        </button>
      )}
    </div>
  );
};
