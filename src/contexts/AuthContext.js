import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Загрузка пользователя из localStorage при инициализации
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error('Error parsing saved user:', error);
        localStorage.removeItem('user');
      }
    }
  }, []);

  // Функция входа
  const login = async (email, password) => {
    setIsLoading(true);
    setError(null);

    try {
      // Имитация API запроса
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Проверка учетных данных (в реальном приложении это будет API запрос)
      const savedUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const foundUser = savedUsers.find(u => u.email === email && u.password === password);

      if (!foundUser) {
        throw new Error('Неверный email или пароль');
      }

      const userData = {
        id: foundUser.id,
        name: foundUser.name,
        email: foundUser.email,
        phone: foundUser.phone,
        avatar: foundUser.avatar || null,
        loginTime: new Date().toISOString()
      };

      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      
      return { success: true, user: userData };
    } catch (error) {
      setError(error.message);
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  };

  // Функция регистрации
  const register = async (userData) => {
    setIsLoading(true);
    setError(null);

    try {
      // Имитация API запроса
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Проверка существующих пользователей
      const savedUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const existingUser = savedUsers.find(u => u.email === userData.email);

      if (existingUser) {
        throw new Error('Пользователь с таким email уже существует');
      }

      // Создание нового пользователя
      const newUser = {
        id: Date.now().toString(),
        name: userData.name,
        email: userData.email,
        phone: userData.phone,
        password: userData.password,
        registrationDate: new Date().toISOString(),
        avatar: null
      };

      // Сохранение в localStorage
      savedUsers.push(newUser);
      localStorage.setItem('registeredUsers', JSON.stringify(savedUsers));

      // Автоматический вход после регистрации
      const loginData = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        avatar: newUser.avatar,
        loginTime: new Date().toISOString()
      };

      setUser(loginData);
      localStorage.setItem('user', JSON.stringify(loginData));

      return { success: true, user: loginData };
    } catch (error) {
      setError(error.message);
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  };

  // Функция выхода
  const logout = () => {
    setUser(null);
    setError(null);
    localStorage.removeItem('user');
  };

  // Функция обновления профиля
  const updateProfile = async (updatedData) => {
    setIsLoading(true);
    setError(null);

    try {
      const updatedUser = { ...user, ...updatedData };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));

      // Обновление в списке зарегистрированных пользователей
      const savedUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const userIndex = savedUsers.findIndex(u => u.id === user.id);
      if (userIndex !== -1) {
        savedUsers[userIndex] = { ...savedUsers[userIndex], ...updatedData };
        localStorage.setItem('registeredUsers', JSON.stringify(savedUsers));
      }

      return { success: true, user: updatedUser };
    } catch (error) {
      setError(error.message);
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  };

  // Функция сброса пароля
  const resetPassword = async (email) => {
    setIsLoading(true);
    setError(null);

    try {
      // Имитация API запроса
      await new Promise(resolve => setTimeout(resolve, 1000));

      const savedUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const foundUser = savedUsers.find(u => u.email === email);

      if (!foundUser) {
        throw new Error('Пользователь с таким email не найден');
      }

      // В реальном приложении здесь будет отправка email
      console.log('Password reset email sent to:', email);
      
      return { success: true, message: 'Инструкции по сбросу пароля отправлены на ваш email' };
    } catch (error) {
      setError(error.message);
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  };

  const value = {
    user,
    isLoading,
    error,
    login,
    register,
    logout,
    updateProfile,
    resetPassword,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
