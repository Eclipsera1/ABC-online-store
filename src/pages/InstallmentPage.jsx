import React, { useState, useEffect, useCallback } from 'react';
import { 
  FaMoneyBillWave, 
  FaCalendarAlt, 
  FaRocket, 
  FaKey, 
  FaChevronDown,
  FaChevronUp,
  FaCheckCircle,
  FaStar,
  FaArrowRight,
  FaPercent,
  FaCar,
  FaGift,
  FaHandshake,
  FaTimes,
  FaGasPump,
  FaCogs,
  FaTachometerAlt,
  FaCalendar
} from 'react-icons/fa';
import Breadcrumbs from '../components/Breadcrumbs/Breadcrumbs';
import './InstallmentPage.css';

// Import car images
import TayotaCamry from '../components/carsImages/Tayota.jpg';
import BMWX5 from '../components/carsImages/Bmw-X5.avif';
import MercedesB from '../components/carsImages/Mersedes-Benz.jpg';
import AudiA4 from '../components/carsImages/Audi-a4.JPG';
import LexusRX from '../components/carsImages/Lexus-RX.jpg';
import VolkswagenPolo from '../components/carsImages/Volkswagen-Polo.jpg';
import HyundaiSolaris from '../components/carsImages/Hyundai-Solaris.jpg';
import MazdaCX5 from '../components/carsImages/Mazda-CX-5.jpg';
import KiaRio from '../components/carsImages/Kia-Rio.jpg';

const InstallmentPage = () => {
  const [calculatorData, setCalculatorData] = useState({
    carPrice: 1200000,
    downPaymentPercent: 30,
    installmentTerm: 12
  });
  
  const [calculatorResults, setCalculatorResults] = useState({
    monthlyPayment: 0,
    downPaymentAmount: 0,
    remainingAmount: 0
  });

  const [activeAccordion, setActiveAccordion] = useState(null);
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [applicationForm, setApplicationForm] = useState({
    name: '',
    phone: '',
    carModel: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);
  const [showAllCars, setShowAllCars] = useState(false);
  const [selectedCar, setSelectedCar] = useState(null);
  const [showCarModal, setShowCarModal] = useState(false);
  const [modalType, setModalType] = useState('details'); // 'details' or 'installment'
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [offerForm, setOfferForm] = useState({
    name: '',
    phone: '',
    email: ''
  });
  const [offerFormErrors, setOfferFormErrors] = useState({});
  const [showOfferSuccess, setShowOfferSuccess] = useState(false);

  // Installment calculation (0% interest)
  const calculateInstallment = useCallback(() => {
    const { carPrice, downPaymentPercent, installmentTerm } = calculatorData;
    const downPaymentAmount = (carPrice * downPaymentPercent) / 100;
    const remainingAmount = carPrice - downPaymentAmount;
    const monthlyPayment = remainingAmount / installmentTerm;

    setCalculatorResults({
      monthlyPayment: Math.round(monthlyPayment),
      downPaymentAmount: Math.round(downPaymentAmount),
      remainingAmount: Math.round(remainingAmount)
    });
  }, [calculatorData]);

  useEffect(() => {
    calculateInstallment();
  }, [calculateInstallment]);

  const advantages = [
    {
      icon: <FaMoneyBillWave />,
      title: '0% переплат',
      description: 'Никаких процентов и скрытых комиссий'
    },
    {
      icon: <FaCalendarAlt />,
      title: 'Удобные ежемесячные платежи',
      description: 'Фиксированная сумма каждый месяц'
    },
    {
      icon: <FaRocket />,
      title: 'Быстрое оформление онлайн',
      description: 'Подача заявки за 5 минут'
    },
    {
      icon: <FaKey />,
      title: 'Машина сразу после первого взноса',
      description: 'Получите ключи в день оформления'
    }
  ];

  const installmentCars = [
    {
      id: 1,
      name: 'Toyota Camry 2024',
      price: 2200000,
      monthlyPayment: 91667,
      image: TayotaCamry,
      year: 2024,
      engine: '2.5L',
      transmission: 'Автомат',
      fuel: 'Бензин',
      mileage: 0,
      description: 'Премиальный седан с превосходным комфортом и надежностью. Идеальный выбор для деловых поездок и семейного использования.'
    },
    {
      id: 2,
      name: 'BMW X5 2023',
      price: 4500000,
      monthlyPayment: 187500,
      image: BMWX5,
      year: 2023,
      engine: '3.0L Turbo',
      transmission: 'Автомат',
      fuel: 'Бензин',
      mileage: 15000,
      description: 'Роскошный кроссовер с мощным двигателем и передовыми технологиями. Сочетает спортивность и комфорт.'
    },
    {
      id: 3,
      name: 'Mercedes B-Class 2024',
      price: 2800000,
      monthlyPayment: 116667,
      image: MercedesB,
      year: 2024,
      engine: '1.3L Turbo',
      transmission: 'Автомат',
      fuel: 'Бензин',
      mileage: 0,
      description: 'Компактный премиум-автомобиль с высоким уровнем безопасности и комфорта. Отличный выбор для города.'
    },
    {
      id: 4,
      name: 'Audi A4 2023',
      price: 3200000,
      monthlyPayment: 133333,
      image: AudiA4,
      year: 2023,
      engine: '2.0L TFSI',
      transmission: 'Автомат',
      fuel: 'Бензин',
      mileage: 8000,
      description: 'Элегантный седан бизнес-класса с передовыми технологиями и спортивным характером.'
    },
    {
      id: 5,
      name: 'Lexus RX 2024',
      price: 4200000,
      monthlyPayment: 175000,
      image: LexusRX,
      year: 2024,
      engine: '3.5L V6',
      transmission: 'Автомат',
      fuel: 'Бензин',
      mileage: 0,
      description: 'Премиальный кроссовер с непревзойденным качеством и надежностью. Воплощение японского совершенства.'
    },
    {
      id: 6,
      name: 'Volkswagen Polo 2024',
      price: 1450000,
      monthlyPayment: 60417,
      image: VolkswagenPolo,
      year: 2024,
      engine: '1.6L',
      transmission: 'Механика',
      fuel: 'Бензин',
      mileage: 0,
      description: 'Надежный и экономичный автомобиль для ежедневного использования. Отличное сочетание цены и качества.'
    },
    {
      id: 7,
      name: 'Hyundai Solaris 2024',
      price: 1350000,
      monthlyPayment: 56250,
      image: HyundaiSolaris,
      year: 2024,
      engine: '1.6L',
      transmission: 'Автомат',
      fuel: 'Бензин',
      mileage: 0,
      description: 'Популярный седан с просторным салоном и современными технологиями. Идеален для молодых семей.'
    },
    {
      id: 8,
      name: 'Mazda CX-5 2023',
      price: 2500000,
      monthlyPayment: 104167,
      image: MazdaCX5,
      year: 2023,
      engine: '2.5L',
      transmission: 'Автомат',
      fuel: 'Бензин',
      mileage: 12000,
      description: 'Стильный кроссовер с превосходной управляемостью и элегантным дизайном. Создан для активной жизни.'
    },
    {
      id: 9,
      name: 'Kia Rio 2024',
      price: 1200000,
      monthlyPayment: 50000,
      image: KiaRio,
      year: 2024,
      engine: '1.4L',
      transmission: 'Механика',
      fuel: 'Бензин',
      mileage: 0,
      description: 'Доступный и практичный автомобиль с отличной гарантией. Прекрасный выбор для первого авто.'
    }
  ];

  const steps = [
    {
      number: '1',
      title: 'Выбираете авто',
      description: 'Подберите подходящий автомобиль из нашего каталога'
    },
    {
      number: '2',
      title: 'Вносите первый платеж',
      description: 'Оплачиваете первоначальный взнос'
    },
    {
      number: '3',
      title: 'Получаете автомобиль',
      description: 'Забираете ключи и документы'
    },
    {
      number: '4',
      title: 'Оплачиваете частями без переплат',
      description: 'Вносите фиксированные платежи каждый месяц'
    }
  ];

  const specialOffers = [
    {
      id: 1,
      name: 'Toyota Camry 2024',
      price: 2200000,
      originalDownPayment: 30,
      specialDownPayment: 0,
      specialCondition: '0% первый взнос',
      monthlyPayment: 91667,
      term: 24,
      image: TayotaCamry
    },
    {
      id: 2,
      name: 'Mazda CX-5 2024',
      price: 2800000,
      originalTerm: 12,
      specialTerm: 24,
      specialCondition: 'Рассрочка на 2 года',
      monthlyPayment: 87500,
      downPayment: 20,
      image: MazdaCX5
    },
    {
      id: 3,
      name: 'Nissan Qashqai 2024',
      price: 2500000,
      originalDownPayment: 30,
      specialDownPayment: 15,
      specialCondition: 'Минимальный взнос 15%',
      monthlyPayment: 177083,
      term: 12,
      image: AudiA4
    }
  ];

  const reviews = [
    {
      name: 'Анна С.',
      rating: 5,
      text: 'Взяла авто в рассрочку, удобно платить частями, без процентов. Очень довольна покупкой!',
      date: '20 августа 2024'
    },
    {
      name: 'Максим В.',
      rating: 5,
      text: 'Отличные условия рассрочки! Никаких скрытых платежей, все прозрачно и честно.',
      date: '12 августа 2024'
    },
    {
      name: 'Елена К.',
      rating: 5,
      text: 'Быстро оформили рассрочку онлайн, машину получила в тот же день. Рекомендую!',
      date: '5 августа 2024'
    }
  ];

  const faqData = [
    {
      question: 'В чем отличие рассрочки от кредита?',
      answer: 'Рассрочка предоставляется без процентов и переплат. Вы платите только стоимость автомобиля, разделенную на равные части. Кредит предполагает начисление процентов.'
    },
    {
      question: 'Нужна ли справка о доходах?',
      answer: 'Для рассрочки справка о доходах не требуется. Достаточно паспорта и подтверждения платежеспособности.'
    },
    {
      question: 'Какой минимальный первый взнос?',
      answer: 'Минимальный первоначальный взнос составляет 20% от стоимости автомобиля. В рамках специальных предложений возможна рассрочка без первого взноса.'
    },
    {
      question: 'Можно ли закрыть рассрочку досрочно?',
      answer: 'Да, вы можете досрочно погасить рассрочку в любое время без штрафов и комиссий. Это даже выгодно, так как уменьшает общую сумму к доплате.'
    },
    {
      question: 'Какие документы нужны для оформления?',
      answer: 'Для оформления рассрочки необходимы: паспорт, водительские права (если есть), справка с места работы или другой документ, подтверждающий доходы.'
    }
  ];

  const installmentTerms = [
    { value: 3, label: '3 месяца' },
    { value: 6, label: '6 месяцев' },
    { value: 12, label: '12 месяцев' },
    { value: 24, label: '24 месяца' }
  ];

  const toggleAccordion = (index) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  const handleCalculatorChange = (field, value) => {
    setCalculatorData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleApplicationChange = (e) => {
    setApplicationForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleApplicationSubmit = (e) => {
    e.preventDefault();
    if (!applicationForm.name || !applicationForm.phone) {
      alert('Пожалуйста, заполните обязательные поля');
      return;
    }
    
    setShowSuccess(true);
    setTimeout(() => {
      setShowApplicationModal(false);
      setShowSuccess(false);
      setApplicationForm({ name: '', phone: '', carModel: '' });
    }, 3000);
  };

  const formatNumber = (num) => {
    return new Intl.NumberFormat('ru-RU').format(num);
  };

  const handleCarDetails = (car) => {
    setSelectedCar(car);
    setModalType('details');
    setShowCarModal(true);
  };

  const handleCarInstallment = (car) => {
    setSelectedCar(car);
    setModalType('installment');
    setShowCarModal(true);
  };

  const closeCarModal = () => {
    setShowCarModal(false);
    setSelectedCar(null);
  };

  const displayedCars = showAllCars ? installmentCars : installmentCars.slice(0, 6);

  const handleOfferClick = (offer) => {
    setSelectedOffer(offer);
    setShowOfferModal(true);
    setOfferForm({ name: '', phone: '', email: '' });
    setOfferFormErrors({});
    setShowOfferSuccess(false);
  };

  const closeOfferModal = () => {
    setShowOfferModal(false);
    setSelectedOffer(null);
    setOfferForm({ name: '', phone: '', email: '' });
    setOfferFormErrors({});
    setShowOfferSuccess(false);
  };

  const handleOfferFormChange = (e) => {
    const { name, value } = e.target;
    setOfferForm(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (offerFormErrors[name]) {
      setOfferFormErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^[+]?[0-9]{10,15}$/;
    return phoneRegex.test(phone.replace(/[\s\-()]/g, ''));
  };

  const handleOfferFormSubmit = (e) => {
    e.preventDefault();
    const errors = {};

    // Validate required fields
    if (!offerForm.name.trim()) {
      errors.name = 'Имя обязательно для заполнения';
    }

    if (!offerForm.phone.trim()) {
      errors.phone = 'Телефон обязателен для заполнения';
    } else if (!validatePhone(offerForm.phone)) {
      errors.phone = 'Некорректный номер телефона';
    }

    if (!offerForm.email.trim()) {
      errors.email = 'Email обязателен для заполнения';
    } else if (!validateEmail(offerForm.email)) {
      errors.email = 'Некорректный email адрес';
    }

    if (Object.keys(errors).length > 0) {
      setOfferFormErrors(errors);
      return;
    }

    // If validation passed, show success message
    setShowOfferSuccess(true);
    setTimeout(() => {
      closeOfferModal();
    }, 3000);
  };

  return (
    <div className="installment-page">
      <Breadcrumbs />

      {/* Hero Section */}
      <section className="installment-hero">
        <div className="installment-container">
          <div className="installment-hero-content">
            <h1 className="installment-title">Автомобили в рассрочку от ABC AUTO</h1>
            <p className="installment-subtitle">
              Покупайте сейчас — платите частями, без переплат и сложностей
            </p>
            <div className="installment-hero-feature">
              <div className="installment-zero-percent">
                <FaPercent />
                <span>0% переплат</span>
              </div>
            </div>
            <div className="installment-hero-buttons">
              <button 
                className="installment-btn installment-btn-primary"
                onClick={() => document.getElementById('cars').scrollIntoView({ behavior: 'smooth' })}
              >
                <FaCar />
                Подобрать авто
              </button>
              <button 
                className="installment-btn installment-btn-secondary"
                onClick={() => setShowApplicationModal(true)}
              >
                Оформить рассрочку
              </button>
            </div>
          </div>
          <div className="installment-hero-image">
            <div className="installment-family-placeholder">
              <FaHandshake />
              <span>Счастливая семья с новым авто</span>
            </div>
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="installment-advantages">
        <div className="installment-container">
          <h2 className="installment-section-title">Почему рассрочка — это выгодно</h2>
          <div className="installment-advantages-grid">
            {advantages.map((advantage, index) => (
              <div key={index} className="installment-advantage-card">
                <div className="installment-advantage-icon">
                  {advantage.icon}
                </div>
                <h3 className="installment-advantage-title">{advantage.title}</h3>
                <p className="installment-advantage-description">{advantage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section id="calculator" className="installment-calculator">
        <div className="installment-container">
          <h2 className="installment-section-title">Онлайн-калькулятор рассрочки</h2>
          <div className="installment-calculator-wrapper">
            <div className="installment-calculator-inputs">
              <div className="installment-input-group">
                <label>Цена автомобиля</label>
                <input
                  type="number"
                  value={calculatorData.carPrice}
                  onChange={(e) => handleCalculatorChange('carPrice', parseInt(e.target.value) || 0)}
                  min="100000"
                  max="10000000"
                />
                <span className="installment-currency">сом</span>
              </div>

              <div className="installment-input-group">
                <label>Первый взнос: {calculatorData.downPaymentPercent}%</label>
                <input
                  type="range"
                  min="0"
                  max="80"
                  value={calculatorData.downPaymentPercent}
                  onChange={(e) => handleCalculatorChange('downPaymentPercent', parseInt(e.target.value))}
                  className="installment-slider"
                />
                <div className="installment-slider-values">
                  <span>{formatNumber(calculatorResults.downPaymentAmount)} сом</span>
                </div>
              </div>

              <div className="installment-input-group">
                <label>Срок рассрочки</label>
                <select
                  value={calculatorData.installmentTerm}
                  onChange={(e) => handleCalculatorChange('installmentTerm', parseInt(e.target.value))}
                >
                  {installmentTerms.map((term) => (
                    <option key={term.value} value={term.value}>{term.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="installment-calculator-results">
              <h3>Результат расчета</h3>
              <div className="installment-result-item">
                <span>Первоначальный взнос:</span>
                <strong>{formatNumber(calculatorResults.downPaymentAmount)} сом</strong>
              </div>
              <div className="installment-result-item">
                <span>Ежемесячный платеж:</span>
                <strong>{formatNumber(calculatorResults.monthlyPayment)} сом</strong>
              </div>
              <div className="installment-result-item">
                <span>Остаток к доплате:</span>
                <strong>{formatNumber(calculatorResults.remainingAmount)} сом</strong>
              </div>
              <div className="installment-zero-overpay">
                <FaCheckCircle />
                <span>Без переплат и процентов!</span>
              </div>
              <button 
                className="installment-btn installment-btn-primary"
                onClick={() => setShowApplicationModal(true)}
              >
                Оформить на этих условиях
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Cars Section */}
      <section id="cars" className="installment-cars">
        <div className="installment-container">
          <h2 className="installment-section-title">Автомобили в рассрочку</h2>
          <div className="installment-cars-grid">
            {displayedCars.map((car) => (
              <div key={car.id} className="installment-car-card">
                <div className="installment-car-image">
                  {car.image ? (
                    <img src={car.image} alt={car.name} className="installment-car-img" />
                  ) : (
                    <div className="installment-car-placeholder">
                      <FaCar />
                    </div>
                  )}
                  <div className="installment-badge">
                    💠 В рассрочку
                  </div>
                </div>
                <div className="installment-car-info">
                  <h3>{car.name}</h3>
                  <div className="installment-car-price">
                    <span className="installment-full-price">{formatNumber(car.price)} сом</span>
                    <span className="installment-monthly-price">от {formatNumber(car.monthlyPayment)} сом/мес.</span>
                  </div>
                  <div className="installment-car-buttons">
                    <button 
                      className="installment-btn installment-btn-outline"
                      onClick={() => handleCarDetails(car)}
                    >
                      Подробнее
                    </button>
                    <button 
                      className="installment-btn installment-btn-primary"
                      onClick={() => handleCarInstallment(car)}
                    >
                      Купить в рассрочку
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {!showAllCars && installmentCars.length > 6 && (
            <div className="installment-show-more">
              <button 
                className="installment-btn installment-btn-secondary"
                onClick={() => setShowAllCars(true)}
              >
                Посмотреть ещё ({installmentCars.length - 6})
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Process Steps Section */}
      <section className="installment-process">
        <div className="installment-container">
          <h2 className="installment-section-title">Как это работает</h2>
          <div className="installment-steps">
            {steps.map((step, index) => (
              <div key={index} className="installment-step">
                <div className="installment-step-number">{step.number}</div>
                <div className="installment-step-content">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="installment-step-arrow">
                    <FaArrowRight />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Offers Section */}
      <section className="installment-special-offers">
        <div className="installment-container">
          <h2 className="installment-section-title">Спецпредложения</h2>
          <div className="installment-offers-grid">
            {specialOffers.map((offer) => (
              <div key={offer.id} className="installment-offer-card">
                <div className="installment-offer-badge">
                  <FaGift />
                  <span>{offer.specialCondition}</span>
                </div>
                <div className="installment-offer-image">
                  {offer.image ? (
                    <img src={offer.image} alt={offer.name} className="installment-offer-img" />
                  ) : (
                    <div className="installment-car-placeholder">
                      <FaCar />
                    </div>
                  )}
                </div>
                <div className="installment-offer-info">
                  <h3>{offer.name}</h3>
                  <div className="installment-offer-price">
                    <span className="installment-full-price">{formatNumber(offer.price)} сом</span>
                    <span className="installment-monthly-price">от {formatNumber(offer.monthlyPayment)} сом/мес.</span>
                  </div>
                  <div className="installment-offer-conditions">
                    {offer.specialDownPayment !== undefined && (
                      <div className="installment-condition">
                        Первый взнос: {offer.specialDownPayment}%
                      </div>
                    )}
                    {offer.term && (
                      <div className="installment-condition">
                        Срок: {offer.term} мес.
                      </div>
                    )}
                  </div>
                </div>
                <div className="installment-offer-button">
                  <button 
                    className="installment-btn installment-btn-primary"
                    onClick={() => handleOfferClick(offer)}
                  >
                    Воспользоваться предложением
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="installment-reviews">
        <div className="installment-container">
          <h2 className="installment-section-title">Отзывы клиентов</h2>
          <div className="installment-reviews-grid">
            {reviews.map((review, index) => (
              <div key={index} className="installment-review-card">
                <div className="installment-review-header">
                  <div className="installment-review-avatar">
                    {review.name.charAt(0)}
                  </div>
                  <div className="installment-review-info">
                    <h4>{review.name}</h4>
                    <div className="installment-review-rating">
                      {[...Array(review.rating)].map((_, i) => (
                        <FaStar key={i} />
                      ))}
                    </div>
                    <span className="installment-review-date">{review.date}</span>
                  </div>
                </div>
                <p className="installment-review-text">{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="installment-faq">
        <div className="installment-container">
          <h2 className="installment-section-title">Часто задаваемые вопросы</h2>
          <div className="installment-faq-list">
            {faqData.map((faq, index) => (
              <div key={index} className="installment-faq-item">
                <div 
                  className="installment-faq-question"
                  onClick={() => toggleAccordion(index)}
                >
                  <h3>{faq.question}</h3>
                  {activeAccordion === index ? <FaChevronUp /> : <FaChevronDown />}
                </div>
                {activeAccordion === index && (
                  <div className="installment-faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Modal */}
      {showApplicationModal && (
        <div className="installment-modal-overlay">
          <div className="installment-modal">
            <div className="installment-modal-header">
              <h3>Оформить рассрочку</h3>
              <button 
                className="installment-modal-close"
                onClick={() => setShowApplicationModal(false)}
              >
                ×
              </button>
            </div>
            
            {showSuccess ? (
              <div className="installment-success-message">
                <FaCheckCircle className="installment-success-icon" />
                <h3>Заявка отправлена!</h3>
                <p>Мы свяжемся с вами в ближайшее время</p>
              </div>
            ) : (
              <form className="installment-modal-form" onSubmit={handleApplicationSubmit}>
                <div className="installment-form-group">
                  <input
                    type="text"
                    name="name"
                    placeholder="Ваше имя *"
                    value={applicationForm.name}
                    onChange={handleApplicationChange}
                    required
                  />
                </div>
                <div className="installment-form-group">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Телефон *"
                    value={applicationForm.phone}
                    onChange={handleApplicationChange}
                    required
                  />
                </div>
                <div className="installment-form-group">
                  <select
                    name="carModel"
                    value={applicationForm.carModel}
                    onChange={handleApplicationChange}
                  >
                    <option value="">Выберите модель</option>
                    {installmentCars.map((car) => (
                      <option key={car.id} value={car.name}>{car.name}</option>
                    ))}
                  </select>
                </div>
                <button type="submit" className="installment-btn installment-btn-primary">
                  Отправить заявку
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Car Details/Installment Modal */}
      {showCarModal && selectedCar && (
        <div className="installment-modal-overlay" onClick={closeCarModal}>
          <div className="installment-car-modal" onClick={(e) => e.stopPropagation()}>
            <div className="installment-car-modal-header">
              <h3>
                {modalType === 'details' ? 'Подробная информация' : 'Оформить в рассрочку'}
              </h3>
              <button className="installment-modal-close" onClick={closeCarModal}>
                <FaTimes />
              </button>
            </div>
            
            <div className="installment-car-modal-content">
              <div className="installment-car-modal-image">
                {selectedCar.image ? (
                  <img src={selectedCar.image} alt={selectedCar.name} />
                ) : (
                  <div className="installment-car-placeholder">
                    <FaCar />
                  </div>
                )}
              </div>
              
              <div className="installment-car-modal-info">
                <h2>{selectedCar.name}</h2>
                <div className="installment-car-modal-price">
                  <span className="installment-modal-full-price">
                    {formatNumber(selectedCar.price)} сом
                  </span>
                  <span className="installment-modal-monthly-price">
                    от {formatNumber(selectedCar.monthlyPayment)} сом/мес.
                  </span>
                </div>
                
                <div className="installment-car-specs">
                  <div className="installment-spec-item">
                    <FaCalendar />
                    <span>Год: {selectedCar.year}</span>
                  </div>
                  <div className="installment-spec-item">
                    <FaCogs />
                    <span>Двигатель: {selectedCar.engine}</span>
                  </div>
                  <div className="installment-spec-item">
                    <FaCogs />
                    <span>КПП: {selectedCar.transmission}</span>
                  </div>
                  <div className="installment-spec-item">
                    <FaGasPump />
                    <span>Топливо: {selectedCar.fuel}</span>
                  </div>
                  <div className="installment-spec-item">
                    <FaTachometerAlt />
                    <span>Пробег: {formatNumber(selectedCar.mileage)} км</span>
                  </div>
                </div>
                
                <div className="installment-car-description">
                  <p>{selectedCar.description}</p>
                </div>
                
                {modalType === 'installment' && (
                  <div className="installment-modal-conditions">
                    <h4>Условия рассрочки:</h4>
                    <div className="installment-condition-item">
                      <FaCheckCircle />
                      <span>0% переплат и процентов</span>
                    </div>
                    <div className="installment-condition-item">
                      <FaCheckCircle />
                      <span>Первый взнос от 20%</span>
                    </div>
                    <div className="installment-condition-item">
                      <FaCheckCircle />
                      <span>Срок рассрочки до 24 месяцев</span>
                    </div>
                    <div className="installment-condition-item">
                      <FaCheckCircle />
                      <span>Быстрое оформление</span>
                    </div>
                  </div>
                )}
                
                <div className="installment-car-modal-buttons">
                  <button className="installment-btn installment-btn-outline" onClick={closeCarModal}>
                    Закрыть
                  </button>
                  {modalType === 'details' ? (
                    <button 
                      className="installment-btn installment-btn-primary"
                      onClick={() => {
                        setModalType('installment');
                      }}
                    >
                      Купить в рассрочку
                    </button>
                  ) : (
                    <button 
                      className="installment-btn installment-btn-primary"
                      onClick={() => {
                        closeCarModal();
                        setApplicationForm(prev => ({ ...prev, carModel: selectedCar.name }));
                        setShowApplicationModal(true);
                      }}
                    >
                      Оформить в рассрочку
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Special Offer Modal */}
      {showOfferModal && selectedOffer && (
        <div className="installment-modal-overlay" onClick={closeOfferModal}>
          <div className="installment-offer-modal" onClick={(e) => e.stopPropagation()}>
            <div className="installment-offer-modal-header">
              <h3>Спецпредложение</h3>
              <button className="installment-modal-close" onClick={closeOfferModal}>
                <FaTimes />
              </button>
            </div>
            
            <div className="installment-offer-modal-content">
              <div className="installment-offer-modal-image">
                {selectedOffer.image ? (
                  <img src={selectedOffer.image} alt={selectedOffer.name} />
                ) : (
                  <div className="installment-car-placeholder">
                    <FaCar />
                  </div>
                )}
                <div className="installment-offer-modal-badge">
                  <FaGift />
                  <span>{selectedOffer.specialCondition}</span>
                </div>
              </div>
              
              <div className="installment-offer-modal-info">
                <h2>{selectedOffer.name}</h2>
                <div className="installment-offer-modal-price">
                  <span className="installment-modal-full-price">
                    {formatNumber(selectedOffer.price)} сом
                  </span>
                  <span className="installment-modal-monthly-price">
                    от {formatNumber(selectedOffer.monthlyPayment)} сом/мес.
                  </span>
                </div>
                
                <div className="installment-offer-details">
                  <div className="installment-offer-detail-item">
                    <FaPercent />
                    <span>Первый взнос: {selectedOffer.specialDownPayment || selectedOffer.downPayment || 0}%</span>
                  </div>
                  {selectedOffer.term && (
                    <div className="installment-offer-detail-item">
                      <FaCalendarAlt />
                      <span>Срок: {selectedOffer.term} месяцев</span>
                    </div>
                  )}
                  <div className="installment-offer-detail-item">
                    <FaCheckCircle />
                    <span>0% переплат и процентов</span>
                  </div>
                </div>
                
                <div className="installment-offer-description">
                  <h4>О предложении:</h4>
                  <p>
                    Эксклюзивное предложение с особыми условиями! {selectedOffer.specialCondition}. 
                    Не упустите возможность приобрести {selectedOffer.name} на выгодных условиях.
                  </p>
                </div>
                
                {showOfferSuccess ? (
                  <div className="installment-offer-success">
                    <FaCheckCircle className="installment-success-icon" />
                    <h3>Ваша заявка успешно отправлена!</h3>
                    <p>Мы свяжемся с вами в ближайшее время для уточнения деталей</p>
                  </div>
                ) : (
                  <form className="installment-offer-form" onSubmit={handleOfferFormSubmit}>
                    <h4>Оставьте заявку на спецпредложение:</h4>
                    
                    <div className="installment-offer-form-group">
                      <input
                        type="text"
                        name="name"
                        placeholder="Ваше имя *"
                        value={offerForm.name}
                        onChange={handleOfferFormChange}
                        className={offerFormErrors.name ? 'error' : ''}
                      />
                      {offerFormErrors.name && (
                        <span className="installment-form-error">{offerFormErrors.name}</span>
                      )}
                    </div>
                    
                    <div className="installment-offer-form-group">
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Телефон *"
                        value={offerForm.phone}
                        onChange={handleOfferFormChange}
                        className={offerFormErrors.phone ? 'error' : ''}
                      />
                      {offerFormErrors.phone && (
                        <span className="installment-form-error">{offerFormErrors.phone}</span>
                      )}
                    </div>
                    
                    <div className="installment-offer-form-group">
                      <input
                        type="email"
                        name="email"
                        placeholder="Email *"
                        value={offerForm.email}
                        onChange={handleOfferFormChange}
                        className={offerFormErrors.email ? 'error' : ''}
                      />
                      {offerFormErrors.email && (
                        <span className="installment-form-error">{offerFormErrors.email}</span>
                      )}
                    </div>
                    
                    <div className="installment-offer-form-buttons">
                      <button type="button" className="installment-btn installment-btn-outline" onClick={closeOfferModal}>
                        Закрыть
                      </button>
                      <button type="submit" className="installment-btn installment-btn-primary">
                        Отправить заявку
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InstallmentPage;
