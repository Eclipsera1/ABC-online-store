import React, { useState, useEffect } from 'react';
import { FaCheckCircle, FaTimes } from 'react-icons/fa';
import './Notification.css';

export default function Notification({ message, type = 'success', duration = 3000, onClose }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      handleClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => {
      if (onClose) onClose();
    }, 300); // Wait for animation to complete
  };

  if (!isVisible) return null;

  return (
    <div className={`notification notification-${type} ${isVisible ? 'notification-show' : 'notification-hide'}`}>
      <div className="notification-content">
        <FaCheckCircle className="notification-icon" />
        <span className="notification-message">{message}</span>
        <button className="notification-close" onClick={handleClose}>
          <FaTimes />
        </button>
      </div>
    </div>
  );
}
