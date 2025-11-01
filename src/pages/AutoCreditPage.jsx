import React, { useState, useEffect, useCallback } from 'react';
import { 
  FaChartLine, 
  FaClock, 
  FaCreditCard, 
  FaShieldAlt, 
  FaCar, 
  FaCalculator,
  FaChevronDown,
  FaChevronUp,
  FaCheckCircle,
  FaStar,
  FaArrowRight,
  FaPercent,
  FaHandshake
} from 'react-icons/fa';
import Breadcrumbs from '../components/Breadcrumbs/Breadcrumbs';
import './AutoCreditPage.css';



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

const AutoCreditPage = () => {
  const [calculatorData, setCalculatorData] = useState({
    carPrice: 1500000,
    downPayment: 300000,
    loanTerm: 36,
    interestRate: 12.5
  });
  
  const [calculatorResults, setCalculatorResults] = useState({
    monthlyPayment: 0,
    totalOverpayment: 0,
    totalAmount: 0
  });

  const [activeAccordion, setActiveAccordion] = useState(null);
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [applicationForm, setApplicationForm] = useState({
    name: '',
    phone: '',
    carBrand: '',
    downPayment: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);
  const [showAllCars, setShowAllCars] = useState(false);
  const [selectedCar, setSelectedCar] = useState(null);
  const [showCarModal, setShowCarModal] = useState(false);
  const [showCreditModal, setShowCreditModal] = useState(false);

  const calculateCredit = useCallback(() => {
    const { carPrice, downPayment, loanTerm, interestRate } = calculatorData;
    const loanAmount = carPrice - downPayment;
    const monthlyRate = interestRate / 100 / 12;
    
    if (loanAmount <= 0) {
      setCalculatorResults({ monthlyPayment: 0, totalOverpayment: 0, totalAmount: downPayment });
      return;
    }

    const monthlyPayment = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, loanTerm)) / 
                          (Math.pow(1 + monthlyRate, loanTerm) - 1);
    
    const totalAmount = monthlyPayment * loanTerm + downPayment;
    const totalOverpayment = totalAmount - carPrice;

    setCalculatorResults({
      monthlyPayment: Math.round(monthlyPayment),
      totalOverpayment: Math.round(totalOverpayment),
      totalAmount: Math.round(totalAmount)
    });
  }, [calculatorData]);

  // Credit calculation
  useEffect(() => {
    calculateCredit();
  }, [calculateCredit]);

  const advantages = [
    {
      icon: <FaChartLine />,
      title: 'Низкая процентная ставка',
      description: 'От 6,9% годовых для надежных заемщиков'
    },
    {
      icon: <FaClock />,
      title: 'Одобрение в день обращения',
      description: 'Быстрое рассмотрение заявки за 30 минут'
    },
    {
      icon: <FaCreditCard />,
      title: 'Рассрочка и лизинг',
      description: 'Гибкие условия оплаты под ваши возможности'
    },
    {
      icon: <FaShieldAlt />,
      title: 'Поддержка клиентов 24/7',
      description: 'Круглосуточная помощь и консультации'
    },
    {
      icon: <FaCar />,
      title: 'Автомобиль сразу в день сделки',
      description: 'Получите ключи от машины в день оформления'
    },
    {
      icon: <FaHandshake />,
      title: 'Прозрачные условия',
      description: 'Никаких скрытых комиссий и доплат'
    }
  ];

  const popularCars = [
    {
      id: 1,
      name: 'Toyota Camry 2022',
      price: 2500000,
      monthlyPayment: 45000,
      image: TayotaCamry,
      year: 2022,
      mileage: 15000,
      engine: '2.5L',
      transmission: 'Автомат',
      fuel: 'Бензин',
      description: 'Надежный седан бизнес-класса с отличной репутацией'
    },
    {
      id: 2,
      name: 'BMW X5 2021',
      price: 4200000,
      monthlyPayment: 75000,
      image: BMWX5,
      year: 2021,
      mileage: 25000,
      engine: '3.0L',
      transmission: 'Автомат',
      fuel: 'Бензин',
      description: 'Премиальный кроссовер с превосходными характеристиками'
    },
    {
      id: 3,
      name: 'Mercedes B-Class 2022',
      price: 3800000,
      monthlyPayment: 68000,
      image: MercedesB,
      year: 2022,
      mileage: 12000,
      engine: '2.0L',
      transmission: 'Автомат',
      fuel: 'Бензин',
      description: 'Элегантный седан с передовыми технологиями'
    },
    {
      id: 4,
      name: 'Audi A4 2021',
      price: 3200000,
      monthlyPayment: 57000,
      image: AudiA4,
      year: 2021,
      mileage: 18000,
      engine: '2.0L',
      transmission: 'Автомат',
      fuel: 'Бензин',
      description: 'Спортивный седан с динамичным дизайном'
    },
    {
      id: 5,
      name: 'Lexus RX 2022',
      price: 4500000,
      monthlyPayment: 80000,
      image: LexusRX,
      year: 2022,
      mileage: 8000,
      engine: '3.5L',
      transmission: 'Автомат',
      fuel: 'Гибрид',
      description: 'Роскошный кроссовер с гибридной силовой установкой'
    },
    {
      id: 6,
      name: 'Volkswagen Polo 2021',
      price: 2200000,
      monthlyPayment: 39000,
      image: VolkswagenPolo,
      year: 2021,
      mileage: 22000,
      engine: '1.8L',
      transmission: 'Автомат',
      fuel: 'Бензин',
      description: 'Практичный семейный седан с просторным салоном'
    },
    {
      id: 7,
      name: 'Hyundai Solaris 2022',
      price: 2800000,
      monthlyPayment: 50000,
      image: HyundaiSolaris,
      year: 2022,
      mileage: 5000,
      engine: '2.0L',
      transmission: 'Автомат',
      fuel: 'Бензин',
      description: 'Современный кроссовер с богатой комплектацией'
    },
    {
      id: 8,
      name: 'Mazda CX-5 2021',
      price: 2600000,
      monthlyPayment: 46000,
      image: MazdaCX5,
      year: 2021,
      mileage: 16000,
      engine: '2.5L',
      transmission: 'Автомат',
      fuel: 'Бензин',
      description: 'Стильный кроссовер с отличной управляемостью'
    },
    {
      id: 9,
      name: 'Kia Rio 2022',
      price: 2400000,
      monthlyPayment: 43000,
      image: KiaRio,
      year: 2022,
      mileage: 7000,
      engine: '2.0L',
      transmission: 'Автомат',
      fuel: 'Бензин',
      description: 'Надежный кроссовер с современным дизайном'
    }
  ];

  const creditPrograms = [
    {
      name: 'Стандартная программа',
      rate: '12,5%',
      term: 'до 84 мес.',
      downPayment: 'от 15%',
      features: ['Для всех категорий авто', 'Стандартные условия', 'Быстрое оформление']
    },
    {
      name: 'Льготная программа',
      rate: '6,9%',
      term: 'до 60 мес.',
      downPayment: 'от 30%',
      features: ['Для новых авто', 'Пониженная ставка', 'Первоначальный взнос выше']
    },
    {
      name: 'Программа "Трейд-ин"',
      rate: '10,5%',
      term: 'до 72 мес.',
      downPayment: 'от 0%',
      features: ['Зачет старого авто', 'Без первого взноса', 'Упрощенное оформление']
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
      title: 'Рассчитываете платеж',
      description: 'Воспользуйтесь онлайн-калькулятором для расчета'
    },
    {
      number: '3',
      title: 'Подаете онлайн-заявку',
      description: 'Заполните простую форму заявки на сайте'
    },
    {
      number: '4',
      title: 'Получаете одобрение',
      description: 'Получите одобрение и забирайте машину'
    }
  ];

  const reviews = [
    {
      name: 'Алексей М.',
      rating: 5,
      text: 'Купил BMW X5, одобрили кредит за 40 минут, платёж оказался ниже, чем ожидал. Отличный сервис!',
      date: '15 августа 2024'
    },
    {
      name: 'Мария К.',
      rating: 5,
      text: 'Очень довольна покупкой Toyota Camry в кредит. Менеджеры помогли выбрать оптимальную программу.',
      date: '8 августа 2024'
    },
    {
      name: 'Дмитрий П.',
      rating: 5,
      text: 'Воспользовался программой трейд-ин. Старую машину зачли по хорошей цене, новую получил в тот же день.',
      date: '25 июля 2024'
    }
  ];

  const faqData = [
    {
      question: 'Какие документы нужны для оформления автокредита?',
      answer: 'Для оформления автокредита необходимы: паспорт, водительские права, справка о доходах (2-НДФЛ или справка по форме банка), трудовая книжка или трудовой договор.'
    },
    {
      question: 'Можно ли оформить кредит без справки о доходах?',
      answer: 'Да, у нас есть программы кредитования без справки о доходах. В этом случае ставка может быть немного выше, а первоначальный взнос больше.'
    },
    {
      question: 'Есть ли возможность досрочного погашения?',
      answer: 'Конечно! Вы можете досрочно погасить кредит полностью или частично в любое время без комиссий и штрафов.'
    },
    {
      question: 'Чем автокредит отличается от лизинга?',
      answer: 'При автокредите вы сразу становитесь собственником автомобиля. При лизинге автомобиль остается в собственности лизинговой компании до полной выплаты.'
    },
    {
      question: 'Какой максимальный срок кредитования?',
      answer: 'Максимальный срок автокредита составляет 84 месяца (7 лет). Чем больше срок, тем меньше ежемесячный платеж, но больше переплата.'
    }
  ];

  const bankPartners = [
    'Сбербанк', 'ВТБ', 'Альфа-Банк', 'Тинькофф', 'Газпромбанк', 'Россельхозбанк'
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
      setApplicationForm({ name: '', phone: '', carBrand: '', downPayment: '' });
    }, 3000);
  };

  const formatNumber = (num) => {
    return new Intl.NumberFormat('ru-RU').format(num);
  };

  const openCarModal = (car) => {
    setSelectedCar(car);
    setShowCarModal(true);
  };

  const openCreditModal = (car) => {
    setSelectedCar(car);
    setShowCreditModal(true);
  };

  const closeCarModal = () => {
    setShowCarModal(false);
    setSelectedCar(null);
  };

  const closeCreditModal = () => {
    setShowCreditModal(false);
    setSelectedCar(null);
  };

  const displayedCars = showAllCars ? popularCars : popularCars.slice(0, 6);

  return (
    <div className="auto-credit-page">
      <Breadcrumbs />

      {/* Hero Section */}
      <section className="auto-credit-hero">
        <div className="auto-credit-container">
          <div className="auto-credit-hero-content">
            <h1 className="auto-credit-title">Автокредит в ABC AUTO</h1>
            <p className="auto-credit-subtitle">
              Простое оформление, прозрачные условия, лучшие банки-партнеры
            </p>
            <div className="auto-credit-hero-features">
              <div className="auto-credit-feature">
                <FaPercent />
                <span>Ставка от 6,9%</span>
              </div>
              <div className="auto-credit-feature">
                <FaClock />
                <span>Одобрение от 30 минут</span>
              </div>
            </div>
            <div className="auto-credit-hero-buttons">
              <button 
                className="auto-credit-btn auto-credit-btn-primary"
                onClick={() => document.getElementById('calculator').scrollIntoView({ behavior: 'smooth' })}
              >
                <FaCalculator />
                Рассчитать платеж
              </button>
              <button 
                className="auto-credit-btn auto-credit-btn-secondary"
                onClick={() => setShowApplicationModal(true)}
              >
                Оставить заявку
              </button>
            </div>
          </div>
          <div className="auto-credit-hero-image">
            <div className="auto-credit-car-placeholder">
              <FaCar />
            </div>
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="auto-credit-advantages">
        <div className="auto-credit-container">
          <h2 className="auto-credit-section-title">Почему автокредит у нас</h2>
          <div className="auto-credit-advantages-grid">
            {advantages.map((advantage, index) => (
              <div key={index} className="auto-credit-advantage-card">
                <div className="auto-credit-advantage-icon">
                  {advantage.icon}
                </div>
                <h3 className="auto-credit-advantage-title">{advantage.title}</h3>
                <p className="auto-credit-advantage-description">{advantage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section id="calculator" className="auto-credit-calculator">
        <div className="auto-credit-container">
          <h2 className="auto-credit-section-title">Онлайн-калькулятор автокредита</h2>
          <div className="auto-credit-calculator-wrapper">
            <div className="auto-credit-calculator-inputs">
              <div className="auto-credit-input-group">
                <label>Стоимость автомобиля</label>
                <input
                  type="number"
                  value={calculatorData.carPrice}
                  onChange={(e) => handleCalculatorChange('carPrice', parseInt(e.target.value) || 0)}
                  min="100000"
                  max="10000000"
                />
                <span className="auto-credit-currency">сом</span>
              </div>

              <div className="auto-credit-input-group">
                <label>Первоначальный взнос: {Math.round((calculatorData.downPayment / calculatorData.carPrice) * 100)}%</label>
                <input
                  type="range"
                  min={calculatorData.carPrice * 0.1}
                  max={calculatorData.carPrice * 0.8}
                  value={calculatorData.downPayment}
                  onChange={(e) => handleCalculatorChange('downPayment', parseInt(e.target.value))}
                  className="auto-credit-slider"
                />
                <div className="auto-credit-slider-values">
                  <span>{formatNumber(calculatorData.downPayment)} сом</span>
                </div>
              </div>

              <div className="auto-credit-input-group">
                <label>Срок кредита</label>
                <select
                  value={calculatorData.loanTerm}
                  onChange={(e) => handleCalculatorChange('loanTerm', parseInt(e.target.value))}
                >
                  <option value={12}>12 месяцев</option>
                  <option value={24}>24 месяца</option>
                  <option value={36}>36 месяцев</option>
                  <option value={48}>48 месяцев</option>
                  <option value={60}>60 месяцев</option>
                  <option value={72}>72 месяца</option>
                  <option value={84}>84 месяца</option>
                </select>
              </div>

              <div className="auto-credit-input-group">
                <label>Процентная ставка</label>
                <input
                  type="number"
                  value={calculatorData.interestRate}
                  onChange={(e) => handleCalculatorChange('interestRate', parseFloat(e.target.value) || 0)}
                  min="6.9"
                  max="25"
                  step="0.1"
                />
                <span className="auto-credit-currency">%</span>
              </div>
            </div>

            <div className="auto-credit-calculator-results">
              <h3>Результат расчета</h3>
              <div className="auto-credit-result-item">
                <span>Ежемесячный платеж:</span>
                <strong>{formatNumber(calculatorResults.monthlyPayment)} сом</strong>
              </div>
              <div className="auto-credit-result-item">
                <span>Общая переплата:</span>
                <strong>{formatNumber(calculatorResults.totalOverpayment)} сом</strong>
              </div>
              <div className="auto-credit-result-item">
                <span>Общая сумма:</span>
                <strong>{formatNumber(calculatorResults.totalAmount)} сом</strong>
              </div>
              <button 
                className="auto-credit-btn auto-credit-btn-primary"
                onClick={() => setShowApplicationModal(true)}
              >
                Подать заявку на этих условиях
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Cars Section */}
      <section className="auto-credit-popular-cars">
        <div className="auto-credit-container">
          <h2 className="auto-credit-section-title">Популярные авто в кредит</h2>
          <div className="auto-credit-cars-grid">
            {displayedCars.map((car) => (
              <div key={car.id} className="auto-credit-car-card">
                <div className="auto-credit-car-image">
                  {car.image ? (
                    <img src={car.image} alt={car.name} className="auto-credit-car-img" />
                  ) : (
                    <div className="auto-credit-car-placeholder">
                      <FaCar />
                    </div>
                  )}
                  <div className="auto-credit-credit-badge">
                    <FaCreditCard />
                    В кредит
                  </div>
                </div>
                <div className="auto-credit-car-info">
                  <h3>{car.name}</h3>
                  <div className="auto-credit-car-price">
                    <span className="auto-credit-full-price">{formatNumber(car.price)} сом</span>
                    <span className="auto-credit-monthly-price">от {formatNumber(car.monthlyPayment)} сом/мес.</span>
                  </div>
                  <div className="auto-credit-car-buttons">
                    <button 
                      className="auto-credit-btn auto-credit-btn-outline"
                      onClick={() => openCarModal(car)}
                    >
                      Подробнее
                    </button>
                    <button 
                      className="auto-credit-btn auto-credit-btn-primary"
                      onClick={() => openCreditModal(car)}
                    >
                      Купить в кредит
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {!showAllCars && popularCars.length > 6 && (
            <div className="auto-credit-show-more">
              <button 
                className="auto-credit-btn auto-credit-btn-secondary"
                onClick={() => setShowAllCars(true)}
              >
                Посмотреть ещё ({popularCars.length - 6} авто)
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Bank Partners Section */}
      <section className="auto-credit-partners">
        <div className="auto-credit-container">
          <h2 className="auto-credit-section-title">Наши банки-партнеры</h2>
          <p className="auto-credit-partners-text">
            Мы работаем только с надежными финансовыми организациями
          </p>
          <div className="auto-credit-partners-grid">
            {bankPartners.map((bank, index) => (
              <div key={index} className="auto-credit-partner-card">
                <div className="auto-credit-partner-logo">
                  {bank}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Steps Section */}
      <section className="auto-credit-process">
        <div className="auto-credit-container">
          <h2 className="auto-credit-section-title">Как оформить автокредит</h2>
          <div className="auto-credit-steps">
            {steps.map((step, index) => (
              <div key={index} className="auto-credit-step">
                <div className="auto-credit-step-number">{step.number}</div>
                <div className="auto-credit-step-content">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="auto-credit-step-arrow">
                    <FaArrowRight />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credit Programs Section */}
      <section className="auto-credit-programs">
        <div className="auto-credit-container">
          <h2 className="auto-credit-section-title">Кредитные программы</h2>
          <div className="auto-credit-programs-table">
            <div className="auto-credit-programs-header">
              <div>Программа</div>
              <div>Ставка</div>
              <div>Срок</div>
              <div>Мин. взнос</div>
              <div>Особенности</div>
              <div>Действие</div>
            </div>
            {creditPrograms.map((program, index) => (
              <div key={index} className="auto-credit-program-row">
                <div className="auto-credit-program-name">{program.name}</div>
                <div className="auto-credit-program-rate">{program.rate}</div>
                <div className="auto-credit-program-term">{program.term}</div>
                <div className="auto-credit-program-down">{program.downPayment}</div>
                <div className="auto-credit-program-features">
                  {program.features.map((feature, idx) => (
                    <span key={idx} className="auto-credit-feature-tag">{feature}</span>
                  ))}
                </div>
                <div className="auto-credit-program-action">
                  <button className="auto-credit-btn auto-credit-btn-primary">Выбрать</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="auto-credit-reviews">
        <div className="auto-credit-container">
          <h2 className="auto-credit-section-title">Отзывы клиентов</h2>
          <div className="auto-credit-reviews-grid">
            {reviews.map((review, index) => (
              <div key={index} className="auto-credit-review-card">
                <div className="auto-credit-review-header">
                  <div className="auto-credit-review-avatar">
                    {review.name.charAt(0)}
                  </div>
                  <div className="auto-credit-review-info">
                    <h4>{review.name}</h4>
                    <div className="auto-credit-review-rating">
                      {[...Array(review.rating)].map((_, i) => (
                        <FaStar key={i} />
                      ))}
                    </div>
                    <span className="auto-credit-review-date">{review.date}</span>
                  </div>
                </div>
                <p className="auto-credit-review-text">{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="auto-credit-faq">
        <div className="auto-credit-container">
          <h2 className="auto-credit-section-title">Часто задаваемые вопросы</h2>
          <div className="auto-credit-faq-list">
            {faqData.map((faq, index) => (
              <div key={index} className="auto-credit-faq-item">
                <div 
                  className="auto-credit-faq-question"
                  onClick={() => toggleAccordion(index)}
                >
                  <h3>{faq.question}</h3>
                  {activeAccordion === index ? <FaChevronUp /> : <FaChevronDown />}
                </div>
                {activeAccordion === index && (
                  <div className="auto-credit-faq-answer">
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
        <div className="auto-credit-modal-overlay">
          <div className="auto-credit-modal">
            <div className="auto-credit-modal-header">
              <h3>Подать онлайн-заявку</h3>
              <button 
                className="auto-credit-modal-close"
                onClick={() => setShowApplicationModal(false)}
              >
                ×
              </button>
            </div>
            
            {showSuccess ? (
              <div className="auto-credit-success-message">
                <FaCheckCircle className="auto-credit-success-icon" />
                <h3>Заявка отправлена!</h3>
                <p>Мы свяжемся с вами в ближайшее время</p>
              </div>
            ) : (
              <form className="auto-credit-modal-form" onSubmit={handleApplicationSubmit}>
                <div className="auto-credit-form-group">
                  <input
                    type="text"
                    name="name"
                    placeholder="Ваше имя *"
                    value={applicationForm.name}
                    onChange={handleApplicationChange}
                    required
                  />
                </div>
                <div className="auto-credit-form-group">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Телефон *"
                    value={applicationForm.phone}
                    onChange={handleApplicationChange}
                    required
                  />
                </div>
                <div className="auto-credit-form-group">
                  <input
                    type="text"
                    name="carBrand"
                    placeholder="Желаемая марка/модель"
                    value={applicationForm.carBrand}
                    onChange={handleApplicationChange}
                  />
                </div>
                <div className="auto-credit-form-group">
                  <input
                    type="text"
                    name="downPayment"
                    placeholder="Первоначальный взнос"
                    value={applicationForm.downPayment}
                    onChange={handleApplicationChange}
                  />
                </div>
                <button type="submit" className="auto-credit-btn auto-credit-btn-primary">
                  Отправить заявку
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Car Details Modal */}
      {showCarModal && selectedCar && (
        <div className="auto-credit-modal-overlay" onClick={closeCarModal}>
          <div className="auto-credit-car-modal" onClick={(e) => e.stopPropagation()}>
            <div className="auto-credit-modal-header">
              <h3>{selectedCar.name}</h3>
              <button className="auto-credit-modal-close" onClick={closeCarModal}>
                ×
              </button>
            </div>
            <div className="auto-credit-modal-content">
              <div className="auto-credit-modal-image">
                <img src={selectedCar.image} alt={selectedCar.name} />
              </div>
              <div className="auto-credit-modal-info">
                <div className="auto-credit-modal-price">
                  {formatNumber(selectedCar.price)} сом
                </div>
                <div className="auto-credit-modal-monthly">
                  от {formatNumber(selectedCar.monthlyPayment)} сом/мес.
                </div>
                <div className="auto-credit-modal-specs">
                  <div className="auto-credit-spec-item">
                    <span>Год выпуска:</span>
                    <strong>{selectedCar.year}</strong>
                  </div>
                  <div className="auto-credit-spec-item">
                    <span>Пробег:</span>
                    <strong>{formatNumber(selectedCar.mileage)} км</strong>
                  </div>
                  <div className="auto-credit-spec-item">
                    <span>Двигатель:</span>
                    <strong>{selectedCar.engine}</strong>
                  </div>
                  <div className="auto-credit-spec-item">
                    <span>Коробка:</span>
                    <strong>{selectedCar.transmission}</strong>
                  </div>
                  <div className="auto-credit-spec-item">
                    <span>Топливо:</span>
                    <strong>{selectedCar.fuel}</strong>
                  </div>
                </div>
                <p className="auto-credit-modal-description">
                  {selectedCar.description}
                </p>
                <div className="auto-credit-modal-buttons">
                  <button 
                    className="auto-credit-btn auto-credit-btn-primary"
                    onClick={() => {
                      closeCarModal();
                      openCreditModal(selectedCar);
                    }}
                  >
                    <FaCreditCard /> Купить в кредит
                  </button>
                  <button 
                    className="auto-credit-btn auto-credit-btn-outline"
                    onClick={closeCarModal}
                  >
                    Закрыть
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Credit Modal */}
      {showCreditModal && selectedCar && (
        <div className="auto-credit-modal-overlay" onClick={closeCreditModal}>
          <div className="auto-credit-credit-modal" onClick={(e) => e.stopPropagation()}>
            <div className="auto-credit-modal-header">
              <h3>Оформить кредит на {selectedCar.name}</h3>
              <button className="auto-credit-modal-close" onClick={closeCreditModal}>
                ×
              </button>
            </div>
            <div className="auto-credit-modal-content">
              <div className="auto-credit-modal-image">
                <img src={selectedCar.image} alt={selectedCar.name} />
                <div className="auto-credit-modal-badge">
                  <FaCreditCard /> В кредит
                </div>
              </div>
              <div className="auto-credit-modal-info">
                <h4>Условия автокредита</h4>
                <div className="auto-credit-conditions">
                  <div className="auto-credit-condition-item">
                    <FaPercent className="auto-credit-condition-icon" />
                    <div>
                      <span>Процентная ставка</span>
                      <strong>от 6,9% годовых</strong>
                    </div>
                  </div>
                  <div className="auto-credit-condition-item">
                    <FaClock className="auto-credit-condition-icon" />
                    <div>
                      <span>Срок кредита</span>
                      <strong>до 84 месяцев</strong>
                    </div>
                  </div>
                  <div className="auto-credit-condition-item">
                    <FaCreditCard className="auto-credit-condition-icon" />
                    <div>
                      <span>Первый взнос</span>
                      <strong>от 15%</strong>
                    </div>
                  </div>
                </div>
                <div className="auto-credit-payment-info">
                  <div className="auto-credit-payment-item">
                    <span>Стоимость автомобиля:</span>
                    <strong>{formatNumber(selectedCar.price)} сом</strong>
                  </div>
                  <div className="auto-credit-payment-item">
                    <span>Ежемесячный платеж:</span>
                    <strong>от {formatNumber(selectedCar.monthlyPayment)} сом</strong>
                  </div>
                </div>
                <div className="auto-credit-modal-buttons">
                  <button 
                    className="auto-credit-btn auto-credit-btn-primary"
                    onClick={() => {
                      closeCreditModal();
                      setApplicationForm(prev => ({ ...prev, carBrand: selectedCar.name }));
                      setShowApplicationModal(true);
                    }}
                  >
                    <FaHandshake /> Оформить кредит
                  </button>
                  <button 
                    className="auto-credit-btn auto-credit-btn-outline"
                    onClick={closeCreditModal}
                  >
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
};

export default AutoCreditPage;
