import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FaMapMarkerAlt, FaClock, FaWhatsapp, FaSearch, FaHeart, FaChevronDown, FaBars, FaTimes, FaPhone, FaCar, FaGift, FaBell, FaUser, FaTelegram, FaCheck } from 'react-icons/fa';
import logo from './../images/logo.png';
import TranslationButton from '../../TranslationButton/TranslationButton';
import ThemeToggle from '../../ThemeToggle/ThemeToggle';
import { useAuth } from '../../../contexts/AuthContext';

import './../styles/Header.css';


export default function Header() {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState([]);
  const [compareItems, setCompareItems] = useState([]);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showCallbackModal, setShowCallbackModal] = useState(false);
  const [callbackForm, setCallbackForm] = useState({ name: '', surname: '', phone: '', email: '' });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedCar, setSelectedCar] = useState({ model: 'Hyundai Tucson 2022', image: null });

  // Загрузка данных из localStorage
  useEffect(() => {
    const savedFavorites = localStorage.getItem('favorites');
    const savedCart = localStorage.getItem('cart');
    
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }

    // Слушаем изменения в localStorage
    const handleStorageChange = () => {
      const updatedFavorites = localStorage.getItem('favorites');
      const updatedCart = localStorage.getItem('cart');
      
      if (updatedFavorites) {
        setFavorites(JSON.parse(updatedFavorites));
      } else {
        setFavorites([]);
      }
      
      if (updatedCart) {
        setCart(JSON.parse(updatedCart));
      } else {
        setCart([]);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    
    // Также слушаем кастомное событие для обновлений в том же окне
    window.addEventListener('cartUpdated', handleStorageChange);
    window.addEventListener('favoritesUpdated', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('cartUpdated', handleStorageChange);
      window.removeEventListener('favoritesUpdated', handleStorageChange);
    };
  }, []);

  // Подсчет общего количества товаров в корзине
  const getTotalCartItems = () => {
    return cart.reduce((total, item) => total + (item.quantity || 1), 0);
  };

  const { user, logout, isAuthenticated } = useAuth();

  const searchRef = useRef(null);
  const mobileMenuRef = useRef(null);


  // Функция для переключения выпадающего меню
  const toggleDropdown = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  // Функция для переключения мобильного меню
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Функция для закрытия мобильного меню
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // Функция для поиска
  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim().length > 2) {
      setShowSearchResults(true);
      // Здесь можно добавить логику поиска
      console.log('Поиск:', query);
    } else {
      setShowSearchResults(false);
    }
  };

  // Функция для добавления в избранное
  const addToFavorites = (itemId) => {
    if (favorites.includes(itemId)) {
      setFavorites(favorites.filter(id => id !== itemId));
    } else {
      setFavorites([...favorites, itemId]);
    }
  };

  // Функция для добавления к сравнению
  const addToCompare = (itemId) => {
    if (compareItems.includes(itemId)) {
      setCompareItems(compareItems.filter(id => id !== itemId));
    } else if (compareItems.length < 3) {
      setCompareItems([...compareItems, itemId]);
    } else {
      alert('Можно сравнить максимум 3 автомобиля');
    }
  };

  // Функция для очистки сравнения
  const clearCompare = () => {
    setCompareItems([]);
  };

  // Функция для перехода к сравнению
  const goToCompare = () => {
    if (compareItems.length > 0) {
      console.log('Переход к сравнению:', compareItems);
      // Здесь можно добавить логику перехода к странице сравнения
    }
  };

  // Функция для перехода к избранному
  const goToFavorites = () => {
    if (favorites.length > 0) {
      console.log('Переход к избранному:', favorites);
      // Здесь можно добавить логику перехода к странице избранного
    }
  };

  // Функция для выхода из аккаунта
  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
  };

  // Функция для бронирования автомобиля
  const handleCallback = (carData = null) => {
    if (carData) {
      setSelectedCar(carData);
    }
    setShowCallbackModal(true);
    setIsSubmitted(false);
    setCallbackForm({ name: '', surname: '', phone: '', email: '' });
    setFormErrors({});
  };

  // Функция для закрытия модального окна
  const closeCallbackModal = () => {
    setShowCallbackModal(false);
    setIsSubmitted(false);
    setCallbackForm({ name: '', surname: '', phone: '', email: '' });
    setFormErrors({});
  };

  // Валидация формы
  const validateForm = () => {
    const errors = {};
    
    if (!callbackForm.name.trim()) {
      errors.name = 'Имя обязательно для заполнения';
    } else if (callbackForm.name.length < 2) {
      errors.name = 'Имя должно содержать минимум 2 символа';
    }
    
    if (!callbackForm.surname.trim()) {
      errors.surname = 'Фамилия обязательна для заполнения';
    } else if (callbackForm.surname.length < 2) {
      errors.surname = 'Фамилия должна содержать минимум 2 символа';
    }
    
    if (!callbackForm.phone.trim()) {
      errors.phone = 'Телефон обязателен для заполнения';
    } else if (!/^\+?[1-9]\d{1,14}$/.test(callbackForm.phone.replace(/[\s()-]/g, ''))) {
      errors.phone = 'Введите корректный номер телефона';
    }
    
    if (!callbackForm.email.trim()) {
      errors.email = 'Email обязателен для заполнения';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(callbackForm.email)) {
      errors.email = 'Введите корректный email';
    }
    
    return errors;
  };

  // Обработка изменения полей формы
  const handleFormChange = (field, value) => {
    setCallbackForm(prev => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  // Отправка формы
  const handleFormSubmit = (e) => {
    e.preventDefault();
    const errors = validateForm();
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    
    // Здесь можно добавить логику отправки данных на сервер
    console.log('Отправка заявки:', callbackForm);
    
    setIsSubmitted(true);
    
    // Автоматическое закрытие через 3 секунды
    setTimeout(() => {
      closeCallbackModal();
    }, 3000);
  };

  // Функция для открытия WhatsApp
  const openWhatsApp = () => {
    const message = encodeURIComponent(`Здравствуйте! Хочу забронировать ${selectedCar.model}`);
    const whatsappUrl = `https://wa.me/996708259139?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  // Функция для открытия Telegram
  const openTelegram = () => {
    const message = encodeURIComponent(`Здравствуйте! Хочу забронировать ${selectedCar.model}`);
    const telegramUrl = `https://t.me/share/url?url=&text=${message}`;
    window.open(telegramUrl, '_blank');
  };

  // Функция для отправки сообщения
  const handleMessage = () => {
    console.log('Отправка сообщения');
    // Здесь можно добавить логику для отправки сообщения
  };

  // Функция для получения уведомлений
  const fetchNotifications = () => {
    // Имитация получения уведомлений
    const mockNotifications = [
      { id: 1, text: 'Новое предложение по кредиту', time: '5 мин назад' },
      { id: 2, text: 'Ваш автомобиль готов к выдаче', time: '1 час назад' },
      { id: 3, text: 'Акция на зимнюю резину', time: '2 часа назад' }
    ];
    setNotifications(mockNotifications);
  };

  // Функция для отметки уведомления как прочитанного
  const markNotificationAsRead = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  // Функция для получения погоды
  const getWeather = () => {
    console.log('Получение погоды');
    // Здесь можно добавить API для получения погоды
  };

  // Функция для получения информации о пробках
  const getTrafficInfo = () => {
    console.log('Получение информации о пробках');
    // Здесь можно добавить API для получения информации о пробках
  };

  // Функция для записи на тест-драйв
  const scheduleTestDrive = () => {
    console.log('Запись на тест-драйв');
    // Здесь можно добавить логику для записи на тест-драйв
  };

  // Функция для получения скидки
  const getDiscount = () => {
    console.log('Получение скидки');
    // Здесь можно добавить логику для получения скидки
  };

  // Функция для онлайн-чата
  const startChat = () => {
    console.log('Запуск онлайн-чата');
    // Здесь можно добавить логику для чата
  };

  // Функция для валидации поискового запроса
  const validateSearchQuery = (query) => {
    return query.trim().length >= 2;
  };

  // Функция для получения поисковых подсказок
  const getSearchSuggestions = (query) => {
    if (query.length < 2) return [];
    
    const suggestions = [
      'BMW X5',
      'Mercedes-Benz C-Class',
      'Audi A6',
      'Volkswagen Tiguan',
      'Skoda Octavia',
      'Kia Sportage',
      'Hyundai Tucson',
      'Toyota RAV4'
    ];
    
    return suggestions.filter(suggestion => 
      suggestion.toLowerCase().includes(query.toLowerCase())
    );
  };

  // Обработка скролла для изменения стиля заголовка
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Обработка клика вне поиска для закрытия результатов
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSearchResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Обработка клика вне мобильного меню
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
        closeMobileMenu();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Получение уведомлений при загрузке
  useEffect(() => {
    fetchNotifications();
  }, []);

  // Отслеживание состояния модальных окон
  useEffect(() => {
    const handleModalOpen = () => setIsModalOpen(true);
    const handleModalClose = () => setIsModalOpen(false);

    // Слушаем кастомные события для открытия/закрытия модальных окон
    window.addEventListener('modalOpen', handleModalOpen);
    window.addEventListener('modalClose', handleModalClose);

    return () => {
      window.removeEventListener('modalOpen', handleModalOpen);
      window.removeEventListener('modalClose', handleModalClose);
    };
  }, []);

  // Отслеживание состояния модального окна обратного звонка
  useEffect(() => {
    setIsModalOpen(showCallbackModal);
    
    // Добавляем/убираем класс к body для принудительного скрытия header'а
    if (showCallbackModal) {
      document.body.classList.add('modal-open');
    } else {
      document.body.classList.remove('modal-open');
    }
    
    // Очистка при размонтировании компонента
    return () => {
      document.body.classList.remove('modal-open');
    };
  }, [showCallbackModal]);

  const categories = [
    {
      name: 'КАТАЛОГ АВТО',
      items: ['Новые автомобили', 'Электромобили']
    },
    {
      name: 'АВТО С ПРОБЕГОМ',
      items: ['Проверенные авто', 'С гарантией']
    },
    {
      name: 'КРЕДИТ И РАССРОЧКА',
      items: ['Автокредит', 'Рассрочка 0%']
    },
    {
      name: 'СПЕЦПРЕДЛОЖЕНИЯ',
      items: ['Акции', 'Скидки', 'Распродажа']
    }
  ];

  const searchSuggestions = getSearchSuggestions(searchQuery);

  return (
    <div className="header-container">
      <header className={`header ${isScrolled ? 'scrolled' : ''} ${isModalOpen ? 'modal-open' : ''}`}>
        {/* Top Information Bar */}
        <div className="top-info-bar">
          <div className="top-info-container">
            <div className="info-item" onClick={getWeather}>
              <FaMapMarkerAlt className="info-icon" />
              <span>Россия, Москва, ЗЕКМ МКАД, 65с1</span>
            </div>
            <div className="info-item" onClick={getTrafficInfo}>
              <FaClock className="info-icon" />
              <span>Время работы с 08:00 до 21:00</span>
            </div>
            <div className="info-item" onClick={startChat}>
              <FaWhatsapp className="info-icon" />
              <span>Whatsapp</span>
            </div>
            
            <div className="top-actions">
              <ThemeToggle />
              <TranslationButton />
              {isAuthenticated ? (
                <div className="user-info">
                  <div className="user-avatar">
                    <FaUser />
                  </div>
                  <span className="user-name">{user?.name}</span>
                  <button className="auth-btn-top logout-btn" onClick={handleLogout}>
                    Выйти
                  </button>
                </div>
              ) : (
                <>
                  <Link to="/login" className="auth-btn-top">Войти</Link>
                  <Link to="/register" className="auth-btn-top">Регистрация</Link>
                </>
              )}
            </div>
          </div>
        </div>
        
        <div className="main-header">
          <div className="left-section">

            
            <div className="logo-section">
              <Link to="/">
                <img src={logo} alt="logo-car" />
              </Link>
            </div>



            <div className="badge-container">
              <div className="badge-top">
                <span className="badge-label">10 лет</span>
                <span className="badge-main">превосходим</span>
              </div>
              <div className="badge-bottom">
                <span className="badge-subtext">ваши ожидания</span>
              </div>
            </div>
          </div>

          <nav className="navigation">
            <Link to="/" className={`nav-item ${location.pathname === '/' ? 'active' : ''}`}>
              Главная
            </Link>

            <Link to="/products" className={`nav-item ${location.pathname === '/products' ? 'active' : ''}`}>
              Все товары
            </Link>
            <Link to="/reviews" className={`nav-item ${location.pathname === '/reviews' ? 'active' : ''}`}>
              Отзывы
            </Link>
            <Link to="/about" className={`nav-item ${location.pathname === '/about' ? 'active' : ''}`}>
              О нас
            </Link>
            <Link to="/service-center" className={`nav-item ${location.pathname === '/service-center' ? 'active' : ''}`}>
              Техцентр
            </Link>

          </nav>

          <div className="right-section">
            <div className="contact-header">
              <div className="phone-section">
                <div className="phone-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                  </svg>
                </div>
                <div className="phone-info">
                  <div className="phone-number">+996 (708) 259-13-9</div>
                  <div className="phone-additional">+996 (708) 259-13-9</div>
                </div>
              </div>
              
              <button className="callback-button" onClick={handleCallback}>
                ЗАБРОНИРОВАТЬ АВТО
              </button>
            </div>


          </div>
        </div>

        {/* Мобильное меню */}
        <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`} ref={mobileMenuRef}>
          <div className="mobile-menu-header">
            <h3>Меню</h3>
            <button className="close-menu" onClick={closeMobileMenu}>
              <FaTimes />
            </button>
          </div>
          
          <nav className="mobile-nav">
            <Link to="/products" onClick={closeMobileMenu}>Все товары</Link>
            <Link to="/about" onClick={closeMobileMenu}>О компании</Link>
            <Link to="/service-center" onClick={closeMobileMenu}>Техцентр</Link>
            <Link to="/reviews" onClick={closeMobileMenu}>Отзывы</Link>
            <a href="#" onClick={closeMobileMenu}>Контакты</a>
          </nav>
          
          <div className="mobile-actions">
            <button onClick={handleCallback}>Обратный звонок</button>
            <button onClick={startChat}>Онлайн-чат</button>
            <button onClick={scheduleTestDrive}>Тест-драйв</button>
          </div>
        </div>

        <div className="secondary-nav">
          <div className="nav-container">
            <div className="category-links">
              {categories.map((category, index) => (
                <div key={index} className="nav-category">
                  <span onClick={() => toggleDropdown(index)}>{category.name}</span>
                  <FaChevronDown 
                    className={`chevron ${activeDropdown === index ? 'active' : ''}`}
                    onClick={() => toggleDropdown(index)}
                  />
                  {activeDropdown === index && (
                    <div className="dropdown-menu">
                      {category.items.map((item, itemIndex) => {
                        if (item === 'Новые автомобили') {
                          return (
                            <Link key={itemIndex} to="/new-cars" className="dropdown-item-new">
                              {item}
                            </Link>
                          );
                        } else if (item === 'Электромобили') {
                          return (
                            <Link key={itemIndex} to="/electric-cars" className="dropdown-item-electric">
                              {item}
                            </Link>
                          );
                        } else if (item === 'Проверенные авто') {
                          return (
                            <Link key={itemIndex} to="/verified-cars" className="dropdown-item-verified">
                              {item}
                            </Link>
                          );
                        } else if (item === 'С гарантией') {
                          return (
                            <Link key={itemIndex} to="/warranty" className="dropdown-item-warranty">
                              {item}
                            </Link>
                          );
                        } else if (item === 'Автокредит') {
                          return (
                            <Link key={itemIndex} to="/auto-credit" className="dropdown-item-credit">
                              {item}
                            </Link>
                          );
                        } else if (item === 'Рассрочка 0%') {
                          return (
                            <Link key={itemIndex} to="/installment" className="dropdown-item-installment">
                              {item}
                            </Link>
                          );
                        } else if (item === 'Акции') {
                          return (
                            <Link key={itemIndex} to="/promotions" className="dropdown-item-promotions">
                              {item}
                            </Link>
                          );
                        } else if (item === 'Скидки') {
                          return (
                            <Link key={itemIndex} to="/discounts" className="dropdown-item-discounts">
                              {item}
                            </Link>
                          );
                        } else if (item === 'Распродажа') {
                          return (
                            <Link key={itemIndex} to="/sale" className="dropdown-item-sale">
                              {item}
                            </Link>
                          );
                        }
                        return (
                          <div key={itemIndex} className="dropdown-item-default">
                            {item}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
              <div className="nav-category nav-category-taxi">
                <Link to="/taxi-credit" className="nav-category-link">
                  <span>ТАКСИ В КРЕДИТ</span>
                </Link>
              </div>
            </div>
            
            <div className="utility-icons">
              <div 
                className={`icon-container ${location.pathname === '/favorites' ? 'active' : ''}`} 
                onClick={() => navigate('/favorites')} 
                style={{ cursor: 'pointer', position: 'relative' }}
                title="Избранное"
              >
                <svg 
                  className='Header-icon' 
                  viewBox="0 0 24 24" 
                  width="30" 
                  height="32" 
                  fill="currentColor" 
                  aria-hidden="true"
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
                {favorites.length > 0 && (
                  <span className="icon-badge">{favorites.length}</span>
                )}
              </div>

              <div 
                className={`icon-container ${location.pathname === '/cart' ? 'active' : ''}`} 
                onClick={() => navigate('/cart')} 
                style={{ cursor: 'pointer', position: 'relative' }}
                title="Корзина"
              >
                <svg 
                  className='basket-icon' 
                  viewBox="0 0 24 24" 
                  width="30" 
                  height="32" 
                  fill="currentColor" 
                  aria-hidden="true"
                >
                  <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12L8.1 13h7.45c.75 0 1.41-.41 1.75-1.03L21.7 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
                </svg>
                {getTotalCartItems() > 0 && (
                  <span className="icon-badge">{getTotalCartItems()}</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Модальное окно обратного звонка */}
      {showCallbackModal && (
        <div className="callback-modal-overlay" onClick={closeCallbackModal}>
          <div className="callback-modal" onClick={(e) => e.stopPropagation()}>
            <button className="callback-modal-close" onClick={closeCallbackModal}>
              <FaTimes />
            </button>
            
            {!isSubmitted ? (
              <>
                <div className="callback-modal-header">
                  <h2>Забронировать автомобиль</h2>
                  <p className="car-model-subtitle">{selectedCar.model}</p>
                  <p>Заполните форму и мы свяжемся с вами для подтверждения брони</p>
                </div>
                
                <form className="callback-form" onSubmit={handleFormSubmit}>
                  <div className="form-group">
                    <input
                      type="text"
                      placeholder="Ваше имя *"
                      value={callbackForm.name}
                      onChange={(e) => handleFormChange('name', e.target.value)}
                      className={formErrors.name ? 'error' : ''}
                      autoFocus
                    />
                    {formErrors.name && <span className="error-message">{formErrors.name}</span>}
                  </div>
                  
                  <div className="form-group">
                    <input
                      type="text"
                      placeholder="Ваша фамилия *"
                      value={callbackForm.surname}
                      onChange={(e) => handleFormChange('surname', e.target.value)}
                      className={formErrors.surname ? 'error' : ''}
                    />
                    {formErrors.surname && <span className="error-message">{formErrors.surname}</span>}
                  </div>
                  
                  <div className="form-group">
                    <input
                      type="email"
                      placeholder="Email *"
                      value={callbackForm.email}
                      onChange={(e) => handleFormChange('email', e.target.value)}
                      className={formErrors.email ? 'error' : ''}
                    />
                    {formErrors.email && <span className="error-message">{formErrors.email}</span>}
                  </div>
                  
                  <div className="form-group">
                    <input
                      type="tel"
                      placeholder="Номер телефона *"
                      value={callbackForm.phone}
                      onChange={(e) => handleFormChange('phone', e.target.value)}
                      className={formErrors.phone ? 'error' : ''}
                    />
                    {formErrors.phone && <span className="error-message">{formErrors.phone}</span>}
                  </div>
                  
                  <button type="submit" className="callback-submit-btn">
                    Отправить заявку
                  </button>
                </form>
                
                <div className="callback-divider">
                  <span>или свяжитесь с нами напрямую</span>
                </div>
                
                <div className="callback-messengers">
                  <button className="messenger-btn whatsapp-btn" onClick={openWhatsApp}>
                    <FaWhatsapp />
                    <span>Связаться в WhatsApp</span>
                  </button>
                  <button className="messenger-btn telegram-btn" onClick={openTelegram}>
                    <FaTelegram />
                    <span>Связаться в Telegram</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="callback-success">
                <div className="success-icon">
                  <FaCheck />
                </div>
                <h3>Ваша заявка успешно отправлена!</h3>
                <p>Спасибо за бронирование {selectedCar.model}! Мы свяжемся с вами в ближайшее время для подтверждения.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}