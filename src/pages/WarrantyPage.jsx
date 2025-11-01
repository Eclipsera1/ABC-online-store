import React, { useState, useMemo } from 'react';
import { FaSearch, FaFilter, FaShieldAlt, FaCogs, FaCar, FaFileContract, FaWrench, FaMicrochip, FaUndo, FaStar, FaQuoteLeft, FaPhone, FaHeadset, FaEye, FaHandshake, FaCreditCard, FaChevronDown, FaChevronUp, FaMedal, FaTimes } from 'react-icons/fa';
import Breadcrumbs from '../components/Breadcrumbs/Breadcrumbs';
import './WarrantyPage.css';

export default function WarrantyPage() {
  // Sample warranty cars data
  const allWarrantyCars = useMemo(() => [
    {
      id: 1,
      brand: 'Kia',
      model: 'Sportage',
      year: 2023,
      price: 3200000,
      mileage: 15000,
      transmission: 'Автомат',
      fuel: 'Бензин',
      engine: '2.0L',
      warrantyType: 'Расширенная',
      warrantyPeriod: '5 лет',
      image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      brand: 'Toyota',
      model: 'Camry',
      year: 2022,
      price: 2800000,
      mileage: 25000,
      transmission: 'Автомат',
      fuel: 'Бензин',
      engine: '2.5L',
      warrantyType: 'Базовая',
      warrantyPeriod: '3 года',
      image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=300&fit=crop'
    },
    {
      id: 3,
      brand: 'Hyundai',
      model: 'Tucson',
      year: 2023,
      price: 2900000,
      mileage: 18000,
      transmission: 'Автомат',
      fuel: 'Бензин',
      engine: '2.0L',
      warrantyType: 'Спецпрограмма',
      warrantyPeriod: '4 года',
      image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop'
    },
    {
      id: 4,
      brand: 'Mazda',
      model: 'CX-5',
      year: 2022,
      price: 2700000,
      mileage: 22000,
      transmission: 'Автомат',
      fuel: 'Бензин',
      engine: '2.5L',
      warrantyType: 'Базовая',
      warrantyPeriod: '2 года',
      image: 'https://images.unsplash.com/photo-1581540222194-0def2dda95b8?w=400&h=300&fit=crop'
    },
    {
      id: 5,
      brand: 'Volkswagen',
      model: 'Tiguan',
      year: 2023,
      price: 3400000,
      mileage: 12000,
      transmission: 'Автомат',
      fuel: 'Бензин',
      engine: '2.0L TSI',
      warrantyType: 'Расширенная',
      warrantyPeriod: '5 лет',
      image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=300&fit=crop'
    },
    {
      id: 6,
      brand: 'Nissan',
      model: 'Qashqai',
      year: 2022,
      price: 2600000,
      mileage: 28000,
      transmission: 'Автомат',
      fuel: 'Бензин',
      engine: '2.0L',
      warrantyType: 'Базовая',
      warrantyPeriod: '3 года',
      image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop'
    }
  ], []);

  // State management
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedYears, setSelectedYears] = useState([]);
  const [priceRange, setPriceRange] = useState({ min: 2000000, max: 4000000 });
  const [selectedWarrantyTypes, setSelectedWarrantyTypes] = useState([]);
  const [calculatorData, setCalculatorData] = useState({
    brand: '',
    model: '',
    warrantyPeriod: '1',
    cost: 0
  });
  const [expandedFAQ, setExpandedFAQ] = useState(null);
  const [consultationForm, setConsultationForm] = useState({
    name: '',
    phone: '',
    email: '',
    brand: ''
  });
  const [selectedCar, setSelectedCar] = useState(null);
  const [showCarModal, setShowCarModal] = useState(false);
  const [showBrandDropdown, setShowBrandDropdown] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  // Filter cars based on search and filters
  const filteredCars = useMemo(() => {
    return allWarrantyCars.filter(car => {
      const matchesSearch = searchTerm === '' || 
        car.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        car.model.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(car.brand);
      const matchesYear = selectedYears.length === 0 || selectedYears.includes(car.year.toString());
      const matchesPrice = car.price >= priceRange.min && car.price <= priceRange.max;
      const matchesWarranty = selectedWarrantyTypes.length === 0 || selectedWarrantyTypes.includes(car.warrantyType);

      return matchesSearch && matchesBrand && matchesYear && matchesPrice && matchesWarranty;
    });
  }, [allWarrantyCars, searchTerm, selectedBrands, selectedYears, priceRange, selectedWarrantyTypes]);

  const handleFilterChange = (filterType, value) => {
    switch (filterType) {
      case 'brand':
        setSelectedBrands(prev => 
          prev.includes(value) 
            ? prev.filter(b => b !== value)
            : [...prev, value]
        );
        break;
      case 'year':
        setSelectedYears(prev => 
          prev.includes(value) 
            ? prev.filter(y => y !== value)
            : [...prev, value]
        );
        break;
      case 'warranty':
        setSelectedWarrantyTypes(prev => 
          prev.includes(value) 
            ? prev.filter(w => w !== value)
            : [...prev, value]
        );
        break;
      default:
        break;
    }
  };

  const calculateWarrantyCost = () => {
    const baseCost = 50000;
    const yearMultiplier = parseInt(calculatorData.warrantyPeriod) * 15000;
    const brandMultiplier = calculatorData.brand === 'Premium' ? 1.5 : 1;
    const totalCost = (baseCost + yearMultiplier) * brandMultiplier;
    
    setCalculatorData(prev => ({ ...prev, cost: totalCost }));
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^[+]?[1-9]\d{1,14}$/;
    return phoneRegex.test(phone.replace(/[\s\-()]/g, ''));
  };

  const handleConsultationSubmit = (e) => {
    e.preventDefault();
    const errors = {};
    
    if (!consultationForm.name.trim()) {
      errors.name = 'Имя обязательно для заполнения';
    }
    
    if (!consultationForm.phone.trim()) {
      errors.phone = 'Телефон обязателен для заполнения';
    } else if (!validatePhone(consultationForm.phone)) {
      errors.phone = 'Неверный формат номера телефона';
    }
    
    if (consultationForm.email && !validateEmail(consultationForm.email)) {
      errors.email = 'Неверный формат email';
    }
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    
    setFormErrors({});
    alert('Спасибо за заявку! Мы свяжемся с вами в ближайшее время.');
    setConsultationForm({ name: '', phone: '', email: '', brand: '' });
  };

  const openCarModal = (car) => {
    setSelectedCar(car);
    setShowCarModal(true);
  };

  const closeCarModal = () => {
    setShowCarModal(false);
    setSelectedCar(null);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const uniqueBrands = [...new Set(allWarrantyCars.map(car => car.brand))].sort();

  const warrantyBenefits = [
    {
      icon: <FaShieldAlt />,
      title: 'Защита от скрытых поломок',
      description: 'Полное покрытие неожиданных поломок и дефектов'
    },
    {
      icon: <FaCogs />,
      title: 'Бесплатный ремонт или замена деталей',
      description: 'Ремонт и замена запчастей за наш счет'
    },
    {
      icon: <FaCar />,
      title: 'Помощь на дороге',
      description: '24/7 техническая поддержка и эвакуация'
    },
    {
      icon: <FaFileContract />,
      title: 'Официальный договор',
      description: 'Юридически защищенные гарантийные обязательства'
    }
  ];

  const warrantyTypes = [
    {
      title: 'Гарантия на двигатель и трансмиссию',
      description: 'Полная защита основных агрегатов автомобиля',
      period: 'До 5 лет',
      icon: <FaWrench />
    },
    {
      title: 'Гарантия на электронику и системы безопасности',
      description: 'Покрытие всех электронных систем и датчиков',
      period: 'До 3 лет',
      icon: <FaMicrochip />
    },
    {
      title: 'Расширенная гарантия',
      description: 'Максимальная защита всех систем автомобиля',
      period: 'До 5 лет',
      icon: <FaShieldAlt />
    },
    {
      title: 'Гарантия возврата в течение 14 дней',
      description: 'Возможность вернуть автомобиль без объяснения причин',
      period: '14 дней',
      icon: <FaUndo />
    }
  ];

  const advantages = [
    {
      icon: <FaHandshake />,
      title: 'Работаем только с официальными дилерами',
      description: 'Гарантия подлинности и качества каждого автомобиля'
    },
    {
      icon: <FaHeadset />,
      title: 'Поддержка клиентов 24/7',
      description: 'Круглосуточная техническая поддержка и консультации'
    },
    {
      icon: <FaEye />,
      title: 'Прозрачные условия',
      description: 'Никаких скрытых платежей и неожиданных условий'
    },
    {
      icon: <FaCreditCard />,
      title: 'Возможность оформить рассрочку с гарантией',
      description: 'Удобные условия покупки с сохранением всех гарантий'
    }
  ];

  const reviews = [
    {
      name: 'Алексей Петров',
      text: 'Купил Kia Sportage с гарантией. Через месяц гарантия помогла бесплатно заменить коробку передач. Очень доволен сервисом!',
      rating: 5,
      date: '15 февраля 2024'
    },
    {
      name: 'Мария Иванова',
      text: 'Расширенная гарантия на 5 лет дала уверенность в покупке. Уже дважды пользовалась бесплатным ремонтом.',
      rating: 5,
      date: '28 января 2024'
    },
    {
      name: 'Дмитрий Сидоров',
      text: 'Отличная поддержка на дороге! Когда сломался в дороге, эвакуатор приехал за 30 минут.',
      rating: 5,
      date: '10 марта 2024'
    }
  ];

  const faqData = [
    {
      question: 'На что распространяется гарантия?',
      answer: 'Гарантия покрывает двигатель, трансмиссию, электронику, системы безопасности и другие ключевые компоненты автомобиля в зависимости от выбранного пакета.'
    },
    {
      question: 'Чем отличается базовая от расширенной гарантии?',
      answer: 'Базовая гарантия покрывает основные агрегаты на 2-3 года, расширенная включает все системы автомобиля на срок до 5 лет с дополнительными услугами.'
    },
    {
      question: 'Что делать при поломке?',
      answer: 'Обратитесь на горячую линию 24/7, опишите проблему. Мы организуем эвакуацию и ремонт в авторизованном сервисе за наш счет.'
    },
    {
      question: 'Можно ли продлить гарантию?',
      answer: 'Да, гарантию можно продлить до окончания текущего срока. Стоимость продления зависит от модели автомобиля и выбранного пакета услуг.'
    }
  ];

  return (
    <div className="warranty-page">
      <Breadcrumbs />
      
      {/* Hero Section */}
      <section className="warranty-hero">
        <div className="warranty-hero-content">
          <div className="warranty-hero-text">
            <h1>Автомобили с гарантией от ABC AUTO</h1>
            <p>Мы уверены в каждом автомобиле – гарантия качества и надежности</p>
            <div className="warranty-hero-buttons">
              <button 
                className="warranty-hero-btn"
                onClick={() => scrollToSection('warranty-cars')}
              >
                <FaCar /> Выбрать авто
              </button>
              <div className="warranty-brand-selector">
                <button 
                  className="warranty-brand-btn"
                  onClick={() => setShowBrandDropdown(!showBrandDropdown)}
                >
                  Выбрать марку <FaChevronDown />
                </button>
                {showBrandDropdown && (
                  <div className="warranty-brand-dropdown">
                    {uniqueBrands.map(brand => (
                      <button
                        key={brand}
                        onClick={() => {
                          setSelectedBrands([brand]);
                          setShowBrandDropdown(false);
                          scrollToSection('warranty-cars');
                        }}
                      >
                        {brand}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="warranty-hero-image">
            <div className="warranty-hero-badge">
              <FaShieldAlt />
              <span>ГАРАНТИЯ</span>
            </div>
            <div className="warranty-hero-car">🚗</div>
            <div className="warranty-hero-keys">🔑</div>
          </div>
        </div>
      </section>

      {/* What does warranty give */}
      <section className="warranty-benefits">
        <div className="container">
          <h2>Что дает гарантия?</h2>
          <div className="warranty-benefits-grid">
            {warrantyBenefits.map((benefit, index) => (
              <div key={index} className="warranty-benefit-card">
                <div className="warranty-benefit-icon">{benefit.icon}</div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Warranty Types */}
      <section className="warranty-types">
        <div className="container">
          <h2>Виды гарантии</h2>
          <div className="warranty-types-grid">
            {warrantyTypes.map((type, index) => (
              <div key={index} className="warranty-type-card">
                <div className="warranty-type-icon">{type.icon}</div>
                <h3>{type.title}</h3>
                <p>{type.description}</p>
                <div className="warranty-type-period">{type.period}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="warranty-filters">
        <div className="container">
          <div className="warranty-search-bar">
            <div className="warranty-search-input">
              <FaSearch />
              <input
                type="text"
                placeholder="Поиск по марке или модели..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button 
              className="warranty-filter-btn"
              onClick={() => setShowFilters(!showFilters)}
            >
              <FaFilter /> Фильтры
            </button>
          </div>

          {showFilters && (
            <div className="warranty-filters-panel">
              <div className="warranty-filter-group">
                <h4>Марка</h4>
                {['Kia', 'Toyota', 'Hyundai', 'Mazda', 'Volkswagen', 'Nissan'].map(brand => (
                  <label key={brand}>
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => handleFilterChange('brand', brand)}
                    />
                    {brand}
                  </label>
                ))}
              </div>
              
              <div className="warranty-filter-group">
                <h4>Год выпуска</h4>
                {['2023', '2022', '2021', '2020'].map(year => (
                  <label key={year}>
                    <input
                      type="checkbox"
                      checked={selectedYears.includes(year)}
                      onChange={() => handleFilterChange('year', year)}
                    />
                    {year}
                  </label>
                ))}
              </div>

              <div className="warranty-filter-group">
                <h4>Тип гарантии</h4>
                {['Базовая', 'Расширенная', 'Спецпрограмма'].map(warranty => (
                  <label key={warranty}>
                    <input
                      type="checkbox"
                      checked={selectedWarrantyTypes.includes(warranty)}
                      onChange={() => handleFilterChange('warranty', warranty)}
                    />
                    {warranty}
                  </label>
                ))}
              </div>

              <div className="warranty-filter-group">
                <h4>Цена</h4>
                <div className="warranty-price-range">
                  <input
                    type="range"
                    min="2000000"
                    max="4000000"
                    step="100000"
                    value={priceRange.min}
                    onChange={(e) => setPriceRange(prev => ({ ...prev, min: parseInt(e.target.value) }))}
                  />
                  <span>{(priceRange.min / 1000000).toFixed(1)}М - {(priceRange.max / 1000000).toFixed(1)}М тенге</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Car Cards */}
      <section className="warranty-cars" id="warranty-cars">
        <div className="container">
          <h2>Автомобили с гарантией ({filteredCars.length})</h2>
          <div className="warranty-cars-grid">
            {filteredCars.map(car => (
              <div key={car.id} className="warranty-car-card" onClick={() => openCarModal(car)}>
                <div className="warranty-car-image">
                  <img 
                    src={car.image} 
                    alt={`${car.brand} ${car.model}`}
                    className="warranty-car-img"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div className="warranty-car-placeholder" style={{display: 'none'}}>
                    🚗
                  </div>
                  <div className="warranty-car-badge">
                    <FaMedal /> С гарантией
                  </div>
                </div>
                <div className="warranty-car-info">
                  <h3>{car.brand} {car.model} {car.year}</h3>
                  <div className="warranty-car-price">{car.price.toLocaleString()} тенге</div>
                  <div className="warranty-car-specs">
                    <span>{car.year} год</span>
                    <span>{car.transmission}</span>
                    <span>{car.fuel}</span>
                  </div>
                  <div className="warranty-car-warranty">
                    <FaShieldAlt />
                    <span>{car.warrantyType} - {car.warrantyPeriod}</span>
                  </div>
                  <div className="warranty-car-buttons">
                    <button 
                      className="warranty-car-btn-details"
                      onClick={(e) => {
                        e.stopPropagation();
                        openCarModal(car);
                      }}
                    >
                      <FaEye /> Подробнее
                    </button>
                    <button 
                      className="warranty-car-btn-order"
                      onClick={(e) => {
                        e.stopPropagation();
                        scrollToSection('warranty-consultation');
                      }}
                    >
                      <FaShieldAlt /> Оформить с гарантией
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="warranty-advantages">
        <div className="container">
          <h2>Почему выбирают нас?</h2>
          <div className="warranty-advantages-grid">
            {advantages.map((advantage, index) => (
              <div key={index} className="warranty-advantage-card">
                <div className="warranty-advantage-icon">{advantage.icon}</div>
                <h3>{advantage.title}</h3>
                <p>{advantage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Warranty Calculator */}
      <section className="warranty-calculator">
        <div className="container">
          <h2>Калькулятор гарантии</h2>
          <div className="warranty-calculator-form">
            <div className="warranty-calculator-inputs">
              <div className="warranty-input-group">
                <label>Марка и модель</label>
                <input
                  type="text"
                  placeholder="Например: Toyota Camry"
                  value={calculatorData.brand}
                  onChange={(e) => setCalculatorData(prev => ({ ...prev, brand: e.target.value }))}
                />
              </div>
              <div className="warranty-input-group">
                <label>Срок гарантии</label>
                <select
                  value={calculatorData.warrantyPeriod}
                  onChange={(e) => setCalculatorData(prev => ({ ...prev, warrantyPeriod: e.target.value }))}
                >
                  <option value="1">1 год</option>
                  <option value="2">2 года</option>
                  <option value="3">3 года</option>
                  <option value="5">5 лет</option>
                </select>
              </div>
              <button className="warranty-calculate-btn" onClick={calculateWarrantyCost}>
                Рассчитать стоимость
              </button>
            </div>
            {calculatorData.cost > 0 && (
              <div className="warranty-calculator-result">
                <h3>Стоимость гарантии: {calculatorData.cost.toLocaleString()} тенге</h3>
                <p>За {calculatorData.warrantyPeriod} {calculatorData.warrantyPeriod === '1' ? 'год' : calculatorData.warrantyPeriod === '5' ? 'лет' : 'года'}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="warranty-reviews">
        <div className="container">
          <h2>Отзывы клиентов</h2>
          <div className="warranty-reviews-grid">
            {reviews.map((review, index) => (
              <div key={index} className="warranty-review-card">
                <div className="warranty-review-header">
                  <div className="warranty-review-avatar">
                    {review.name.charAt(0)}
                  </div>
                  <div className="warranty-review-info">
                    <h4>{review.name}</h4>
                    <div className="warranty-review-rating">
                      {[...Array(review.rating)].map((_, i) => (
                        <FaStar key={i} />
                      ))}
                    </div>
                    <span className="warranty-review-date">{review.date}</span>
                  </div>
                </div>
                <div className="warranty-review-text">
                  <FaQuoteLeft />
                  <p>{review.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="warranty-faq">
        <div className="container">
          <h2>Частые вопросы про гарантию</h2>
          <div className="warranty-faq-list">
            {faqData.map((faq, index) => (
              <div key={index} className="warranty-faq-item">
                <button
                  className="warranty-faq-question"
                  onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
                >
                  <span>{faq.question}</span>
                  {expandedFAQ === index ? <FaChevronUp /> : <FaChevronDown />}
                </button>
                {expandedFAQ === index && (
                  <div className="warranty-faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <section className="warranty-consultation" id="warranty-consultation">
        <div className="container">
          <h2>Получить консультацию по гарантии</h2>
          <form className="warranty-consultation-form" onSubmit={handleConsultationSubmit}>
            <div className="warranty-form-group">
              <label>Имя *</label>
              <input
                type="text"
                value={consultationForm.name}
                onChange={(e) => {
                  setConsultationForm(prev => ({ ...prev, name: e.target.value }));
                  if (formErrors.name) setFormErrors(prev => ({ ...prev, name: '' }));
                }}
                placeholder="Ваше имя"
                className={formErrors.name ? 'error' : ''}
              />
              {formErrors.name && <span className="error-message">{formErrors.name}</span>}
            </div>
            <div className="warranty-form-group">
              <label>Телефон *</label>
              <input
                type="tel"
                value={consultationForm.phone}
                onChange={(e) => {
                  setConsultationForm(prev => ({ ...prev, phone: e.target.value }));
                  if (formErrors.phone) setFormErrors(prev => ({ ...prev, phone: '' }));
                }}
                placeholder="+7 (___) ___-__-__"
                className={formErrors.phone ? 'error' : ''}
              />
              {formErrors.phone && <span className="error-message">{formErrors.phone}</span>}
            </div>
            <div className="warranty-form-group">
              <label>Email</label>
              <input
                type="email"
                value={consultationForm.email}
                onChange={(e) => {
                  setConsultationForm(prev => ({ ...prev, email: e.target.value }));
                  if (formErrors.email) setFormErrors(prev => ({ ...prev, email: '' }));
                }}
                placeholder="your@email.com"
                className={formErrors.email ? 'error' : ''}
              />
              {formErrors.email && <span className="error-message">{formErrors.email}</span>}
            </div>
            <div className="warranty-form-group">
              <label>Интересующая марка</label>
              <input
                type="text"
                value={consultationForm.brand}
                onChange={(e) => setConsultationForm(prev => ({ ...prev, brand: e.target.value }))}
                placeholder="Например: Toyota"
              />
            </div>
            <button 
              type="submit" 
              className="warranty-consultation-btn"
              disabled={!consultationForm.name || !consultationForm.phone || (consultationForm.email && !validateEmail(consultationForm.email)) || !validatePhone(consultationForm.phone)}
            >
              <FaPhone /> Оставить заявку
            </button>
          </form>
        </div>
      </section>

      {/* Car Modal */}
      {showCarModal && selectedCar && (
        <div className="warranty-modal-overlay" onClick={closeCarModal}>
          <div className="warranty-modal" onClick={(e) => e.stopPropagation()}>
            <div className="warranty-modal-header">
              <h3>{selectedCar.brand} {selectedCar.model} {selectedCar.year}</h3>
              <button className="warranty-modal-close" onClick={closeCarModal}>
                <FaTimes />
              </button>
            </div>
            <div className="warranty-modal-content">
              <div className="warranty-modal-image">
                <img 
                  src={selectedCar.image} 
                  alt={`${selectedCar.brand} ${selectedCar.model}`}
                  className="warranty-modal-car-img"
                />
                <div className="warranty-modal-badge">
                  <FaShieldAlt /> Гарантия {selectedCar.warrantyPeriod}
                </div>
              </div>
              <div className="warranty-modal-info">
                <div className="warranty-modal-price">{selectedCar.price.toLocaleString()} тенге</div>
                <div className="warranty-modal-specs">
                  <div className="warranty-spec-item">
                    <span>Год выпуска:</span>
                    <strong>{selectedCar.year}</strong>
                  </div>
                  <div className="warranty-spec-item">
                    <span>Пробег:</span>
                    <strong>{selectedCar.mileage.toLocaleString()} км</strong>
                  </div>
                  <div className="warranty-spec-item">
                    <span>Коробка:</span>
                    <strong>{selectedCar.transmission}</strong>
                  </div>
                  <div className="warranty-spec-item">
                    <span>Топливо:</span>
                    <strong>{selectedCar.fuel}</strong>
                  </div>
                  <div className="warranty-spec-item">
                    <span>Двигатель:</span>
                    <strong>{selectedCar.engine}</strong>
                  </div>
                  <div className="warranty-spec-item">
                    <span>Тип гарантии:</span>
                    <strong>{selectedCar.warrantyType}</strong>
                  </div>
                </div>
                <div className="warranty-modal-warranty-info">
                  <h4>Что покрывает гарантия:</h4>
                  <ul>
                    <li>Двигатель и трансмиссия</li>
                    <li>Электронные системы</li>
                    <li>Системы безопасности</li>
                    <li>Помощь на дороге 24/7</li>
                  </ul>
                </div>
                <div className="warranty-modal-buttons">
                  <button 
                    className="warranty-modal-btn-order"
                    onClick={() => {
                      closeCarModal();
                      scrollToSection('warranty-consultation');
                    }}
                  >
                    <FaShieldAlt /> Оформить
                  </button>
                  <button className="warranty-modal-btn-close" onClick={closeCarModal}>
                    Закрыть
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
