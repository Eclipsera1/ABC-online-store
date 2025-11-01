import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';

const ThemeManager = () => {
  const location = useLocation();
  const { isDarkMode } = useTheme();

  useEffect(() => {
    // Проверяем, находимся ли мы на страницах входа или регистрации
    const isAuthPage = location.pathname === '/login' || location.pathname === '/register';
    
    // Добавляем/убираем класс dark-theme к body, но не на страницах входа/регистрации
    if (isDarkMode && !isAuthPage) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }, [location.pathname, isDarkMode]);

  return null; // Этот компонент не рендерит ничего
};

export default ThemeManager;
