import React, { useState, useEffect } from 'react';
import { FaClock, FaPhone, FaCheck, FaTimes, FaSearch, FaFilter, FaStar } from 'react-icons/fa';
import Breadcrumbs from '../components/Breadcrumbs/Breadcrumbs';
import './DiscountsPage.css';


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




export default function DiscountsPage() {
  const [filters, setFilters] = useState({
    brand: '',
    discountRange: '',
    priceRange: '',
    carType: ''
  });
  const [sortBy, setSortBy] = useState('discount');
  const [searchQuery, setSearchQuery] = useState('');
  const [timeLeft, setTimeLeft] = useState({
    hours: 1,
    minutes: 45,
    seconds: 22
  });

  // Countdown timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        }
        
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const discountedCars = [
    {
      id: 1,
      brand: 'Toyota',
      model: 'Camry 2023',
      image: TayotaCamry,
      originalPrice: '2 500 000',
      discountedPrice: '2 125 000',
      discount: 15,
      savings: '375 000',
      type: 'sedan',
      isHot: true
    },
    {
      id: 2,
      brand: 'BMW',
      model: 'X5 2022',
      image: BMWX5,
      originalPrice: '5 200 000',
      discountedPrice: '4 160 000',
      discount: 20,
      savings: '1 040 000',
      type: 'crossover',
      isHot: false
    },
    {
      id: 3,
      brand: 'Mercedes',
      model: 'C-Class 2023',
      image: MercedesB,
      originalPrice: '3 800 000',
      discountedPrice: '3 230 000',
      discount: 15,
      savings: '570 000',
      type: 'sedan',
      isHot: true
    },
    {
      id: 4,
      brand: 'Tesla',
      model: 'Model 3 2023',
      image: HindaCivic,
      originalPrice: '4 500 000',
      discountedPrice: '3 375 000',
      discount: 25,
      savings: '1 125 000',
      type: 'electric',
      isHot: true
    },
    {
      id: 5,
      brand: 'Audi',
      model: 'Q7 2022',
      image: AudiA4,
      originalPrice: '6 000 000',
      discountedPrice: '4 800 000',
      discount: 20,
      savings: '1 200 000',
      type: 'crossover',
      isHot: false
    },
    {
      id: 6,
      brand: 'Volkswagen',
      model: 'Tiguan 2023',
      image: VolkswagenPolo,
      originalPrice: '2 800 000',
      discountedPrice: '2 380 000',
      discount: 15,
      savings: '420 000',
      type: 'crossover',
      isHot: false
    }
  ];

  const topDiscountCars = [...discountedCars]
    .sort((a, b) => b.discount - a.discount)
    .slice(0, 5);

  const hotDeals = discountedCars.filter(car => car.isHot);

  const reviews = [
    {
      id: 1,
      name: 'Алексей Петров',
      text: 'Сэкономил 250 000 сом при покупке Toyota Camry — реальная выгода! Качество обслуживания на высоте.',
      savings: '250 000',
      car: 'Toyota Camry',
      rating: 5
    },
    {
      id: 2,
      name: 'Мария Иванова',
      text: 'Купила BMW X5 со скидкой 20%. Очень довольна покупкой и сервисом. Рекомендую всем!',
      savings: '1 040 000',
      car: 'BMW X5',
      rating: 5
    },
    {
      id: 3,
      name: 'Дмитрий Сидоров',
      text: 'Tesla Model 3 с огромной скидкой! Не ожидал такой выгоды. Спасибо ABC AUTO за честные цены.',
      savings: '1 125 000',
      car: 'Tesla Model 3',
      rating: 5
    }
  ];

  const faqItems = [
    {
      question: 'Все ли авто участвуют в скидках?',
      answer: 'Скидки действуют на большинство автомобилей в нашем салоне. Конкретные условия уточняйте у менеджеров.'
    },
    {
      question: 'Можно ли купить в кредит/рассрочку со скидкой?',
      answer: 'Да, все скидки действуют при покупке в кредит или рассрочку. Дополнительных комиссий не взимается.'
    },
    {
      question: 'Сколько длится скидка?',
      answer: 'Срок действия скидок указан для каждого автомобиля отдельно. Обычно от 1 недели до 1 месяца.'
    },
    {
      question: 'Есть ли скрытые платежи?',
      answer: 'Нет, все цены окончательные. Никаких скрытых платежей или дополнительных комиссий нет.'
    }
  ];

  const [openFaq, setOpenFaq] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    model: ''
  });
  const [showModal, setShowModal] = useState(false);
  const [selectedCar, setSelectedCar] = useState(null);

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('Пожалуйста, заполните все обязательные поля');
      return;
    }
    
    // Find selected car for modal
    const car = discountedCars.find(c => `${c.brand} ${c.model}` === formData.model);
    setSelectedCar(car);
    setShowModal(true);
    
    // Add class to body to fade out header
    document.body.classList.add('modal-open');
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedCar(null);
    setFormData({ name: '', phone: '', email: '', model: '' });
    
    // Remove class from body to show header again
    document.body.classList.remove('modal-open');
  };

  const openWhatsApp = () => {
    const message = selectedCar 
      ? `Здравствуйте! Интересует ${selectedCar.brand} ${selectedCar.model} со скидкой ${selectedCar.discount}%. Цена: ${selectedCar.discountedPrice} сом`
      : 'Здравствуйте! Хочу узнать о скидках на автомобили в ABC AUTO';
    const whatsappUrl = `https://wa.me/996700123456?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const openTelegram = () => {
    const message = selectedCar 
      ? `Здравствуйте! Интересует ${selectedCar.brand} ${selectedCar.model} со скидкой ${selectedCar.discount}%. Цена: ${selectedCar.discountedPrice} сом`
      : 'Здравствуйте! Хочу узнать о скидках на автомобили в ABC AUTO';
    const telegramUrl = `https://t.me/abcauto_kg?text=${encodeURIComponent(message)}`;
    window.open(telegramUrl, '_blank');
  };

  const filteredCars = discountedCars.filter(car => {
    const matchesBrand = !filters.brand || car.brand.toLowerCase().includes(filters.brand.toLowerCase());
    const matchesSearch = !searchQuery || 
      car.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      car.model.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = !filters.carType || car.type === filters.carType;
    const matchesDiscount = !filters.discountRange || 
      (filters.discountRange === 'low' && car.discount < 15) ||
      (filters.discountRange === 'medium' && car.discount >= 15 && car.discount < 20) ||
      (filters.discountRange === 'high' && car.discount >= 20);
    
    return matchesBrand && matchesSearch && matchesType && matchesDiscount;
  });

  const sortedCars = [...filteredCars].sort((a, b) => {
    switch (sortBy) {
      case 'discount':
        return b.discount - a.discount;
      case 'price':
        return parseInt(a.discountedPrice.replace(/\s/g, '')) - parseInt(b.discountedPrice.replace(/\s/g, ''));
      case 'popularity':
        return b.id - a.id; // Simple popularity simulation
      default:
        return 0;
    }
  });

  return (
    <div className="discounts-page">
      {/* Breadcrumbs */}
      <Breadcrumbs />

      {/* Hero Section */}
      <div className="discounts-hero">
        <div className="discounts-hero-content">
          <h1 className="discounts-hero-title">Автомобили со скидками от ABC AUTO</h1>
          <p className="discounts-hero-subtitle">
            Снижаем цены на лучшие автомобили — успей купить дешевле
          </p>
          <div className="discounts-hero-banner">
            <div className="discounts-banner-text">
              <span className="discounts-banner-main">Скидки до 25%</span>
              <span className="discounts-banner-sub">на лучшие автомобили</span>
            </div>
          </div>
          <button 
            className="discounts-hero-btn"
            onClick={() => {
              const offersSection = document.querySelector('.discounts-offers');
              if (offersSection) {
                offersSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            Посмотреть скидки
          </button>
        </div>
      </div>

      <div className="discounts-container">
        {/* Filters and Search */}
        <div className="discounts-filters">
          <h2 className="discounts-section-title">Фильтры и поиск</h2>
          <div className="discounts-filters-grid">
            <div className="discounts-search-box">
              <FaSearch className="discounts-search-icon" />
              <input
                type="text"
                placeholder="Поиск по марке или модели..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="discounts-search-input"
              />
            </div>
            
            <select
              value={filters.brand}
              onChange={(e) => handleFilterChange('brand', e.target.value)}
              className="discounts-filter-select"
            >
              <option value="">Все марки</option>
              <option value="Toyota">Toyota</option>
              <option value="BMW">BMW</option>
              <option value="Mercedes">Mercedes</option>
              <option value="Tesla">Tesla</option>
              <option value="Audi">Audi</option>
              <option value="Volkswagen">Volkswagen</option>
            </select>

            <select
              value={filters.discountRange}
              onChange={(e) => handleFilterChange('discountRange', e.target.value)}
              className="discounts-filter-select"
            >
              <option value="">Размер скидки</option>
              <option value="low">До 15%</option>
              <option value="medium">15-20%</option>
              <option value="high">Свыше 20%</option>
            </select>

            <select
              value={filters.carType}
              onChange={(e) => handleFilterChange('carType', e.target.value)}
              className="discounts-filter-select"
            >
              <option value="">Тип автомобиля</option>
              <option value="sedan">Седаны</option>
              <option value="crossover">Кроссоверы</option>
              <option value="electric">Электромобили</option>
            </select>
          </div>
        </div>

        {/* Sorting */}
        <div className="discounts-sorting">
          <span className="discounts-sort-label">Сортировать по:</span>
          <div className="discounts-sort-buttons">
            <button
              className={`discounts-sort-btn ${sortBy === 'discount' ? 'active' : ''}`}
              onClick={() => setSortBy('discount')}
            >
              Размеру скидки
            </button>
            <button
              className={`discounts-sort-btn ${sortBy === 'price' ? 'active' : ''}`}
              onClick={() => setSortBy('price')}
            >
              Цене
            </button>
            <button
              className={`discounts-sort-btn ${sortBy === 'popularity' ? 'active' : ''}`}
              onClick={() => setSortBy('popularity')}
            >
              Популярности
            </button>
          </div>
        </div>

        {/* Best Discount Offers */}
        <div className="discounts-offers">
          <h2 className="discounts-section-title">Лучшие предложения со скидкой</h2>
          <div className="discounts-cars-grid">
            {sortedCars.map(car => (
              <div key={car.id} className="discounts-car-card">
                <div className="discounts-car-image">
                  <img src={car.image} alt={`${car.brand} ${car.model}`} />
                  <div className="discounts-car-badge">💰 Выгода</div>
                  <div className="discounts-discount-badge">-{car.discount}%</div>
                </div>
                <div className="discounts-car-info">
                  <h3 className="discounts-car-title">{car.brand} {car.model}</h3>
                  <div className="discounts-car-prices">
                    <span className="discounts-old-price">
                      <FaTimes className="discounts-cross-icon" />
                      {car.originalPrice} сом
                    </span>
                    <span className="discounts-new-price">
                      <FaCheck className="discounts-check-icon" />
                      {car.discountedPrice} сом
                    </span>
                  </div>
                  <div className="discounts-car-savings">
                    Экономия: {car.savings} сом
                  </div>
                  <div className="discounts-car-actions">
                    <button className="discounts-details-btn">Подробнее</button>
                    <button className="discounts-buy-btn">Купить со скидкой</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hot Deals */}
        <div className="discounts-hot-deals">
          <h2 className="discounts-section-title">Горящие скидки</h2>
          <p className="discounts-hot-subtitle">Ограниченные предложения с обратным отсчетом</p>
          <div className="discounts-timer-section">
            <div className="discounts-timer-content">
              <h3 className="discounts-timer-title">До конца скидки осталось:</h3>
              <div className="discounts-timer">
                <div className="discounts-timer-item">
                  <span className="discounts-timer-number">{String(timeLeft.hours).padStart(2, '0')}</span>
                  <span className="discounts-timer-label">часов</span>
                </div>
                <div className="discounts-timer-separator">:</div>
                <div className="discounts-timer-item">
                  <span className="discounts-timer-number">{String(timeLeft.minutes).padStart(2, '0')}</span>
                  <span className="discounts-timer-label">минут</span>
                </div>
                <div className="discounts-timer-separator">:</div>
                <div className="discounts-timer-item">
                  <span className="discounts-timer-number">{String(timeLeft.seconds).padStart(2, '0')}</span>
                  <span className="discounts-timer-label">секунд</span>
                </div>
              </div>
              <button className="discounts-reserve-btn">Забронировать авто сейчас</button>
            </div>
          </div>
          
          <div className="discounts-hot-cars">
            {hotDeals.map(car => (
              <div key={car.id} className="discounts-hot-card">
                <div className="discounts-hot-image">
                  <img src={car.image} alt={`${car.brand} ${car.model}`} />
                  <div className="discounts-hot-badge">🔥 Горящая скидка</div>
                </div>
                <div className="discounts-hot-info">
                  <h4>{car.brand} {car.model}</h4>
                  <div className="discounts-hot-price">
                    <span className="discounts-hot-old">{car.originalPrice} сом</span>
                    <span className="discounts-hot-new">{car.discountedPrice} сом</span>
                  </div>
                  <div className="discounts-hot-discount">Скидка {car.discount}%</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top 5 Cars by Discount */}
        <div className="discounts-top-cars">
          <h2 className="discounts-section-title">Топ-5 авто по скидкам</h2>
          <div className="discounts-top-list">
            {topDiscountCars.map((car, index) => (
              <div key={car.id} className="discounts-top-item">
                <div className="discounts-top-rank">
                  <span className="discounts-rank-number">{index + 1}</span>
                  <FaStar className="discounts-rank-star" />
                </div>
                <div className="discounts-top-image">
                  <img src={car.image} alt={`${car.brand} ${car.model}`} />
                </div>
                <div className="discounts-top-info">
                  <h4>{car.brand} {car.model}</h4>
                  <div className="discounts-top-discount">Скидка {car.discount}%</div>
                  <div className="discounts-top-savings">Экономия: {car.savings} сом</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Price Comparison */}
        <div className="discounts-comparison">
          <h2 className="discounts-section-title">Сравнение цен</h2>
          <div className="discounts-comparison-table">
            <div className="discounts-table-header">
              <div className="discounts-table-cell">Автомобиль</div>
              <div className="discounts-table-cell">Цена без скидки</div>
              <div className="discounts-table-cell">Цена со скидкой</div>
              <div className="discounts-table-cell">Выгода</div>
            </div>
            {topDiscountCars.slice(0, 3).map(car => (
              <div key={car.id} className="discounts-table-row">
                <div className="discounts-table-cell">
                  <strong>{car.brand} {car.model}</strong>
                </div>
                <div className="discounts-table-cell discounts-old-price-table">
                  {car.originalPrice} сом
                </div>
                <div className="discounts-table-cell discounts-new-price-table">
                  {car.discountedPrice} сом
                </div>
                <div className="discounts-table-cell discounts-savings-table">
                  {car.savings} сом
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Reviews */}
        <div className="discounts-reviews">
          <h2 className="discounts-section-title">Отзывы клиентов</h2>
          <p className="discounts-reviews-subtitle">Реальные истории экономии наших клиентов</p>
          <div className="discounts-reviews-grid">
            {reviews.map(review => (
              <div key={review.id} className="discounts-review-card">
                <div className="discounts-review-header">
                  <h4 className="discounts-review-name">{review.name}</h4>
                  <div className="discounts-review-rating">
                    {[...Array(review.rating)].map((_, i) => (
                      <span key={i} className="discounts-star">⭐</span>
                    ))}
                  </div>
                </div>
                <p className="discounts-review-text">"{review.text}"</p>
                <div className="discounts-review-savings">
                  Сэкономил: <strong>{review.savings} сом</strong>
                </div>
                <div className="discounts-review-car">Автомобиль: {review.car}</div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="discounts-faq">
          <h2 className="discounts-section-title">Частые вопросы</h2>
          <div className="discounts-faq-list">
            {faqItems.map((item, index) => (
              <div key={index} className="discounts-faq-item">
                <button
                  className="discounts-faq-question"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  {item.question}
                  <span className={`discounts-faq-arrow ${openFaq === index ? 'open' : ''}`}>▼</span>
                </button>
                {openFaq === index && (
                  <div className="discounts-faq-answer">{item.answer}</div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Personal Discount Form */}
        <div className="discounts-form-section">
          <h2 className="discounts-section-title">Получить персональную скидку</h2>
          <p className="discounts-form-subtitle">Оставьте заявку и получите индивидуальное предложение</p>
          <form className="discounts-form" onSubmit={handleFormSubmit}>
            <div className="discounts-form-group">
              <input
                type="text"
                placeholder="Ваше имя *"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="discounts-form-input"
                required
              />
            </div>
            <div className="discounts-form-group">
              <input
                type="tel"
                placeholder="Телефон *"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="discounts-form-input"
                required
              />
            </div>
            <div className="discounts-form-group">
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="discounts-form-input"
              />
            </div>
            <div className="discounts-form-group">
              <select
                value={formData.model}
                onChange={(e) => setFormData({...formData, model: e.target.value})}
                className="discounts-form-input discounts-form-select"
              >
                <option value="">Выберите желаемую модель</option>
                {discountedCars.map(car => (
                  <option key={car.id} value={`${car.brand} ${car.model}`}>
                    {car.brand} {car.model} (скидка {car.discount}%)
                  </option>
                ))}
              </select>
            </div>
            <button type="submit" className="discounts-form-btn">
              <FaPhone className="discounts-form-icon" />
              Узнать скидку
            </button>
          </form>
        </div>
      </div>

      {/* Modal Window */}
      {showModal && selectedCar && (
        <div className="discounts-modal-overlay" onClick={closeModal}>
          <div className="discounts-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="discounts-modal-close" onClick={closeModal}>×</button>

            <div className="discounts-modal-car">
              <div className="discounts-modal-image">
                <img src={selectedCar.image} alt={`${selectedCar.brand} ${selectedCar.model}`} />
                <div className="discounts-modal-badge">-{selectedCar.discount}%</div>
              </div>
              
              <div className="discounts-modal-info">
                <h4>{selectedCar.brand} {selectedCar.model}</h4>
                
                <div className="discounts-modal-characteristics">
                  <div className="discounts-modal-char">
                    <span className="discounts-modal-char-label">Тип:</span>
                    <span className="discounts-modal-char-value">
                      {selectedCar.type === 'sedan' ? 'Седан' : 
                       selectedCar.type === 'crossover' ? 'Кроссовер' : 
                       selectedCar.type === 'electric' ? 'Электромобиль' : selectedCar.type}
                    </span>
                  </div>
                  <div className="discounts-modal-char">
                    <span className="discounts-modal-char-label">Скидка:</span>
                    <span className="discounts-modal-char-value">{selectedCar.discount}%</span>
                  </div>
                  <div className="discounts-modal-char">
                    <span className="discounts-modal-char-label">Экономия:</span>
                    <span className="discounts-modal-char-value">{selectedCar.savings} сом</span>
                  </div>
                </div>

                <div className="discounts-modal-prices">
                  <div className="discounts-modal-old-price">
                    Было: <span>{selectedCar.originalPrice} сом</span>
                  </div>
                  <div className="discounts-modal-new-price">
                    Стало: <span>{selectedCar.discountedPrice} сом</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="discounts-modal-contact">
              <p>Свяжитесь с нами для оформления:</p>
              <div className="discounts-modal-buttons">
                <button className="discounts-modal-whatsapp" onClick={openWhatsApp}>
                  <span className="discounts-modal-icon">📱</span>
                  WhatsApp
                </button>
                <button className="discounts-modal-telegram" onClick={openTelegram}>
                  <span className="discounts-modal-icon">✈️</span>
                  Telegram
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
