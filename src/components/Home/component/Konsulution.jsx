import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Konsulution.css';
import { FaHeart, FaGift, FaShieldAlt, FaSnowflake, FaTachometerAlt, FaGasPump, FaClock } from 'react-icons/fa';



import AudiA4 from '../../carsImages/Audi-a4.JPG';
import TayotaCamry from '../../carsImages/Tayota.jpg';
import MercedesB from '../../carsImages/Mersedes-Benz.jpg';
import BMWX5  from '../../carsImages/Bmw-X5.avif';
import LexusRX from '../../carsImages/Lexus-RX.jpg';
import SkodaOctavia from '../../carsImages/Skoda Octavia.jpg';


export default function Konsulution() {
  const navigate = useNavigate();
  const [cars, setCars] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [compareItems, setCompareItems] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(6);
  const [showCarDetails, setShowCarDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Генерация данных об автомобилях

  









  useEffect(() => {
    const generateCars = () => {
      const carData = [
        {
          id: 1,
          brand: 'Lexus',
          model: 'RX',
          trim: '300h',
          price: 1610630,
          creditPayment: 105000,
          power: 115,
          fuelConsumption: 5.3,
          maxSpeed: 189,
          acceleration: 10.3,
          year: 2020,
          mileage: 0,
          bodyType: 'Седан',
          fuelType: 'Бензин',
          transmission: 'Механика',
          engine: '1.6 MPI',
          color: 'Белый',
          isNew: true,
          hasDiscount: true,
          discount: 303000,
          gifts: ['Оборудование в подарок', 'КАСКО в подарок', 'Комплект резины в подарок'],
          images: [LexusRX, LexusRX, LexusRX],
          description: 'Комфортный семейный седан с отличным соотношением цена-качество',
          features: ['Кондиционер', 'Электростеклоподъемники', 'ABS', 'ESP', 'Подушки безопасности'],
          availableColors: ['Белый', 'Черный', 'Серебристый', 'Синий'],
          warranty: '3 года или 100 000 км',
          tradeIn: true,
          leasing: true
        },
        {
          id: 2,
          brand: 'Skoda',
          model: 'Octavia',
          trim: '1.6 MPI MT Active',
          price: 2662400,
          creditPayment: 515720,
          power: 115,
          fuelConsumption: 5.3,
          maxSpeed: 189,
          acceleration: 10.3,
          year: 2024,
          mileage: 0,
          bodyType: 'Седан',
          fuelType: 'Бензин',
          transmission: 'Механика',
          engine: '1.6 MPI',
          color: 'Белый',
          isNew: true,
          hasDiscount: true,
          discount: 204000,
          gifts: ['Оборудование в подарок', 'КАСКО в подарок', 'Комплект резины в подарок'],
          images: [SkodaOctavia, SkodaOctavia, SkodaOctavia],
          description: 'Комфортный семейный седан с отличным соотношением цена-качество',
          features: ['Кондиционер', 'Электростеклоподъемники', 'ABS', 'ESP', 'Подушки безопасности'],
          availableColors: ['Белый', 'Черный', 'Серебристый', 'Синий'],
          warranty: '3 года или 100 000 км',
          tradeIn: true,
          leasing: true
        },
        {
          id: 3,
          brand: 'Mercedes-Benz',
          model: 'C',
          trim: 'C 200pm',
          price: 2615000,
          creditPayment: 100240,
          power: 115,
          fuelConsumption: 5.3,
          maxSpeed: 189,
          acceleration: 10.3,
          year: 2024,
          mileage: 0,
          bodyType: 'Седан',
          fuelType: 'Бензин',
          transmission: 'Механика',
          engine: '1.6 MPI',
          color: 'Белый',
          isNew: true,
          hasDiscount: true,
          discount: 603000,
          gifts: ['Оборудование в подарок', 'КАСКО в подарок', 'Комплект резины в подарок'],
          images: [MercedesB, MercedesB, MercedesB],
          description: 'Комфортный семейный седан с отличным соотношением цена-качество',
          features: ['Кондиционер', 'Электростеклоподъемники', 'ABS', 'ESP', 'Подушки безопасности'],
          availableColors: ['Белый', 'Черный', 'Серебристый', 'Синий'],
          warranty: '3 года или 100 000 км',
          tradeIn: true,
          leasing: true
        },
        {
          id: 4,
          brand: 'Toyota',
          model: 'Camry',
          trim: '2.0',
          price: 4615000,
          creditPayment: 115000,
          power: 245,
          fuelConsumption: 5.3,
          maxSpeed: 189,
          acceleration: 10.3,
          year: 2024,
          mileage: 0,
          bodyType: 'Седан',
          fuelType: 'Бензин',
          transmission: 'Механика',
          engine: '1.6 MPI',
          color: 'Белый',
          isNew: true,
          hasDiscount: true,
          discount: 300000,
          gifts: ['Оборудование в подарок', 'КАСКО в подарок', 'Комплект резины в подарок'],
          images: [TayotaCamry, TayotaCamry, TayotaCamry],
          description: 'Комфортный семейный седан с отличным соотношением цена-качество',
          features: ['Кондиционер', 'Электростеклоподъемники', 'ABS', 'ESP', 'Подушки безопасности'],
          availableColors: ['Белый', 'Черный', 'Серебристый', 'Синий'],
          warranty: '3 года или 100 000 км',
          tradeIn: true,
          leasing: true
        },
        {
          id: 5,
          brand: 'Audi',
          model: 'A4',
          trim: '2.0 TFSI',
          price: 2615000,
          creditPayment: 100240,
          power: 190,
          fuelConsumption: 5.3,
          maxSpeed: 189,
          acceleration: 10.3,
          year: 2024,
          mileage: 0,
          bodyType: 'Седан',
          fuelType: 'Бензин',
          transmission: 'Механика',
          engine: '1.6 MPI',
          color: 'Белый',
          isNew: true,
          hasDiscount: true,
          discount: 300000,
          gifts: ['Оборудование в подарок', 'КАСКО в подарок', 'Комплект резины в подарок'],
          images: [AudiA4, AudiA4, AudiA4],
          description: 'Комфортный семейный седан с отличным соотношением цена-качество',
          features: ['Кондиционер', 'Электростеклоподъемники', 'ABS', 'ESP', 'Подушки безопасности'],
          availableColors: ['Белый', 'Черный', 'Серебристый', 'Синий'],
          warranty: '3 года или 100 000 км',
          tradeIn: true,
          leasing: true
        },
        {
          id: 6,
          brand: 'BMW',
          model: 'X5',
          trim: 'xDrive30d',
          price: 6615000,
          creditPayment: 110040,
          power: 265,
          fuelConsumption: 5.3,
          maxSpeed: 189,
          acceleration: 10.3,
          year: 2024,
          mileage: 0,
          bodyType: 'Седан',
          fuelType: 'Бензин',
          transmission: 'Механика',
          engine: '1.6 MPI',
          color: 'Белый',
          isNew: true,
          hasDiscount: true,
          discount: 300400,
          gifts: ['Оборудование в подарок', 'КАСКО в подарок', 'Комплект резины в подарок'],
          images: [BMWX5, BMWX5, BMWX5],
          description: 'Комфортный семейный седан с отличным соотношением цена-качество',
          features: ['Кондиционер', 'Электростеклоподъемники', 'ABS', 'ESP', 'Подушки безопасности'],
          availableColors: ['Белый', 'Черный', 'Серебристый', 'Синий'],
          warranty: '3 года или 100 000 км',
          tradeIn: true,
          leasing: true
        }
      ];
      
      setCars(carData);
    };

    generateCars();
  }, []);

  // Загружаем избранное из localStorage при монтировании компонента
  useEffect(() => {
    const savedFavorites = localStorage.getItem('favorites');
    if (savedFavorites) {
      const favoritesData = JSON.parse(savedFavorites);
      setFavorites(favoritesData.map(item => item.id));
    }
  }, []);

  // Функция для добавления в избранное (только один раз для каждого товара)
  const toggleFavorite = (carItem) => {
    const savedFavorites = localStorage.getItem('favorites');
    const currentFavorites = savedFavorites ? JSON.parse(savedFavorites) : [];
    
    const isAlreadyFavorite = currentFavorites.some(item => item.id === carItem.id);
    
    let updatedFavorites;
    if (isAlreadyFavorite) {
      // Удаляем из избранного
      updatedFavorites = currentFavorites.filter(item => item.id !== carItem.id);
    } else {
      // Добавляем в избранное (только если его там нет)
      updatedFavorites = [...currentFavorites, carItem];
    }
    
    localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
    setFavorites(updatedFavorites.map(item => item.id));
    
    // Отправляем событие для обновления Header
    window.dispatchEvent(new Event('favoritesUpdated'));
  };

  // Функция для добавления в корзину (бесконечно с увеличением количества)
  const addToCart = (carItem) => {
    const savedCart = localStorage.getItem('cart');
    const currentCart = savedCart ? JSON.parse(savedCart) : [];
    
    const existingItemIndex = currentCart.findIndex(item => item.id === carItem.id);
    
    let updatedCart;
    if (existingItemIndex !== -1) {
      // Увеличиваем количество существующего товара
      updatedCart = [...currentCart];
      updatedCart[existingItemIndex].quantity = (updatedCart[existingItemIndex].quantity || 1) + 1;
    } else {
      // Добавляем новый товар с количеством 1
      updatedCart = [...currentCart, { ...carItem, quantity: 1 }];
    }
    
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    
    // Отправляем событие для обновления Header
    window.dispatchEvent(new Event('cartUpdated'));
    
    // Показываем уведомление
    alert(`Товар добавлен в корзину! ${existingItemIndex !== -1 ? `Количество: ${updatedCart[existingItemIndex].quantity}` : ''}`);
  };

  // Функция для добавления к сравнению
  const toggleCompare = (carId) => {
    setCompareItems(prev => {
      if (prev.includes(carId)) {
        return prev.filter(id => id !== carId);
      } else if (prev.length < 3) {
        return [...prev, carId];
      } else {
        alert('Можно сравнить максимум 3 автомобиля');
        return prev;
      }
    });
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





  // Функция для показа деталей автомобиля
  const openCarDetails = (car) => {
    setShowCarDetails(car);
    window.dispatchEvent(new Event('modalOpen'));
  };

  // Функция для закрытия деталей
  const closeCarDetails = () => {
    setShowCarDetails(null);
    window.dispatchEvent(new Event('modalClose'));
  };

  // Функция для резервирования автомобиля
  const reserveCar = (carId) => {
    console.log('Резервирование автомобиля:', carId);
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      alert('Автомобиль забронирован! Мы свяжемся с вами.');
    }, 2000);
  };

  // Функция для покупки автомобиля
  const buyCar = (carId) => {
    console.log('Покупка автомобиля:', carId);
    // Здесь можно добавить логику для покупки
  };

  // Функция для получения подробной информации
  const getMoreInfo = (carId) => {
    console.log('Получение подробной информации:', carId);
    // Здесь можно добавить логику для получения информации
  };



  // Функция для получения прайс-листа


  // Пагинация
  const totalPages = Math.ceil(cars.length / itemsPerPage);
  const currentCars = cars.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const goToPage = (page) => {
    setCurrentPage(page);
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const goToPrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  // Функция для перехода на страницу всех товаров
  const goToAllProducts = () => {
    navigate('/products');
  };

  return (
    <div className='konsulu-section'>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px', marginBottom: '40px', color: 'rgba(38, 38, 38, 1)', fontSize: '24px', fontWeight: 'bold'}}>
        <h1>Автомобили в наличии</h1>
      </div>
      
      <div className="cards-grid">
        {currentCars.map((car) => (
          <div key={car.id} className="card">
            <div className="card-header">
              <div className="car-title">
                <h2>{car.brand} {car.model}</h2>
                <h3>{car.trim}</h3>
              </div>
              <div className="utility-icons-card">
                <button 
                  onClick={() => toggleFavorite({
                    id: car.id,
                    name: `${car.brand} ${car.model}`,
                    brand: car.brand,
                    description: car.description,
                    price: car.price.toLocaleString('ru-RU') + ' ₽',
                    year: car.year,
                  })} 
                  className={`favorite-btn ${favorites.includes(car.id) ? 'active' : ''}`}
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
                </button>
              </div>
            </div>
            
            {car.hasDiscount && (
              <div className="promo-section">
                <div className="promo-badge">Предложение дня</div>
                <div className="promo-text">Выгода до {car.discount.toLocaleString('ru-RU')} ₽</div>
              </div>
            )}

            <div className="card-content">
              <div className="left-section">
                <div className="gifts-section">
                  {car.gifts.map((gift, index) => (
                    <div key={index} className="gift-item">
                      <div className="gift-icon">
                        {gift.includes('КАСКО') ? <FaShieldAlt /> : 
                         gift.includes('резина') ? <FaSnowflake /> : <FaGift />}
                      </div>
                      <span>{gift}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="right-section">
                <div className="car-image-placeholder">
                  <img
                    src={car.images?.[0] || '/logo512.png'}
                    alt={`${car.brand} ${car.model}`}
                    onError={(e) => { e.currentTarget.src = '/logo512.png'; }}
                  />
                </div>
              </div>
            </div>

            <div className="price-section">
              <div className="price">{car.price.toLocaleString('ru-RU')} ₽</div>
              <div className="credit">Кредит {car.creditPayment.toLocaleString('ru-RU')} ₽/мес.</div>
            </div>

            <div className="specs-section">
              <div className="spec-item">
                <div className="spec-icon">
                  <FaTachometerAlt />
                </div>
                <span>{car.power} л.с.</span>
              </div>
              <div className="spec-item">
                <div className="spec-icon">
                  <FaGasPump />
                </div>
                <span>{car.fuelConsumption} л/100км</span>
              </div>
              <div className="spec-item">
                <div className="spec-icon">
                  <FaTachometerAlt />
                </div>
                <span>{car.maxSpeed} км/ч</span>
              </div>
              <div className="spec-item">
                <div className="spec-icon">
                  <FaClock />
                </div>
                <span>{car.acceleration} с</span>
              </div>
            </div>

            <div className="action-buttons">
              <button className="btn-reserve" onClick={() => reserveCar(car.id)} style={{ cursor: isLoading ? 'not-allowed' : 'pointer' }} >
                {isLoading ? 'Загружаем...' : 'Резерв онлайн'}
              </button>
              <button
                className="btn-buy"
                onClick={() => addToCart({
                  id: car.id,
                  name: `${car.brand} ${car.model}`,
                  brand: car.brand,
                  description: car.description,
                  price: car.price.toLocaleString('ru-RU') + ' ₽',
                  year: car.year,
                  image: car.images?.[0] || '/logo512.png'
                })}
              >
                В корзину
              </button>
              <button className="btn-details" onClick={() => openCarDetails(car)}>
                Подробнее
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Пагинация */}
      {totalPages > 1 && (
        <div className="pagination">
          <button 
            className="pagination-btn" 
            onClick={goToPrevPage}
            disabled={currentPage === 1}
          >
            ‹
          </button>
          
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <button
              key={page}
              className={`pagination-btn ${currentPage === page ? 'active' : ''}`}
              onClick={() => goToPage(page)}
            >
              {page}
            </button>
          ))}
          
          <button 
            className="pagination-btn" 
            onClick={goToNextPage}
            disabled={currentPage === totalPages}
          >
            ›
          </button>
        </div>
      )}

      {/* Кнопка "ПОКАЗАТЬ ЕЩЕ" */}
      <div className="show-more-section">
        <button className="btn-show-more" onClick={goToAllProducts}>ПОКАЗАТЬ ЕЩЕ</button>
      </div>

      {/* Модальное окно с деталями автомобиля */}
      {showCarDetails && (
        <div className="car-details-modal" onClick={closeCarDetails}>
          <div className="car-details-content" onClick={(e) => e.stopPropagation()}>
            <div className="car-details-header">
              <h2>{showCarDetails.brand} {showCarDetails.model}</h2>
              <button className="close-details" onClick={closeCarDetails}>✕</button>
            </div>
            
            <div className="car-details-body">
              <div className="car-details-left">
                <div className="car-image-gallery">
                  {showCarDetails.images.map((image, index) => (
                    <div key={index} className="car-image">
                      <img
                        src={image || '/logo512.png'}
                        alt={`${showCarDetails.brand} ${showCarDetails.model} ${index+1}`}
                        onError={(e) => { e.currentTarget.src = '/logo512.png'; }}
                      />
                    </div>
                  ))}
                </div>
                
                <div className="car-specs-detailed">
                  <h4>Технические характеристики</h4>
                  <div className="specs-grid">
                    <div className="spec-row">
                      <span>Двигатель:</span>
                      <span>{showCarDetails.engine}</span>
                    </div>
                    <div className="spec-row">
                      <span>Мощность:</span>
                      <span>{showCarDetails.power} л.с.</span>
                    </div>
                    <div className="spec-row">
                      <span>Трансмиссия:</span>
                      <span>{showCarDetails.transmission}</span>
                    </div>
                    <div className="spec-row">
                      <span>Тип кузова:</span>
                      <span>{showCarDetails.bodyType}</span>
                    </div>
                    <div className="spec-row">
                      <span>Топливо:</span>
                      <span>{showCarDetails.fuelType}</span>
                    </div>
                    <div className="spec-row">
                      <span>Год выпуска:</span>
                      <span>{showCarDetails.year}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="car-details-right">
                <div className="car-price-detailed">
                  <h3>Цена: {showCarDetails.price.toLocaleString('ru-RU')} ₽</h3>
                  {showCarDetails.hasDiscount && (
                    <div className="discount-info">
                      <span className="discount-amount">
                        Скидка: {showCarDetails.discount.toLocaleString('ru-RU')} ₽
                      </span>
                    </div>
                  )}
                </div>
                
                <div className="car-description">
                  <p>{showCarDetails.description}</p>
                </div>
                
                <div className="car-features">
                  <h4>Комплектация</h4>
                  <ul>
                    {showCarDetails.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="car-actions-detailed">
                  <button className="action-btn-primary" onClick={() => reserveCar(showCarDetails.id)}>
                    Забронировать
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
