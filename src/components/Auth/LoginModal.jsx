import React, { useState } from 'react';
import { FaTimes, FaEye, FaEyeSlash, FaUser, FaLock, FaSpinner } from 'react-icons/fa';
import { useAuth } from '../../contexts/AuthContext';
import './Auth.css';

const LoginModal = ({ isOpen, onClose, onSwitchToRegister }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState('');

  const { login, resetPassword, isLoading, error } = useAuth();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Очистка ошибки при изменении поля
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email обязателен';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Неверный формат email';
    }

    if (!formData.password) {
      newErrors.password = 'Пароль обязателен';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Пароль должен содержать минимум 6 символов';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    const result = await login(formData.email, formData.password);
    
    if (result.success) {
      onClose();
      setFormData({ email: '', password: '' });
      setErrors({});
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    
    if (!resetEmail) {
      setErrors({ resetEmail: 'Email обязателен' });
      return;
    }

    const result = await resetPassword(resetEmail);
    
    if (result.success) {
      setShowForgotPassword(false);
      setResetEmail('');
      alert(result.message);
    }
  };

  const handleClose = () => {
    onClose();
    setFormData({ email: '', password: '' });
    setErrors({});
    setShowForgotPassword(false);
    setResetEmail('');
  };

  if (!isOpen) return null;

  return (
    <div className="auth-modal-overlay" onClick={() => {
      handleClose();
      window.dispatchEvent(new Event('modalClose'));
    }}>
      <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
        <div className="auth-modal-header">
          <h2>{showForgotPassword ? 'Восстановление пароля' : 'Вход в аккаунт'}</h2>
          <button className="close-btn" onClick={() => {
            handleClose();
            window.dispatchEvent(new Event('modalClose'));
          }}>
            <FaTimes />
          </button>
        </div>

        <div className="auth-modal-body">
          {!showForgotPassword ? (
            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <div className="input-wrapper">
                  <FaUser className="input-icon" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Введите ваш email"
                    className={errors.email ? 'error' : ''}
                  />
                </div>
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="password">Пароль</label>
                <div className="input-wrapper">
                  <FaLock className="input-icon" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="Введите ваш пароль"
                    className={errors.password ? 'error' : ''}
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
                {errors.password && <span className="error-message">{errors.password}</span>}
              </div>

              {error && <div className="auth-error">{error}</div>}

              <button
                type="submit"
                className="auth-submit-btn"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <FaSpinner className="spinner" />
                    Вход...
                  </>
                ) : (
                  'Войти'
                )}
              </button>

              <div className="auth-links">
                <button
                  type="button"
                  className="link-btn"
                  onClick={() => setShowForgotPassword(true)}
                >
                  Забыли пароль?
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleForgotPassword} className="auth-form">
              <p className="forgot-password-text">
                Введите ваш email и мы отправим инструкции по восстановлению пароля
              </p>
              
              <div className="form-group">
                <label htmlFor="resetEmail">Email</label>
                <div className="input-wrapper">
                  <FaUser className="input-icon" />
                  <input
                    type="email"
                    id="resetEmail"
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    placeholder="Введите ваш email"
                    className={errors.resetEmail ? 'error' : ''}
                  />
                </div>
                {errors.resetEmail && <span className="error-message">{errors.resetEmail}</span>}
              </div>

              {error && <div className="auth-error">{error}</div>}

              <button
                type="submit"
                className="auth-submit-btn"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <FaSpinner className="spinner" />
                    Отправка...
                  </>
                ) : (
                  'Отправить'
                )}
              </button>

              <div className="auth-links">
                <button
                  type="button"
                  className="link-btn"
                  onClick={() => setShowForgotPassword(false)}
                >
                  Назад к входу
                </button>
              </div>
            </form>
          )}
        </div>

        <div className="auth-modal-footer">
          <p>
            Нет аккаунта?{' '}
            <button className="link-btn" onClick={onSwitchToRegister}>
              Зарегистрироваться
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
