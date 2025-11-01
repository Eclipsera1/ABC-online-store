import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaClock, FaPhone, FaCheck, FaTimes, FaStar } from 'react-icons/fa';
import Breadcrumbs from '../components/Breadcrumbs/Breadcrumbs';
import './PromotionsPage.css';

// Import car images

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

export default function PromotionsPage() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [timeLeft, setTimeLeft] = useState({
    hours: 2,
    minutes: 15,
    seconds: 47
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

  const categories = [
    { id: 'all', name: 'Все акции', icon: '🎯' },
    { id: 'discounts', name: 'Скидки', icon: '🔥' },
    { id: 'credit', name: 'Кредит и рассрочка', icon: '💳' },
    { id: 'gifts', name: 'Подарки при покупке', icon: '🎁' },
    { id: 'exclusive', name: 'Эксклюзивные предложения', icon: '⚡' }
  ];

  const promotions = [
    {
      id: 1,
      category: 'discounts',
      title: 'Скидка 200 000 сом на Kia Sportage',
      description: 'Только до конца месяца! Успейте купить популярный кроссовер с максимальной выгодой.',
      image: KiaRio,
      hasTimer: true,
      timeLeft: '5 дней',
      badge: 'ХИТ',
      car: { name: 'Kia Sportage 2024', price: '1 800 000', firstPayment: '360 000', term: 24 }
    },
    {
      id: 2,
      category: 'credit',
      title: 'Автокредит 0% на первый год',
      description: 'Беспроцентный кредит на любой автомобиль в салоне. Первый взнос от 20%.',
      image: TayotaCamry,
      hasTimer: false,
      badge: 'НОВОЕ',
      car: { name: 'Toyota Camry 2024', price: '2 200 000', firstPayment: '440 000', term: 36 }
    },
    {
      id: 3,
      category: 'gifts',
      title: 'КАСКО в подарок при покупке',
      description: 'Бесплатная страховка КАСКО на год при покупке автомобиля стоимостью от 1 млн сом.',
      image: BMWX5,
      hasTimer: true,
      timeLeft: '10 дней',
      badge: 'ВЫГОДНО',
      car: { name: 'BMW X3 2023', price: '4 300 000', firstPayment: '860 000', term: 48 }
    },
    {
      id: 4,
      category: 'exclusive',
      title: 'VIP программа для постоянных клиентов',
      description: 'Эксклюзивные условия, персональный менеджер и дополнительные скидки.',
      image: MercedesB,
      hasTimer: false,
      badge: 'VIP',
      car: { name: 'Mercedes C-Class 2023', price: '2 900 000', firstPayment: '580 000', term: 36 }
    }
  ];

  const specialCars = [
    {
      id: 1,
      brand: 'Toyota',
      model: 'Camry 2023',
      oldPrice: '2 500 000',
      newPrice: '2 200 000',
      discount: '300 000',
      image: TayotaCamry,
      firstPayment: '440 000',
      term: 36
    },
    {
      id: 2,
      brand: 'BMW',
      model: 'X3 2022',
      oldPrice: '4 800 000',
      newPrice: '4 300 000',
      discount: '500 000',
      image: BMWX5,
      firstPayment: '860 000',
      term: 48
    },
    {
      id: 3,
      brand: 'Mercedes',
      model: 'C-Class 2023',
      oldPrice: '3 200 000',
      newPrice: '2 900 000',
      discount: '300 000',
      image: MercedesB,
      firstPayment: '580 000',
      term: 36
    }
  ];

  const bonuses = [
    { icon: '🎁', title: 'Бесплатная страховка КАСКО', description: 'На весь первый год эксплуатации' },
    { icon: '🛠️', title: 'Бесплатное ТО 1 год', description: 'Все регламентные работы за наш счет' },
    { icon: '⛽', title: 'Топливная карта в подарок', description: 'Бонус 50 000 сом на топливо' },
    { icon: '🚗', title: 'Бесплатная доставка авто', description: 'Доставим автомобиль к вашему дому' }
  ];

  const reviews = [
    {
      id: 1,
      name: 'Азамат Токтосунов',
      text: 'Успел купить BMW X3 по акции и получил бесплатную страховку. Сэкономил почти 500 000 сом!',
      rating: 5,
      date: '15 ноября 2024'
    },
    {
      id: 2,
      name: 'Айгуль Маматова',
      text: 'Воспользовалась акцией "0% кредит". Очень выгодные условия, рекомендую всем!',
      rating: 5,
      date: '10 ноября 2024'
    },
    {
      id: 3,
      name: 'Бекзат Осмонов',
      text: 'Получил топливную карту в подарок при покупке Camry. Отличный сервис и честные акции.',
      rating: 5,
      date: '8 ноября 2024'
    }
  ];

  const faqItems = [
    {
      question: 'Как участвовать в акции?',
      answer: 'Просто выберите понравившуюся акцию, заполните форму заявки или позвоните нам. Наш менеджер свяжется с вами для уточнения деталей.'
    },
    {
      question: 'Сколько длится акция?',
      answer: 'Срок действия каждой акции указан в описании. Обычно акции длятся от 1 недели до 1 месяца.'
    },
    {
      question: 'Можно ли совместить несколько акций?',
      answer: 'Некоторые акции можно совмещать, но не все. Уточните у менеджера возможность комбинирования предложений.'
    },
    {
      question: 'Действуют ли акции для юр. лиц?',
      answer: 'Да, большинство наших акций действуют как для физических, так и для юридических лиц. Условия могут отличаться.'
    }
  ];

  const [openFaq, setOpenFaq] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    promotion: ''
  });

  // Modal states
  const [showPromotionModal, setShowPromotionModal] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedPromotion, setSelectedPromotion] = useState(null);
  const [selectedCar, setSelectedCar] = useState(null);
  const [isButtonLoading, setIsButtonLoading] = useState(false);
  const [showSparkles, setShowSparkles] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  // Form states
  const [promotionForm, setPromotionForm] = useState({
    name: '',
    phone: '',
    email: '',
    newsletter: false
  });
  const [bookingForm, setBookingForm] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: ''
  });
  const [formErrors, setFormErrors] = useState({});

  const filteredPromotions = selectedCategory === 'all' 
    ? promotions 
    : promotions.filter(promo => promo.category === selectedCategory);

  // Validation functions
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^[+]?[0-9]{10,15}$/;
    return phoneRegex.test(phone.replace(/[\s\-()]/g, ''));
  };

  // Handle promotion participation button click
  const handlePromotionClick = (promotion) => {
    setIsButtonLoading(true);
    
    setTimeout(() => {
      setSelectedPromotion(promotion);
      setShowPromotionModal(true);
      setIsButtonLoading(false);
      setPromotionForm({ name: '', phone: '', email: '', newsletter: false });
      setFormErrors({});
      setShowSuccess(false);
    }, 1500);
  };

  // Handle booking button click
  const handleBookingClick = (car) => {
    setSelectedCar(car);
    setShowBookingModal(true);
    setBookingForm({ name: '', phone: '', email: '', date: '', time: '' });
    setFormErrors({});
  };

  // Handle promotion form submit
  const handlePromotionFormSubmit = (e) => {
    e.preventDefault();
    const errors = {};

    if (!promotionForm.name.trim()) {
      errors.name = 'Имя обязательно для заполнения';
    }
    if (!promotionForm.phone.trim()) {
      errors.phone = 'Телефон обязателен для заполнения';
    } else if (!validatePhone(promotionForm.phone)) {
      errors.phone = 'Некорректный номер телефона';
    }
    if (!promotionForm.email.trim()) {
      errors.email = 'Email обязателен для заполнения';
    } else if (!validateEmail(promotionForm.email)) {
      errors.email = 'Некорректный email адрес';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setShowSparkles(true);
    setShowSuccess(true);
    
    setTimeout(() => {
      setShowPromotionModal(false);
      setShowSparkles(false);
      setShowSuccess(false);
    }, 3000);
  };

  // Handle booking form submit
  const handleBookingFormSubmit = (e) => {
    e.preventDefault();
    const errors = {};

    if (!bookingForm.name.trim()) {
      errors.name = 'Имя обязательно для заполнения';
    }
    if (!bookingForm.phone.trim()) {
      errors.phone = 'Телефон обязателен для заполнения';
    } else if (!validatePhone(bookingForm.phone)) {
      errors.phone = 'Некорректный номер телефона';
    }
    if (!bookingForm.email.trim()) {
      errors.email = 'Email обязателен для заполнения';
    } else if (!validateEmail(bookingForm.email)) {
      errors.email = 'Некорректный email адрес';
    }
    if (!bookingForm.date) {
      errors.date = 'Выберите дату бронирования';
    }
    if (!bookingForm.time) {
      errors.time = 'Выберите время бронирования';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setShowSuccess(true);
    
    setTimeout(() => {
      setShowBookingModal(false);
      setShowSuccess(false);
    }, 3000);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('Пожалуйста, заполните все обязательные поля');
      return;
    }
    alert('Спасибо за заявку! Наш менеджер свяжется с вами в ближайшее время.');
    setFormData({ name: '', phone: '', promotion: '' });
  };

  return (
    <div className="promotions-page">
      {/* Breadcrumbs */}
      <Breadcrumbs />

      {/* Hero Section */}
      <div className="promotions-hero">
        <div className="promotions-hero-content">
          <h1 className="promotions-hero-title">Акции и спецпредложения от ABC AUTO</h1>
          <p className="promotions-hero-subtitle">
            Сэкономьте на покупке автомобиля уже сегодня — уникальные условия только у нас
          </p>
          <div className="promotions-hero-banner">
            <div className="promotions-banner-item">
              <span className="promotions-discount-badge">-10%</span>
              <span className="promotions-banner-text">Скидки до 10%</span>
            </div>
            <div className="promotions-banner-item">
              <span className="promotions-discount-badge">0%</span>
              <span className="promotions-banner-text">Первый взнос</span>
            </div>
            <div className="promotions-banner-item">
              <span className="promotions-discount-badge">🎁</span>
              <span className="promotions-banner-text">Бонусы при покупке</span>
            </div>
          </div>
          <button className="promotions-hero-btn">Участвовать в акции</button>
        </div>
      </div>

      <div className="promotions-container">
        {/* Categories Filter */}
        <div className="promotions-categories">
          <h2 className="promotions-section-title">Категории акций</h2>
          <div className="promotions-category-filters">
            {categories.map(category => (
              <button
                key={category.id}
                className={`promotions-category-btn ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                <span className="promotions-category-icon">{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Current Promotions */}
        <div className="promotions-current">
          <h2 className="promotions-section-title">Текущие акции</h2>
          <div className="promotions-grid">
            {filteredPromotions.map(promotion => (
              <div key={promotion.id} className="promotions-card">
                <div className="promotions-card-image">
                  <img src={promotion.image} alt={promotion.title} />
                  <div className="promotions-card-badge">{promotion.badge}</div>
                </div>
                <div className="promotions-card-content">
                  <h3 className="promotions-card-title">{promotion.title}</h3>
                  <p className="promotions-card-description">{promotion.description}</p>
                  {promotion.hasTimer && (
                    <div className="promotions-card-timer">
                      <FaClock className="promotions-timer-icon" />
                      <span>Осталось: {promotion.timeLeft}</span>
                    </div>
                  )}
                  <button 
                    className={`promotions-card-btn ${isButtonLoading ? 'loading' : ''}`}
                    onClick={() => handlePromotionClick(promotion)}
                    disabled={isButtonLoading}
                  >
                    {isButtonLoading ? 'Загрузка...' : 'Принять участие'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Special Cars */}
        <div className="promotions-special-cars">
          <h2 className="promotions-section-title">Автомобили по акции</h2>
          <div className="promotions-cars-grid">
            {specialCars.map(car => (
              <div key={car.id} className="promotions-car-card">
                <div className="promotions-car-image">
                  <img src={car.image} alt={`${car.brand} ${car.model}`} />
                  <div className="promotions-car-badge">🎉 По акции</div>
                </div>
                <div className="promotions-car-info">
                  <h3 className="promotions-car-title">{car.brand} {car.model}</h3>
                  <div className="promotions-car-prices">
                    <span className="promotions-old-price">
                      <FaTimes className="promotions-cross-icon" />
                      {car.oldPrice} сом
                    </span>
                    <span className="promotions-new-price">
                      <FaCheck className="promotions-check-icon" />
                      {car.newPrice} сом
                    </span>
                  </div>
                  <div className="promotions-car-discount">
                    Экономия: {car.discount} сом
                  </div>
                  <button 
                    className="promotions-car-btn"
                    onClick={() => handleBookingClick(car)}
                  >
                    Забронировать сейчас
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Countdown Timer Section */}
        <div className="promotions-countdown">
          <div className="promotions-countdown-content">
            <h2 className="promotions-countdown-title">Успей забрать выгоду</h2>
            <p className="promotions-countdown-subtitle">До конца акции осталось:</p>
            <div className="promotions-timer">
              <div className="promotions-timer-item">
                <span className="promotions-timer-number">{String(timeLeft.hours).padStart(2, '0')}</span>
                <span className="promotions-timer-label">часов</span>
              </div>
              <div className="promotions-timer-separator">:</div>
              <div className="promotions-timer-item">
                <span className="promotions-timer-number">{String(timeLeft.minutes).padStart(2, '0')}</span>
                <span className="promotions-timer-label">минут</span>
              </div>
              <div className="promotions-timer-separator">:</div>
              <div className="promotions-timer-item">
                <span className="promotions-timer-number">{String(timeLeft.seconds).padStart(2, '0')}</span>
                <span className="promotions-timer-label">секунд</span>
              </div>
            </div>
            <button 
              className="promotions-countdown-btn"
              onClick={() => handleBookingClick(specialCars[0])}
            >
              Забронировать авто сейчас
            </button>
          </div>
        </div>

        {/* Additional Bonuses */}
        <div className="promotions-bonuses">
          <h2 className="promotions-section-title">Дополнительные бонусы</h2>
          <div className="promotions-bonuses-grid">
            {bonuses.map((bonus, index) => (
              <div key={index} className="promotions-bonus-card">
                <div className="promotions-bonus-icon">{bonus.icon}</div>
                <h3 className="promotions-bonus-title">{bonus.title}</h3>
                <p className="promotions-bonus-description">{bonus.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Reviews */}
        <div className="promotions-reviews">
          <h2 className="promotions-section-title">Отзывы клиентов</h2>
          <p className="promotions-reviews-subtitle">Реальные истории наших клиентов</p>
          <div className="promotions-reviews-grid">
            {reviews.map(review => (
              <div key={review.id} className="promotions-review-card">
                <div className="promotions-review-header">
                  <h4 className="promotions-review-name">{review.name}</h4>
                  <div className="promotions-review-rating">
                    {[...Array(review.rating)].map((_, i) => (
                      <span key={i} className="promotions-star">⭐</span>
                    ))}
                  </div>
                </div>
                <p className="promotions-review-text">"{review.text}"</p>
                <span className="promotions-review-date">{review.date}</span>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="promotions-faq">
          <h2 className="promotions-section-title">Частые вопросы</h2>
          <div className="promotions-faq-list">
            {faqItems.map((item, index) => (
              <div key={index} className="promotions-faq-item">
                <button
                  className="promotions-faq-question"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  {item.question}
                  <span className={`promotions-faq-arrow ${openFaq === index ? 'open' : ''}`}>▼</span>
                </button>
                {openFaq === index && (
                  <div className="promotions-faq-answer">{item.answer}</div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Participation Form */}
        <div className="promotions-form-section">
          <h2 className="promotions-section-title">Участвовать в акции</h2>
          <p className="promotions-form-subtitle">Получите консультацию и участвуйте в выгодных предложениях</p>
          <form className="promotions-form" onSubmit={handleFormSubmit}>
            <div className="promotions-form-group">
              <input
                type="text"
                placeholder="Ваше имя *"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="promotions-form-input"
                required
              />
            </div>
            <div className="promotions-form-group">
              <input
                type="tel"
                placeholder="Телефон *"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="promotions-form-input"
                required
              />
            </div>
            <div className="promotions-form-group">
              <select
                value={formData.promotion}
                onChange={(e) => setFormData({...formData, promotion: e.target.value})}
                className="promotions-form-select"
              >
                <option value="">Выберите акцию</option>
                {promotions.map(promo => (
                  <option key={promo.id} value={promo.title}>{promo.title}</option>
                ))}
              </select>
            </div>
            <button type="submit" className="promotions-form-btn">
              <FaPhone className="promotions-form-icon" />
              Принять участие
            </button>
          </form>
        </div>
      </div>

      {/* Promotion Modal */}
      {showPromotionModal && (
        <div className="promotions-modal-overlay">
          <div className={`promotions-modal ${showSparkles ? 'sparkles' : ''}`}>
            <button 
              className="promotions-modal-close"
              onClick={() => setShowPromotionModal(false)}
            >
              <FaTimes />
            </button>
            
            {showSuccess ? (
              <div className="promotions-success-content">
                <div className="promotions-success-icon">
                  <FaCheck />
                </div>
                <h2>Вы успешно зарегистрированы!</h2>
                <p>Наш менеджер свяжется с вами в ближайшее время</p>
              </div>
            ) : (
              <>
                <div className="promotions-modal-header">
                  <h2>Акция активирована!</h2>
                  <div className="promotions-modal-car">
                    <img src={selectedPromotion?.image} alt={selectedPromotion?.car?.name} />
                    <div className="promotions-modal-car-info">
                      <h3>{selectedPromotion?.car?.name}</h3>
                      <p>Цена: {selectedPromotion?.car?.price} сом</p>
                      <p>Первый взнос: {selectedPromotion?.car?.firstPayment} сом</p>
                      <p>Срок: {selectedPromotion?.car?.term} месяцев</p>
                    </div>
                  </div>
                </div>

                <div className="promotions-modal-conditions">
                  <h4>Условия участия:</h4>
                  <p>{selectedPromotion?.description}</p>
                </div>

                <form onSubmit={handlePromotionFormSubmit} className="promotions-modal-form">
                  <div className="promotions-form-row">
                    <div className="promotions-form-group">
                      <input
                        type="text"
                        placeholder="Ваше имя *"
                        value={promotionForm.name}
                        onChange={(e) => setPromotionForm({...promotionForm, name: e.target.value})}
                        className={formErrors.name ? 'error' : ''}
                      />
                      {formErrors.name && <span className="error-message">{formErrors.name}</span>}
                    </div>
                    <div className="promotions-form-group">
                      <input
                        type="tel"
                        placeholder="Телефон *"
                        value={promotionForm.phone}
                        onChange={(e) => setPromotionForm({...promotionForm, phone: e.target.value})}
                        className={formErrors.phone ? 'error' : ''}
                      />
                      {formErrors.phone && <span className="error-message">{formErrors.phone}</span>}
                    </div>
                  </div>
                  <div className="promotions-form-group">
                    <input
                      type="email"
                      placeholder="Email *"
                      value={promotionForm.email}
                      onChange={(e) => setPromotionForm({...promotionForm, email: e.target.value})}
                      className={formErrors.email ? 'error' : ''}
                    />
                    {formErrors.email && <span className="error-message">{formErrors.email}</span>}
                  </div>
                  <div className="promotions-form-checkbox">
                    <label>
                      <input
                        type="checkbox"
                        checked={promotionForm.newsletter}
                        onChange={(e) => setPromotionForm({...promotionForm, newsletter: e.target.checked})}
                      />
                      Хочу получать новости о новых акциях
                    </label>
                  </div>
                  <div className="promotions-modal-buttons">
                    <button type="button" onClick={() => setShowPromotionModal(false)}>
                      Закрыть
                    </button>
                    <button type="submit" className="primary">
                      Подтвердить
                    </button>
                  </div>
                </form>
              </>
            )}
            
            {showSparkles && (
              <div className="sparkles-animation">

              </div>
            )}
          </div>
        </div>
      )}

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="promotions-modal-overlay">
          <div className="promotions-modal booking-modal">
            <button 
              className="promotions-modal-close"
              onClick={() => setShowBookingModal(false)}
            >
              <FaTimes />
            </button>
            
            {showSuccess ? (
              <div className="promotions-success-content">
                <div className="promotions-success-icon">
                  <FaCheck />
                </div>
                <h2>Вы успешно забронировали автомобиль!</h2>
                <p>Подтверждение отправлено на ваш email</p>
              </div>
            ) : (
              <>
                <div className="promotions-modal-header">
                  <h2>Бронирование автомобиля</h2>
                  <div className="promotions-modal-car">
                    <img src={selectedCar?.image} alt={`${selectedCar?.brand} ${selectedCar?.model}`} />
                    <div className="promotions-modal-car-info">
                      <h3>{selectedCar?.brand} {selectedCar?.model}</h3>
                      <p>Цена: {selectedCar?.newPrice || selectedCar?.price} сом</p>
                      <p>Первый взнос: {selectedCar?.firstPayment} сом</p>
                      <p>Срок: {selectedCar?.term} месяцев</p>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleBookingFormSubmit} className="promotions-modal-form">
                  <div className="promotions-form-row">
                    <div className="promotions-form-group">
                      <input
                        type="text"
                        placeholder="Ваше имя *"
                        value={bookingForm.name}
                        onChange={(e) => setBookingForm({...bookingForm, name: e.target.value})}
                        className={formErrors.name ? 'error' : ''}
                      />
                      {formErrors.name && <span className="error-message">{formErrors.name}</span>}
                    </div>
                    <div className="promotions-form-group">
                      <input
                        type="tel"
                        placeholder="Телефон *"
                        value={bookingForm.phone}
                        onChange={(e) => setBookingForm({...bookingForm, phone: e.target.value})}
                        className={formErrors.phone ? 'error' : ''}
                      />
                      {formErrors.phone && <span className="error-message">{formErrors.phone}</span>}
                    </div>
                  </div>
                  <div className="promotions-form-group">
                    <input
                      type="email"
                      placeholder="Email *"
                      value={bookingForm.email}
                      onChange={(e) => setBookingForm({...bookingForm, email: e.target.value})}
                      className={formErrors.email ? 'error' : ''}
                    />
                    {formErrors.email && <span className="error-message">{formErrors.email}</span>}
                  </div>
                  <div className="promotions-form-row">
                    <div className="promotions-form-group">
                      <input
                        type="date"
                        placeholder="Дата бронирования *"
                        value={bookingForm.date}
                        onChange={(e) => setBookingForm({...bookingForm, date: e.target.value})}
                        className={formErrors.date ? 'error' : ''}
                        min={new Date().toISOString().split('T')[0]}
                      />
                      {formErrors.date && <span className="error-message">{formErrors.date}</span>}
                    </div>
                    <div className="promotions-form-group">
                      <select
                        value={bookingForm.time}
                        onChange={(e) => setBookingForm({...bookingForm, time: e.target.value})}
                        className={formErrors.time ? 'error' : ''}
                      >
                        <option value="">Выберите время *</option>
                        <option value="09:00">09:00</option>
                        <option value="10:00">10:00</option>
                        <option value="11:00">11:00</option>
                        <option value="12:00">12:00</option>
                        <option value="13:00">13:00</option>
                        <option value="14:00">14:00</option>
                        <option value="15:00">15:00</option>
                        <option value="16:00">16:00</option>
                        <option value="17:00">17:00</option>
                        <option value="18:00">18:00</option>
                      </select>
                      {formErrors.time && <span className="error-message">{formErrors.time}</span>}
                    </div>
                  </div>
                  <div className="promotions-modal-buttons">
                    <button type="button" onClick={() => setShowBookingModal(false)}>
                      Закрыть
                    </button>
                    <button type="submit" className="primary">
                      Подтвердить бронь
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
