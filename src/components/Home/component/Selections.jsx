import React, { useState, useEffect } from 'react';
import './../styles/Selections.css';
import { FaPhone, FaHeart, FaShoppingCart } from 'react-icons/fa';


import AudiA4 from '../../carsImages/Audi-a4.JPG';
import TayotaCamry from '../../carsImages/Tayota.jpg';
import MercedesB from '../../carsImages/Mersedes-Benz.jpg';
import BMWX5  from '../../carsImages/Bmw-X5.avif';
import HindaCivic from '../../carsImages/Honda-Cvic.webp';
import LexusRX from '../../carsImages/Lexus-RX.jpg';
import FordFocus from '../../carsImages/Ford-Focus.jpg';
import VolkswagenPolo from '../../carsImages/Volkswagen-Polo.jpg';
import KiaRio from '../../carsImages/Kia-Rio.jpg';
import NissanQashqai from '../../carsImages/Nissan-Qashqai.jpg';
import HyundaiSolaris from '../../carsImages/Hyundai-Solaris.jpg';
import VolvoXC60 from '../../carsImages/Volvo XC60.jpg';
import MazdaCX5 from '../../carsImages/Mazda-CX-5.jpg';
import SkodaOctavia from '../../carsImages/Skoda Octavia.jpg';
import ChevroletCruze from '../../carsImages/Chevrolet-Cruze.jpg';
import RenaultDuster from '../../carsImages/Renault-Duster.jpg';
import HavalF7 from '../../carsImages/Haval-F7.jpg';
import MitsubishiOutlander from '../../carsImages/Mitsubishi-Outlander.jpg';
import CheryTiggo7 from '../../carsImages/Chery-Tiggo-7.jpg';
import SubaruForester from '../../carsImages/Subaru-Forester.jpg';
import InfinitiQX50 from '../../carsImages/Infiniti QX50.jpg';
import Peugeot308 from '../../carsImages/Peugeot-308.jpg';
import CitroenC4 from '../../carsImages/Citroen-C4.jpg';
import OpelAstra from '../../carsImages/Opel-Astra-car.jpg';
import GeelyAtlas from '../../carsImages/Geely-Atlas.jpg';
import SuzukiVitara from '../../carsImages/Suzuki-Vitara.jpg';
import ExeedTXL from '../../carsImages/Exeed-TXL.jpg';
import FiatDucato from '../../carsImages/Fiat-Ducato-car.jpg';
import LadaVesta from '../../carsImages/Lada-Vesta.jpg';
import DatsunONDO from '../../carsImages/Datsun-on-DO.jpg';







export default function Selections() {
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [selectedCar, setSelectedCar] = useState(null);
  const [favorites, setFavorites] = useState({});
  const [cart, setCart] = useState({});

  // Данные для карточек подборок
  const cardSets = [
    [
      { id: 1, type: 'family-cars', title: 'Семейные\nавтомобили', category: 'семейные' },
      { id: 2, type: 'travel-cars', title: 'Автомобили для\nпутешествий', category: 'для путешествий' },
      { id: 3, type: 'city-cars', title: 'Городские\nавтомобили', category: 'городские' }
    ],
    [
      { id: 4, type: 'sport-cars', title: 'Спортивные\nавтомобили', category: 'спортивные' },
      { id: 5, type: 'luxury-cars', title: 'Премиум\nавтомобили', category: 'премиум' },
      { id: 6, type: 'eco-cars', title: 'Экологичные\nавтомобили', category: 'экологичные' }
    ],
    [
      { id: 7, type: 'compact-cars', title: 'Компактные\nавтомобили', category: 'компактные' },
      { id: 8, type: 'suv-cars', title: 'Внедорожники\nи кроссоверы', category: 'внедорожники' },
      { id: 9, type: 'electric-cars', title: 'Электрические\nавтомобили', category: 'электрические' }
    ]
  ];

  // Данные для информации о машинах
  const carData = {
    'семейные': {
      image: TayotaCamry,
      name: 'Toyota Camry',
      info: 'Надежный семейный седан с просторным салоном, экономичным двигателем и высоким уровнем безопасности. Идеально подходит для ежедневных поездок и дальних путешествий всей семьей.',
      price: '2 850 000 ₽'
    },
    'для путешествий': {
      image: SubaruForester,
      name: 'Subaru Forester',
      info: 'Универсальный автомобиль для активного отдыха с полным приводом, увеличенным клиренсом и вместительным багажником. Отличный выбор для путешествий по любым дорогам.',
      price: '3 210 120 ₽'
    },
    'городские': {
      image: HindaCivic,
      name: 'Honda Civic',
      info: 'Компактный и маневренный автомобиль для городской езды. Экономичный расход топлива, удобная парковка и современные технологии для комфортных поездок по городу.',
      price: '2 100 000 ₽'
    },
    'спортивные': {
      image: BMWX5,
      name: 'BMW X5',
      info: 'Мощный спортивный кроссовер с динамичным дизайном и превосходными характеристиками. Для тех, кто ценит скорость и адреналин.',
      price: '6 500 000 ₽'
    },
    'премиум': {
      image: MercedesB,
      name: 'Mercedes-Benz S-Class',
      info: 'Роскошный автомобиль бизнес-класса с премиальной отделкой салона и передовыми технологиями комфорта.',
      price: '8 230 200 ₽'
    },
    'экологичные': {
      image: LexusRX,
      name: 'Lexus RX',
      info: 'Гибридный кроссовер с минимальным расходом топлива и низким уровнем выбросов. Экологичный выбор для заботы о природе.',
      price: '2 650 000 ₽'
    },
    'компактные': {
      image: VolkswagenPolo,
      name: 'Volkswagen Polo',
      info: 'Компактный хэтчбек с отличной управляемостью и экономичностью. Идеален для молодых водителей и городской езды.',
      price: '1 850 000 ₽'
    },
    'внедорожники': {
      image: NissanQashqai,
      name: 'Nissan Qashqai',
      info: 'Современный кроссовер с превосходной проходимостью и надежностью. Создан для городских и загородных поездок.',
      price: '5 800 000 ₽'
    },
    'электрические': {
      image: AudiA4,
      name: 'Audi A4',
      info: 'Инновационный автомобиль с современными технологиями и запасом хода до 500 км. Будущее автомобильной индустрии уже здесь.',
      price: '4 200 030 ₽'
    }
  };

  // Обработчик изменения телефона
  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, ''); // Только цифры
    setPhone(value);
    if (phoneError) {
      setPhoneError('');
    }
  };

  // Обработчик отправки формы
  const handleSubmitOffer = () => {
    if (phone.length < 10) {
      setPhoneError('Пожалуйста, введите корректный номер телефона');
      return;
    }
    
    console.log('Отправка предложения для телефона:', phone);
    setPhone('');
    setPhoneError('');
    
    // Показываем alert об успешной отправке
    alert('Заявка успешно отправлена! Мы свяжемся с вами в ближайшее время.');
  };

  // Обработчик кнопки "Все подборки"
  const handleAllSelections = () => {
    console.log('Переход ко всем подборкам');
    // Здесь можно добавить логику перехода на страницу со всеми подборками
  };

  // Обработчик для просмотра карточки (открытие модального окна)
  const handleViewCard = (cardType) => {
    console.log('=== КЛИК НА ПОДРОБНЕЕ ===');
    console.log('cardType:', cardType);
    console.log('Текущее showModal:', selectedCar);
    
    setSelectedCar(cardType);
    document.body.classList.add('modal-open');
    window.dispatchEvent(new Event('modalOpen'));
    
    console.log('После установки - selectedCar должно быть:', cardType);
  };

  // Закрытие модального окна
  const handleCloseModal = () => {
    setSelectedCar(null);
    document.body.classList.remove('modal-open');
    window.dispatchEvent(new Event('modalClose'));
  };

  // Добавление/удаление из избранного
  const handleToggleFavorite = (cardCategory) => {
    // Получаем текущие избранные из localStorage
    const currentFavorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    
    // Создаем объект товара для избранного
    const favoriteItem = {
      id: cardCategory,
      category: cardCategory,
      name: carData[cardCategory]?.name || cardCategory,
      image: carData[cardCategory]?.image || '',
      price: carData[cardCategory]?.price || '',
      addedAt: new Date().toISOString()
    };
    
    let updatedFavorites;
    const existingIndex = currentFavorites.findIndex(item => item.id === cardCategory);
    
    if (existingIndex !== -1) {
      // Удаляем из избранного
      updatedFavorites = currentFavorites.filter(item => item.id !== cardCategory);
      alert(`${carData[cardCategory]?.name || 'Товар'} удален из избранного`);
    } else {
      // Добавляем в избранное
      updatedFavorites = [...currentFavorites, favoriteItem];
      alert(`${carData[cardCategory]?.name || 'Товар'} добавлен в избранное!`);
    }
    
    // Сохраняем в localStorage
    localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
    
    // Обновляем локальное состояние для UI
    setFavorites(prev => ({
      ...prev,
      [cardCategory]: existingIndex === -1
    }));
    
    // Уведомляем Header о изменении
    window.dispatchEvent(new Event('favoritesUpdated'));
  };

  // Добавление/удаление из корзины
  const handleToggleCart = (cardCategory) => {
    // Получаем текущую корзину из localStorage
    const currentCart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    // Создаем объект товара для корзины
    const cartItem = {
      id: cardCategory,
      category: cardCategory,
      name: carData[cardCategory]?.name || cardCategory,
      image: carData[cardCategory]?.image || '',
      price: carData[cardCategory]?.price || '',
      quantity: 1,
      addedAt: new Date().toISOString()
    };
    
    let updatedCart;
    const existingIndex = currentCart.findIndex(item => item.id === cardCategory);
    
    if (existingIndex !== -1) {
      // Удаляем из корзины
      updatedCart = currentCart.filter(item => item.id !== cardCategory);
      alert(`${carData[cardCategory]?.name || 'Товар'} удален из корзины`);
    } else {
      // Добавляем в корзину
      updatedCart = [...currentCart, cartItem];
      alert(`${carData[cardCategory]?.name || 'Товар'} добавлен в корзину!`);
    }
    
    // Сохраняем в localStorage
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    
    // Обновляем локальное состояние для UI
    setCart(prev => ({
      ...prev,
      [cardCategory]: existingIndex === -1
    }));
    
    // Уведомляем Header о изменении
    window.dispatchEvent(new Event('cartUpdated'));
  };

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    setFavorites(favorites.reduce((acc, item) => ({ ...acc, [item.id]: true }), {}));
    setCart(cart.reduce((acc, item) => ({ ...acc, [item.id]: true }), {}));
  }, []);

  useEffect(() => {
    const handleFavoritesUpdate = () => {
      const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
      setFavorites(favorites.reduce((acc, item) => ({ ...acc, [item.id]: true }), {}));
    };
    
    const handleCartUpdate = () => {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      setCart(cart.reduce((acc, item) => ({ ...acc, [item.id]: true }), {}));
    };
    
    window.addEventListener('favoritesUpdated', handleFavoritesUpdate);
    window.addEventListener('cartUpdated', handleCartUpdate);
    
    return () => {
      window.removeEventListener('favoritesUpdated', handleFavoritesUpdate);
      window.removeEventListener('cartUpdated', handleCartUpdate);
    };
  }, []);

  return (
    <div className="selections-section">
      {/* Заголовок и навигация */}
      <div className="selections-header">
        <div className="header-left">
          <h2 className="selections-title">Наши подборки</h2>
          <button className="all-selections-btn" onClick={handleAllSelections}>Все подборки</button>
        </div>
      </div>

      {/* Карточки */}
      <div className="selections-cards-container">
        <div className="selections-cards">
          {cardSets.map((cardSet, setIndex) => (
            <div key={setIndex} className="card-set">
              {cardSet.map((card) => (
                <div key={card.id} className="selection-card">
                  <div className={`card-image ${card.type}`}>
                    <button 
                      className={`favorite-btn ${favorites[card.category] ? 'active' : ''}`}
                      onClick={() => handleToggleFavorite(card.category)}
                    >
                      <FaHeart />
                    </button>
                  </div>
                  <div className="card-title">{card.title}</div>
                  <div className="card-actions">
                    <button 
                      className="details-btn" 
                      onClick={() => handleViewCard(card.category)}
                    >
                      Подробнее
                    </button>
                    <button 
                      className={`cart-btn ${cart[card.category] ? 'active' : ''}`}
                      onClick={() => handleToggleCart(card.category)}
                    >
                      <FaShoppingCart />
                      {cart[card.category] ? 'В корзине' : 'В корзину'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Баннер "Перебьем предложения" */}
      <div className="competitive-banner">
        <div className="banner-content">
          {/* Левая часть с перчаткой */}
          <div className="banner-left">
            <div className="boxing-glove">
              <div className="glove-body"></div>
              <div className="glove-wrap"></div>
            </div>
          </div>

          {/* Правая часть с текстом и формой */}
          <div className="banner-right">
            <h1 className="banner-title">ПЕРЕБЬЕМ ПРЕДЛОЖЕНИЯ ОТ КОНКУРЕНТОВ!</h1>
            
            <div className="discount-info">
              <span className="discount-text">Скидки</span>
              <span className="discount-value">от 10 до 25%</span>
              <span className="discount-text">стоимость автомобиля</span>
            </div>

            <div className="form-section">
              
              <div className="input-group">
                <div className="phone-input-wrapper">
                  <FaPhone className="phone-icon-form" />
                  <input 
                    type="tel" 
                    placeholder="+7 (999) 123-45-67" 
                    className="phone-input"
                    value={phone}
                    onChange={handlePhoneChange}
                  />
                </div>
                <button className="get-offer-btn" onClick={handleSubmitOffer}>ПОЛУЧИТЬ ПРЕДЛОЖЕНИЕ</button>
              </div>
              {phoneError && <div className="error-message">{phoneError}</div>}
            </div>

            <p className="disclaimer">
              Нажимая кнопку "Отправить" Вы даете согласие на обработку своих персональных данных
            </p>
          </div>
        </div>
      </div>

      {/* ПРОСТОЕ МОДАЛЬНОЕ ОКНО ДЛЯ ТЕСТА */}
      {selectedCar && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(0, 0, 0, 0.9)',
          zIndex: 99999,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '40px',
            borderRadius: '15px',
            maxWidth: '600px',
            width: '90%',
            textAlign: 'center'
          }}>
            <h2>🚗 МОДАЛЬНОЕ ОКНО РАБОТАЕТ!</h2>
            <p>Выбранная машина: <strong>{selectedCar || 'Не выбрана'}</strong></p>
            
            {selectedCar && carData[selectedCar] && (
              <div>
                <h3>{carData[selectedCar].name}</h3>
                <img 
                  src={carData[selectedCar].image} 
                  alt={carData[selectedCar].name}
                  style={{
                    width: '100%', 
                    maxHeight: '200px', 
                    objectFit: 'cover', 
                    borderRadius: '10px',
                    marginBottom: '15px'
                  }}
                />
                <p>{carData[selectedCar].info}</p>
                <div style={{
                  fontSize: '24px', 
                  fontWeight: 'bold', 
                  color: '#ca0100',
                  marginTop: '15px'
                }}>
                  {carData[selectedCar].price}
                </div>
              </div>
            )}
            
            <button 
              onClick={handleCloseModal}
              style={{
                background: '#ca0100',
                color: 'white',
                padding: '15px 30px',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                cursor: 'pointer',
                marginTop: '20px'
              }}
            >
              Закрыть
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
