import React, { useState, useEffect } from 'react';
import { FaSearch, FaStar, FaChevronDown, FaChevronUp, FaCalculator } from 'react-icons/fa';
import Breadcrumbs from '../components/Breadcrumbs/Breadcrumbs';
import './TaxiCreditPage.css';
import TaxiImg from '../components/Home/images/bacgroudImage4.png';

const TaxiCreditPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    brand: '',
    priceRange: '',
    bodyType: ''
  });
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    model: '',
    downPayment: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [selectedCar, setSelectedCar] = useState(null);
  const [calculator, setCalculator] = useState({
    carPrice: 1500000,
    creditTerm: 36,
    monthlyPayment: 0
  });

  // Calculate monthly payment
  useEffect(() => {
    const interestRate = 0.15; // 15% annual rate
    const monthlyRate = interestRate / 12;
    const payment = (calculator.carPrice * monthlyRate * Math.pow(1 + monthlyRate, calculator.creditTerm)) / 
                   (Math.pow(1 + monthlyRate, calculator.creditTerm) - 1);
    setCalculator(prev => ({ ...prev, monthlyPayment: Math.round(payment) }));
  }, [calculator.carPrice, calculator.creditTerm]);

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  // Form validation
  const validateForm = () => {
    const errors = {};
    
    if (!formData.name.trim()) {
      errors.name = 'Введите ваше имя';
    } else if (formData.name.trim().length < 2) {
      errors.name = 'Имя должно содержать минимум 2 символа';
    }
    
    if (!formData.phone.trim()) {
      errors.phone = 'Введите номер телефона';
    } else if (!/^[+]?[0-9\s\-()]{10,}$/.test(formData.phone.replace(/\s/g, ''))) {
      errors.phone = 'Введите корректный номер телефона';
    }
    
    if (!formData.model) {
      errors.model = 'Выберите модель автомобиля';
    }
    
    if (!formData.downPayment) {
      errors.downPayment = 'Выберите размер первоначального взноса';
    }
    
    return errors;
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    
    setFormErrors({});
    setIsSubmitting(true);
    
    // Find selected car details
    const car = taxiCars.find(c => c.name === formData.model);
    setSelectedCar(car);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccessModal(true);
      // Add modal-open class to body for header fade effect
      document.body.classList.add('modal-open');
    }, 1500);
  };

  const closeSuccessModal = () => {
    setShowSuccessModal(false);
    document.body.classList.remove('modal-open');
    setFormData({ name: '', phone: '', model: '', downPayment: '' });
  };

  const handleCarSelect = (car) => {
    setFormData(prev => ({ ...prev, model: car.name }));
    // Scroll to form
    const formSection = document.querySelector('.taxi-form-section');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const generateWhatsAppMessage = () => {
    if (!selectedCar) return '';
    return `Здравствуйте! Хочу оформить кредит на автомобиль для работы в такси:\n\n🚗 Модель: ${selectedCar.name}\n💰 Цена: ${selectedCar.price.toLocaleString()} сом\n💳 Ежемесячный платеж: ${selectedCar.monthlyPayment.toLocaleString()} сом\n💵 Первоначальный взнос: ${formData.downPayment}%\n\n👤 Имя: ${formData.name}\n📞 Телефон: ${formData.phone}\n\nПрошу связаться со мной для оформления кредита.`;
  };

  const generateTelegramMessage = () => {
    if (!selectedCar) return '';
    return `Здравствуйте! Хочу оформить кредит на автомобиль для работы в такси:\n\n🚗 Модель: ${selectedCar.name}\n💰 Цена: ${selectedCar.price.toLocaleString()} сом\n💳 Ежемесячный платеж: ${selectedCar.monthlyPayment.toLocaleString()} сом\n💵 Первоначальный взнос: ${formData.downPayment}%\n\n👤 Имя: ${formData.name}\n📞 Телефон: ${formData.phone}\n\nПрошу связаться со мной для оформления кредита.`;
  };

  const taxiCars = [
    {
      id: 1,
      name: 'Kia Rio 2023',
      image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=400&h=250&fit=crop&crop=center',
      price: 1200000,
      monthlyPayment: 12500,
      brand: 'Kia',
      bodyType: 'sedan',
      features: ['Экономичный расход', 'Надежный двигатель', 'Комфортный салон']
    },
    {
      id: 2,
      name: 'Hyundai Solaris 2023',
      image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=250&fit=crop&crop=center',
      price: 1350000,
      monthlyPayment: 14000,
      brand: 'Hyundai',
      bodyType: 'sedan',
      features: ['Просторный багажник', 'Низкий расход топлива', 'Гарантия 5 лет']
    },
    {
      id: 3,
      name: 'Volkswagen Polo 2023',
      image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&h=250&fit=crop&crop=center',
      price: 1450000,
      monthlyPayment: 15000,
      brand: 'Volkswagen',
      bodyType: 'sedan',
      features: ['Европейское качество', 'Безопасность', 'Комфорт для пассажиров']
    },
    {
      id: 4,
      name: 'Lada Vesta 2023',
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=250&fit=crop&crop=center',
      price: 950000,
      monthlyPayment: 9800,
      brand: 'Lada',
      bodyType: 'sedan',
      features: ['Доступная цена', 'Простое обслуживание', 'Запчасти в наличии']
    },
    {
      id: 5,
      name: 'Renault Logan 2023',
      image: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?w=400&h=250&fit=crop&crop=center',
      price: 1100000,
      monthlyPayment: 11400,
      brand: 'Renault',
      bodyType: 'sedan',
      features: ['Большой багажник', 'Экономичность', 'Надежность']
    },
    {
      id: 6,
      name: 'Skoda Rapid 2023',
      image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400&h=250&fit=crop&crop=center',
      price: 1400000,
      monthlyPayment: 14500,
      brand: 'Skoda',
      bodyType: 'sedan',
      features: ['Чешское качество', 'Просторный салон', 'Современные технологии']
    }
  ];

  const benefits = [
    {
      icon: '🚖',
      title: 'Начни работать сразу',
      description: 'Можно начать работать сразу после получения авто'
    },
    {
      icon: '💸',
      title: 'Платежи покрываются заработком',
      description: 'Кредитные платежи покрываются заработком от работы в такси'
    },
    {
      icon: '⚡',
      title: 'Упрощенные условия',
      description: 'Упрощенные условия оформления специально для водителей'
    },
    {
      icon: '🛠️',
      title: 'Готов к работе',
      description: 'Авто полностью подготовлено для работы в такси'
    }
  ];

  const specialConditions = [
    {
      title: 'Низкий первоначальный взнос',
      description: 'От 0% до 20% от стоимости автомобиля'
    },
    {
      title: 'Ускоренное оформление',
      description: 'Получите решение по кредиту за 1 день'
    },
    {
      title: 'Гарантия на авто',
      description: 'Полная заводская гарантия на все автомобили'
    },
    {
      title: 'Онлайн оформление',
      description: 'Возможность подать заявку через интернет'
    }
  ];

  const howItWorks = [
    {
      step: '1️⃣',
      title: 'Выбираете авто',
      description: 'Подбираете подходящий автомобиль из нашего каталога'
    },
    {
      step: '2️⃣',
      title: 'Оформляете кредит онлайн',
      description: 'Заполняете заявку и получаете одобрение за 1 день'
    },
    {
      step: '3️⃣',
      title: 'Получаете машину',
      description: 'Забираете готовый к работе автомобиль'
    },
    {
      step: '4️⃣',
      title: 'Начинаете зарабатывать',
      description: 'Сразу выходите на линию и начинаете получать доход'
    }
  ];

  const reviews = [
    {
      id: 1,
      name: 'Алексей Д.',
      text: 'Купил Kia Rio в кредит для работы в такси — платёж всего 12 000 сом, за неделю работы я уже его перекрываю.',
      rating: 5,
      car: 'Kia Rio',
      monthlyPayment: 12000
    },
    {
      id: 2,
      name: 'Марат К.',
      text: 'Hyundai Solaris отличный выбор для такси. Экономичный, надежный. Кредит оформили за день!',
      rating: 5,
      car: 'Hyundai Solaris',
      monthlyPayment: 14000
    },
    {
      id: 3,
      name: 'Бекзат А.',
      text: 'Работаю на Volkswagen Polo уже полгода. Пассажиры довольны, машина не ломается, платеж стабильно покрываю.',
      rating: 5,
      car: 'Volkswagen Polo',
      monthlyPayment: 15000
    }
  ];

  const faqItems = [
    {
      question: 'Нужно ли быть официально подключённым к такси-сервису?',
      answer: 'Нет, официальное подключение к такси-сервису не является обязательным условием для получения кредита. Достаточно подтвердить намерение работать в сфере такси.'
    },
    {
      question: 'Можно ли оформить кредит без справки о доходах?',
      answer: 'Да, для водителей такси действуют упрощенные условия. Кредит можно оформить по двум документам без справки о доходах.'
    },
    {
      question: 'Дают ли гарантию на авто для такси?',
      answer: 'Да, все автомобили поставляются с полной заводской гарантией. Гарантийные условия не зависят от целей использования автомобиля.'
    },
    {
      question: 'Как быстро можно получить машину?',
      answer: 'При положительном решении по кредиту автомобиль можно получить в течение 1-3 рабочих дней после подписания договора.'
    }
  ];

  const filteredCars = taxiCars.filter(car => {
    const matchesSearch = car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         car.brand.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesBrand = !filters.brand || car.brand === filters.brand;
    const matchesPrice = !filters.priceRange ||
      (filters.priceRange === 'low' && car.price < 1200000) ||
      (filters.priceRange === 'medium' && car.price >= 1200000 && car.price < 1400000) ||
      (filters.priceRange === 'high' && car.price >= 1400000);
    const matchesBodyType = !filters.bodyType || car.bodyType === filters.bodyType;

    return matchesSearch && matchesBrand && matchesPrice && matchesBodyType;
  });

  return (
    <div className="taxi-credit-page">
      <Breadcrumbs />
      
      {/* Hero Section */}
      <div className="taxi-hero">
        <div className="taxi-hero-content">
          <h1 className="taxi-hero-title">Такси в кредит — начни зарабатывать на своём авто уже сегодня</h1>
          <p className="taxi-hero-subtitle">
            Специальные условия для водителей такси и курьерских сервисов
          </p>
          <div className="taxi-hero-banner" style={{backgroundImage: `url(${TaxiImg})`}}>
            <div className="taxi-banner-overlay">
              <div className="taxi-badge">TAXI</div>
              <div className="taxi-banner-text">
                <div className="taxi-offer-item">✅ 0% первый взнос</div>
                <div className="taxi-offer-item">✅ Выгодный кредит</div>
                <div className="taxi-offer-item">✅ Готов к работе</div>
              </div>
            </div>
          </div>
          <button 
            className="taxi-hero-btn"
            onClick={() => {
              const formSection = document.querySelector('.taxi-form-section');
              if (formSection) {
                formSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            Оформить кредит
          </button>
        </div>
      </div>

      <div className="taxi-container">
        {/* Benefits Section */}
        <div className="taxi-benefits">
          <h2 className="taxi-section-title">Почему такси в кредит выгодно?</h2>
          <div className="taxi-benefits-grid">
            {benefits.map((benefit, index) => (
              <div key={index} className="taxi-benefit-card">
                <div className="taxi-benefit-icon">{benefit.icon}</div>
                <h3 className="taxi-benefit-title">{benefit.title}</h3>
                <p className="taxi-benefit-description">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Filters and Search */}
        <div className="taxi-filters">
          <h2 className="taxi-section-title">Каталог авто для такси</h2>
          <div className="taxi-filters-grid">
            <div className="taxi-search-box">
              <FaSearch className="taxi-search-icon" />
              <input
                type="text"
                placeholder="Поиск по марке или модели..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="taxi-search-input"
              />
            </div>
            
            <select
              value={filters.brand}
              onChange={(e) => handleFilterChange('brand', e.target.value)}
              className="taxi-filter-select"
            >
              <option value="">Все марки</option>
              <option value="Kia">Kia</option>
              <option value="Hyundai">Hyundai</option>
              <option value="Volkswagen">Volkswagen</option>
              <option value="Lada">Lada</option>
              <option value="Renault">Renault</option>
              <option value="Skoda">Skoda</option>
            </select>

            <select
              value={filters.priceRange}
              onChange={(e) => handleFilterChange('priceRange', e.target.value)}
              className="taxi-filter-select"
            >
              <option value="">Цена</option>
              <option value="low">До 1.2 млн сом</option>
              <option value="medium">1.2-1.4 млн сом</option>
              <option value="high">От 1.4 млн сом</option>
            </select>
          </div>
        </div>

        {/* Cars Catalog */}
        <div className="taxi-cars">
          <div className="taxi-cars-grid">
            {filteredCars.map(car => (
              <div key={car.id} className="taxi-car-card">
                <div className="taxi-car-image">
                  <img src={car.image} alt={car.name} />
                  <div className="taxi-suitable-badge">Подходит для работы в такси</div>
                </div>
                <div className="taxi-car-info">
                  <h3 className="taxi-car-name">{car.name}</h3>
                  <div className="taxi-car-price">{car.price.toLocaleString()} сом</div>
                  <div className="taxi-monthly-payment">
                    💳 {car.monthlyPayment.toLocaleString()} сом/мес
                  </div>
                  <div className="taxi-car-features">
                    {car.features.map((feature, index) => (
                      <span key={index} className="taxi-feature-tag">{feature}</span>
                    ))}
                  </div>
                  <button 
                    className="taxi-select-btn"
                    onClick={() => handleCarSelect(car)}
                  >
                    Выбрать
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Special Conditions */}
        <div className="taxi-conditions">
          <h2 className="taxi-section-title">Специальные условия для водителей такси</h2>
          <div className="taxi-conditions-grid">
            {specialConditions.map((condition, index) => (
              <div key={index} className="taxi-condition-card">
                <h3 className="taxi-condition-title">{condition.title}</h3>
                <p className="taxi-condition-description">{condition.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Credit Calculator */}
        <div className="taxi-calculator">
          <h2 className="taxi-section-title">Калькулятор кредита</h2>
          <div className="taxi-calculator-content">
            <div className="taxi-calculator-controls">
              <div className="taxi-calculator-group">
                <label>Стоимость автомобиля: {calculator.carPrice.toLocaleString()} сом</label>
                <input
                  type="range"
                  min="800000"
                  max="2000000"
                  step="50000"
                  value={calculator.carPrice}
                  onChange={(e) => setCalculator(prev => ({ ...prev, carPrice: parseInt(e.target.value) }))}
                  className="taxi-slider"
                />
              </div>
              <div className="taxi-calculator-group">
                <label>Срок кредита: {calculator.creditTerm} месяцев</label>
                <input
                  type="range"
                  min="12"
                  max="60"
                  step="6"
                  value={calculator.creditTerm}
                  onChange={(e) => setCalculator(prev => ({ ...prev, creditTerm: parseInt(e.target.value) }))}
                  className="taxi-slider"
                />
              </div>
            </div>
            <div className="taxi-calculator-result">
              <div className="taxi-payment-display">
                <FaCalculator className="taxi-calc-icon" />
                <div>
                  <div className="taxi-payment-label">Ежемесячный платеж:</div>
                  <div className="taxi-payment-amount">{calculator.monthlyPayment.toLocaleString()} сом</div>
                </div>
              </div>
              <button 
                className="taxi-apply-btn"
                onClick={() => {
                  const formSection = document.querySelector('.taxi-form-section');
                  if (formSection) {
                    formSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                Оформить заявку
              </button>
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="taxi-how-works">
          <h2 className="taxi-section-title">Как это работает</h2>
          <div className="taxi-steps-grid">
            {howItWorks.map((step, index) => (
              <div key={index} className="taxi-step-card">
                <div className="taxi-step-number">{step.step}</div>
                <h3 className="taxi-step-title">{step.title}</h3>
                <p className="taxi-step-description">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews */}
        <div className="taxi-reviews">
          <h2 className="taxi-section-title">Отзывы водителей</h2>
          <p className="taxi-reviews-subtitle">Реальные истории наших клиентов</p>
          <div className="taxi-reviews-grid">
            {reviews.map(review => (
              <div key={review.id} className="taxi-review-card">
                <div className="taxi-review-header">
                  <h4>{review.name}</h4>
                  <div className="taxi-review-rating">
                    {[...Array(review.rating)].map((_, i) => (
                      <FaStar key={i} className="taxi-star" />
                    ))}
                  </div>
                </div>
                <p className="taxi-review-text">{review.text}</p>
                <div className="taxi-review-details">
                  <span className="taxi-review-car">{review.car}</span>
                  <span className="taxi-review-payment">{review.monthlyPayment.toLocaleString()} сом/мес</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="taxi-faq">
          <h2 className="taxi-section-title">Частые вопросы</h2>
          <div className="taxi-faq-list">
            {faqItems.map((item, index) => (
              <div key={index} className="taxi-faq-item">
                <button 
                  className="taxi-faq-question"
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                >
                  {item.question}
                  {expandedFaq === index ? <FaChevronUp /> : <FaChevronDown />}
                </button>
                {expandedFaq === index && (
                  <div className="taxi-faq-answer">{item.answer}</div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Application Form */}
        <div className="taxi-form-section">
          <h2 className="taxi-section-title">Оставить заявку</h2>
          <p className="taxi-form-subtitle">Заполните форму и получите одобрение кредита за 1 день</p>
          <form className="taxi-form" onSubmit={handleFormSubmit}>
            <div className="taxi-form-group">
              <input
                type="text"
                placeholder="Ваше имя"
                value={formData.name}
                onChange={(e) => {
                  setFormData({...formData, name: e.target.value});
                  if (formErrors.name) {
                    setFormErrors(prev => ({...prev, name: ''}));
                  }
                }}
                className={`taxi-form-input ${formErrors.name ? 'error' : ''}`}
              />
              {formErrors.name && <span className="taxi-error-message">{formErrors.name}</span>}
            </div>
            <div className="taxi-form-group">
              <input
                type="tel"
                placeholder="Номер телефона"
                value={formData.phone}
                onChange={(e) => {
                  setFormData({...formData, phone: e.target.value});
                  if (formErrors.phone) {
                    setFormErrors(prev => ({...prev, phone: ''}));
                  }
                }}
                className={`taxi-form-input ${formErrors.phone ? 'error' : ''}`}
              />
              {formErrors.phone && <span className="taxi-error-message">{formErrors.phone}</span>}
            </div>
            <div className="taxi-form-group">
              <select
                value={formData.model}
                onChange={(e) => {
                  setFormData({...formData, model: e.target.value});
                  if (formErrors.model) {
                    setFormErrors(prev => ({...prev, model: ''}));
                  }
                }}
                className={`taxi-form-select ${formErrors.model ? 'error' : ''}`}
              >
                <option value="">Выберите модель авто</option>
                {taxiCars.map(car => (
                  <option key={car.id} value={car.name}>{car.name}</option>
                ))}
              </select>
              {formErrors.model && <span className="taxi-error-message">{formErrors.model}</span>}
            </div>
            <div className="taxi-form-group">
              <select
                value={formData.downPayment}
                onChange={(e) => {
                  setFormData({...formData, downPayment: e.target.value});
                  if (formErrors.downPayment) {
                    setFormErrors(prev => ({...prev, downPayment: ''}));
                  }
                }}
                className={`taxi-form-select ${formErrors.downPayment ? 'error' : ''}`}
              >
                <option value="">Первоначальный взнос</option>
                <option value="0">0% (без взноса)</option>
                <option value="10">10% от стоимости</option>
                <option value="20">20% от стоимости</option>
                <option value="30">30% от стоимости</option>
              </select>
              {formErrors.downPayment && <span className="taxi-error-message">{formErrors.downPayment}</span>}
            </div>
            <button 
              type="submit" 
              className="taxi-form-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <div className="taxi-loading-spinner"></div>
                  Отправляем заявку...
                </>
              ) : (
                'Оформить кредит'
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="taxi-modal-overlay" onClick={closeSuccessModal}>
          <div className="taxi-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="taxi-modal-close" onClick={closeSuccessModal}>
              ×
            </button>
            
            <div className="taxi-success-content">
              <div className="taxi-success-icon">✅</div>
              <h3 className="taxi-success-title">Заявка успешно отправлена!</h3>
              <p className="taxi-success-message">
                Спасибо за обращение! Наш менеджер свяжется с вами в течение часа для обсуждения условий кредита.
              </p>
              
              {selectedCar && (
                <div className="taxi-selected-car">
                  <div className="taxi-car-summary">
                    <img src={selectedCar.image} alt={selectedCar.name} className="taxi-summary-image" />
                    <div className="taxi-summary-info">
                      <h4>{selectedCar.name}</h4>
                      <div className="taxi-summary-price">{selectedCar.price.toLocaleString()} сом</div>
                      <div className="taxi-summary-payment">{selectedCar.monthlyPayment.toLocaleString()} сом/мес</div>
                      <div className="taxi-summary-down">Взнос: {formData.downPayment}%</div>
                    </div>
                  </div>
                </div>
              )}
              
              <div className="taxi-contact-options">
                <p className="taxi-contact-title">Или свяжитесь с нами прямо сейчас:</p>
                <div className="taxi-contact-buttons">
                  <a 
                    href={`https://wa.me/996700123456?text=${encodeURIComponent(generateWhatsAppMessage())}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="taxi-whatsapp-btn"
                  >
                    📱 WhatsApp
                  </a>
                  <a 
                    href={`https://t.me/abcauto_kg?text=${encodeURIComponent(generateTelegramMessage())}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="taxi-telegram-btn"
                  >
                    ✈️ Telegram
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaxiCreditPage;
