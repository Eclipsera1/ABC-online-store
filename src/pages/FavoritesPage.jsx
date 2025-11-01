import React, { useState, useEffect } from 'react';
import { FaHeart, FaShoppingCart, FaEye } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs/Breadcrumbs';
import './FavoritesPage.css';



import AudiA4 from '../components/carsImages/Audi-a4.JPG';
import TayotaCamry from '../components/carsImages/Tayota.jpg';
import MercedesB from '../components/carsImages/Mersedes-Benz.jpg';
import BMWX5  from '../components/carsImages/Bmw-X5.avif';
import HindaCivic from '../components/carsImages/Honda-Cvic.webp';
import LexusRX from '../components/carsImages/Lexus-RX.jpg';
import FordFocus from '../components/carsImages/Ford-Focus.jpg';
import VolkswagenPolo from '../components/carsImages/Volkswagen-Polo.jpg';
import KiaRio from '../components/carsImages/Kia-Rio.jpg';
import NissanQashqai from '../components/carsImages/Nissan-Qashqai.jpg';
import HyundaiSolaris from '../components/carsImages/Hyundai-Solaris.jpg';
import VolvoXC60 from '../components/carsImages/Volvo XC60.jpg';
import MazdaCX5 from '../components/carsImages/Mazda-CX-5.jpg';
import SkodaOctavia from '../components/carsImages/Skoda Octavia.jpg';
import ChevroletCruze from '../components/carsImages/Chevrolet-Cruze.jpg';
import RenaultDuster from '../components/carsImages/Renault-Duster.jpg';
import HavalF7 from '../components/carsImages/Haval-F7.jpg';
import MitsubishiOutlander from '../components/carsImages/Mitsubishi-Outlander.jpg';
import CheryTiggo7 from '../components/carsImages/Chery-Tiggo-7.jpg';
import SubaruForester from '../components/carsImages/Subaru-Forester.jpg';
import InfinitiQX50 from '../components/carsImages/Infiniti QX50.jpg';
import Peugeot308 from '../components/carsImages/Peugeot-308.jpg';
import CitroenC4 from '../components/carsImages/Citroen-C4.jpg';
import OpelAstra from '../components/carsImages/Opel-Astra-car.jpg';
import GeelyAtlas from '../components/carsImages/Geely-Atlas.jpg';
import SuzukiVitara from '../components/carsImages/Suzuki-Vitara.jpg';
import ExeedTXL from '../components/carsImages/Exeed-TXL.jpg';
import FiatDucato from '../components/carsImages/Fiat-Ducato-car.jpg';
import LadaVesta from '../components/carsImages/Lada-Vesta.jpg';
import DatsunONDO from '../components/carsImages/Datsun-on-DO.jpg';


export default function FavoritesPage() {
  const [favorites, setFavorites] = useState([]);
  const navigate = useNavigate();

  // Маппинг изображений автомобилей
  const carImages = {
    // По брендам
    'Audi': AudiA4,
    'Toyota': TayotaCamry,
    'Mercedes': MercedesB,
    'BMW': BMWX5,
    'Honda': HindaCivic,
    'Lexus': LexusRX,
    'Ford': FordFocus,
    'Volkswagen': VolkswagenPolo,
    'Kia': KiaRio,
    'Nissan': NissanQashqai,
    'Hyundai': HyundaiSolaris,
    'Volvo': VolvoXC60,
    'Mazda': MazdaCX5,
    'Skoda': SkodaOctavia,
    'Chevrolet': ChevroletCruze,
    'Renault': RenaultDuster,
    'Haval': HavalF7,
    'Mitsubishi': MitsubishiOutlander,
    'Chery': CheryTiggo7,
    'Subaru': SubaruForester,
    'Infiniti': InfinitiQX50,
    'Peugeot': Peugeot308,
    'Citroen': CitroenC4,
    'Opel': OpelAstra,
    'Geely': GeelyAtlas,
    'Suzuki': SuzukiVitara,
    'Exeed': ExeedTXL,
    'Fiat': FiatDucato,
    'Lada': LadaVesta,
    'Datsun': DatsunONDO,
    // По конкретным моделям
    'Audi A4': AudiA4,
    'Toyota Camry': TayotaCamry,
    'Mercedes-Benz': MercedesB,
    'BMW X5': BMWX5,
    'Honda Civic': HindaCivic,
    'Lexus RX': LexusRX,
    'Ford Focus': FordFocus,
    'Volkswagen Polo': VolkswagenPolo,
    'Kia Rio': KiaRio,
    'Nissan Qashqai': NissanQashqai,
    'Hyundai Solaris': HyundaiSolaris,
    'Volvo XC60': VolvoXC60,
    'Mazda CX-5': MazdaCX5,
    'Skoda Octavia': SkodaOctavia,
    'Chevrolet Cruze': ChevroletCruze,
    'Renault Duster': RenaultDuster,
    'Haval F7': HavalF7,
    'Mitsubishi Outlander': MitsubishiOutlander,
    'Chery Tiggo 7': CheryTiggo7,
    'Subaru Forester': SubaruForester,
    'Infiniti QX50': InfinitiQX50,
    'Peugeot 308': Peugeot308,
    'Citroen C4': CitroenC4,
    'Opel Astra': OpelAstra,
    'Geely Atlas': GeelyAtlas,
    'Suzuki Vitara': SuzukiVitara,
    'Exeed TXL': ExeedTXL,
    'Fiat Ducato': FiatDucato,
    'Lada Vesta': LadaVesta,
    'Datsun on-DO': DatsunONDO
  };

  // Функция для получения изображения автомобиля
  const getCarImage = (item) => {
    // Сначала пробуем найти по точному названию модели
    if (item.name && carImages[item.name]) {
      return carImages[item.name];
    }
    
    // Затем пробуем найти по бренду
    if (item.brand && carImages[item.brand]) {
      return carImages[item.brand];
    }
    
    // Пробуем найти по частичному совпадению в названии
    const itemName = item.name || '';
    const foundKey = Object.keys(carImages).find(key => 
      itemName.toLowerCase().includes(key.toLowerCase()) ||
      key.toLowerCase().includes(itemName.toLowerCase())
    );
    
    if (foundKey) {
      return carImages[foundKey];
    }
    
    // Если есть оригинальное изображение, используем его
    if (item.image && item.image !== '/logo512.png') {
      return item.image;
    }
    
    // Возвращаем случайное изображение из доступных
    const imageValues = Object.values(carImages);
    const randomIndex = Math.floor(Math.random() * imageValues.length);
    return imageValues[randomIndex];
  };

  // Загружаем избранное из localStorage
  useEffect(() => {
    const savedFavorites = localStorage.getItem('favorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  // Удаление из избранного
  const removeFromFavorites = (itemId) => {
    const itemToRemove = favorites.find(item => item.id === itemId);
    const updatedFavorites = favorites.filter(item => item.id !== itemId);
    setFavorites(updatedFavorites);
    localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
    
    // Отправляем событие для обновления Header
    window.dispatchEvent(new Event('favoritesUpdated'));
    
    // Показываем alert
    alert(`${itemToRemove?.name || 'Товар'} удален из избранного`);
  };

  // Добавление в корзину
  const addToCart = (item) => {
    const savedCart = localStorage.getItem('cart');
    const cart = savedCart ? JSON.parse(savedCart) : [];
    
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    if (!existingItem) {
      cart.push({ ...item, quantity: 1 });
      localStorage.setItem('cart', JSON.stringify(cart));
      
      // Отправляем событие для обновления Header
      window.dispatchEvent(new Event('cartUpdated'));
      
      alert(`${item.name || 'Товар'} добавлен в корзину!`);
    } else {
      alert(`${item.name || 'Товар'} уже в корзине!`);
    }
  };

  // Функция для просмотра подробностей
  const viewDetails = (item) => {
    console.log('Просмотр деталей:', item);
    // Здесь можно добавить логику для открытия модального окна или перехода на страницу товара
  };

  // Функция для сброса всех избранных
  const clearAllFavorites = () => {
    if (favorites.length === 0) return;
    
    setFavorites([]);
    localStorage.removeItem('favorites');
    
    // Отправляем событие для обновления Header
    window.dispatchEvent(new Event('favoritesUpdated'));
  };

  return (
    <div className="favorites-page">
      {/* Breadcrumbs */}
      <Breadcrumbs />
      
      <div className="favorites-container">
        {/* Заголовок страницы */}
        <div className="page-header">
          <h1 className="page-title">
            <FaHeart className="title-icon" />
            Избранное {favorites.length}
          </h1>
          {favorites.length > 0 && (
            <button 
              className="reset-favorites-btn"
              onClick={clearAllFavorites}
              title="Очистить все избранное"
            >
              Сбросить
            </button>
          )}
        </div>

        {/* Промо секция */}
        <div className="promo-section">
          <div className="promo-card">
            <div className="promo-text">Автокредит Рассрочка 0%</div>
            <div className="promo-dropdown">
              <div className="dropdown-item">Проверенные авто</div>
              <div className="dropdown-item">С гарантией</div>
            </div>
          </div>
        </div>

        {favorites.length === 0 ? (
          <div className="empty-favorites">
            <FaHeart className="empty-icon" />
            <h2>Ваше избранное пусто</h2>
            <p>Добавьте товары в избранное, чтобы не потерять их</p>
            <button className="browse-button" onClick={() => navigate('/products')}>
              Перейти к покупкам
            </button>
          </div>
        ) : (
          <div className="favorites-grid">
            {favorites.map((item) => (
              <div key={item.id} className="favorite-card">
                {/* Заголовок карточки */}
                <div className="card-header">
                  <div className="car-info">
                    <h3 className="car-brand">{item.brand}</h3>
                    <h4 className="car-model">{item.name}</h4>
                  </div>
                  <button 
                    className="remove-favorite-btn"
                    onClick={() => removeFromFavorites(item.id)}
                    title="Удалить из избранного"
                  >
                    <FaHeart />
                  </button>
                </div>

                {/* Изображение автомобиля */}
                <div className="car-image">
                  <img 
                    src={getCarImage(item)} 
                    alt={item.name || 'Автомобиль'}
                    onError={(e) => { 
                      // Если изображение не загрузилось, пробуем другое случайное
                      const imageValues = Object.values(carImages);
                      const randomIndex = Math.floor(Math.random() * imageValues.length);
                      e.currentTarget.src = imageValues[randomIndex];
                    }}
                  />
                </div>

                {/* Информация о цене */}
                <div className="price-info">
                  <div className="price">{item.price}</div>
                  <div className="credit">Кредит от 100 000 ₽/мес.</div>
                </div>

                {/* Кнопки действий */}
                <div className="card-actions">
                  <button 
                    className="cart-btn"
                    onClick={() => addToCart(item)}
                  >
                    <FaShoppingCart />
                    В корзину
                  </button>
                  <button 
                    className="details-btn"
                    onClick={() => viewDetails(item)}
                  >
                    <FaEye />
                    Подробнее
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
