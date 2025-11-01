import React, { createContext, useContext, useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const BreadcrumbsContext = createContext();

// Mapping of routes to page names
const routeNames = {
  '/': 'Главная',
  '/about': 'О нас',
  '/reviews': 'Отзывы',
  '/products': 'Все товары',
  '/login': 'Вход',
  '/register': 'Регистрация',
  '/favorites': 'Избранное',
  '/cart': 'Корзина',
  '/service-center': 'Техцентр',
  '/new-cars': 'Новые автомобили',
  '/electric-cars': 'Электромобили',
  '/verified-cars': 'Проверенные авто',
  '/warranty': 'С гарантией',
  '/auto-credit': 'Автокредит',
  '/installment': 'Рассрочка',
  '/promotions': 'Акции',
  '/discounts': 'Скидки',
  '/sale': 'Распродажа',
  '/taxi-credit': 'Такси в кредит'
};

export const BreadcrumbsProvider = ({ children }) => {
  const [breadcrumbs, setBreadcrumbs] = useState([{ path: '/', name: 'Главная' }]);
  const location = useLocation();

  useEffect(() => {
    const currentPath = location.pathname;
    const currentName = routeNames[currentPath] || 'Страница';

    setBreadcrumbs(prevBreadcrumbs => {
      // Check if current page is already in breadcrumbs
      const existingIndex = prevBreadcrumbs.findIndex(item => item.path === currentPath);
      
      if (existingIndex !== -1) {
        // If page exists, remove everything after it (going back)
        return prevBreadcrumbs.slice(0, existingIndex + 1);
      } else {
        // If it's a new page, add it to the breadcrumbs
        const newBreadcrumb = { path: currentPath, name: currentName };
        
        // Limit breadcrumbs to maximum 4 items (including current)
        const updatedBreadcrumbs = [...prevBreadcrumbs, newBreadcrumb];
        if (updatedBreadcrumbs.length > 4) {
          return updatedBreadcrumbs.slice(-4);
        }
        
        return updatedBreadcrumbs;
      }
    });
  }, [location.pathname]);

  const addCustomBreadcrumb = (path, name) => {
    setBreadcrumbs(prev => {
      const existingIndex = prev.findIndex(item => item.path === path);
      if (existingIndex === -1) {
        return [...prev, { path, name }];
      }
      return prev;
    });
  };

  const resetBreadcrumbs = () => {
    setBreadcrumbs([{ path: '/', name: 'Главная' }]);
  };

  return (
    <BreadcrumbsContext.Provider value={{ 
      breadcrumbs, 
      addCustomBreadcrumb, 
      resetBreadcrumbs,
      routeNames 
    }}>
      {children}
    </BreadcrumbsContext.Provider>
  );
};

export const useBreadcrumbs = () => {
  const context = useContext(BreadcrumbsContext);
  if (!context) {
    throw new Error('useBreadcrumbs must be used within a BreadcrumbsProvider');
  }
  return context;
};
