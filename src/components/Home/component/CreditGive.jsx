import React, { useMemo, useState, useEffect } from 'react';
import { FaUser, FaPhone, FaEnvelope } from 'react-icons/fa';
import './../styles/CreditGive.css';

export default function CreditGive() {
  const [loanAmount, setLoanAmount] = useState(0);
  const [loanTerm, setLoanTerm] = useState(6);
  const [downPayment, setDownPayment] = useState(0);
  const [interestRate, setInterestRate] = useState(14);

  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [trim, setTrim] = useState('');

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [isCalculating, setIsCalculating] = useState(false);
  const [savedCalculations, setSavedCalculations] = useState([]);
  const [showComparison, setShowComparison] = useState(false);

  // Validation states
  const [errors, setErrors] = useState({});
  const [showNotification, setShowNotification] = useState(false);

  // Новые состояния для дополнительных функций
  const [selectedBank, setSelectedBank] = useState('');
  const [insurance, setInsurance] = useState(false);
  const [insuranceCost, setInsuranceCost] = useState(0);
  const [showPaymentSchedule, setShowPaymentSchedule] = useState(false);
  const [earlyPayment, setEarlyPayment] = useState(0);
  const [showEarlyPayment, setShowEarlyPayment] = useState(false);
  const [monthlyIncome, setMonthlyIncome] = useState(100000);
  const [employmentType, setEmploymentType] = useState('');
  const [creditHistory, setCreditHistory] = useState('good');

  // Состояние для показа персонализированных рекомендаций
  const [showRecommendations, setShowRecommendations] = useState(false);

  // Состояния для модальных окон
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showEarlyPaymentModal, setShowEarlyPaymentModal] = useState(false);

  // Validation functions
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateName = (name) => {
    return name.trim().length >= 2 && /^[а-яёА-ЯЁa-zA-Z\s]+$/.test(name);
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^[\+]?[7-8]?[\s\-]?\(?[489][0-9]{2}\)?[\s\-]?[0-9]{3}[\s\-]?[0-9]{2}[\s\-]?[0-9]{2}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!validateName(name)) {
      newErrors.name = 'Введите корректное имя (минимум 2 символа, только буквы)';
    }

    if (!validatePhone(phone)) {
      newErrors.phone = 'Введите корректный номер телефона';
    }

    if (!validateEmail(email)) {
      newErrors.email = 'Введите корректный email адрес';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const showSuccessNotification = () => {
    setShowNotification(true);
    setTimeout(() => {
      setShowNotification(false);
    }, 5000);
  };

  // Банки с их условиями
  const banks = [
    { 
      id: 'sberbank', 
      name: 'Сбербанк', 
      rate: 12.9, 
      minAmount: 100000, 
      maxAmount: 5000000,
      features: ['Быстрое одобрение', 'Льготные программы']
    },
    { 
      id: 'vtb', 
      name: 'ВТБ', 
      rate: 13.5, 
      minAmount: 150000, 
      maxAmount: 4000000,
      features: ['Без справки о доходах', 'Онлайн оформление']
    },
    { 
      id: 'alfabank', 
      name: 'Альфа-Банк', 
      rate: 14.0, 
      minAmount: 200000, 
      maxAmount: 3000000,
      features: ['100 дней без %', 'Кэшбэк программа']
    },
    { 
      id: 'tinkoff', 
      name: 'Тинькофф', 
      rate: 13.8, 
      minAmount: 300000, 
      maxAmount: 6000000,
      features: ['Мобильное приложение', 'Персональный менеджер']
    },
    { 
      id: 'gazprom', 
      name: 'Газпромбанк', 
      rate: 14.5, 
      minAmount: 250000, 
      maxAmount: 4500000,
      features: ['Корпоративные скидки', 'Гибкие условия']
    }
  ];

  // Функция для расчета страхования
  const calculateInsurance = () => {
    if (!insurance) return 0;
    return Math.round(loanAmount * 0.05); // 5% от суммы кредита
  };

  // Функция для расчета досрочного погашения
  const calculateEarlyPayment = (paymentAmount) => {
    if (paymentAmount <= 0) return { newTerm: loanTerm, savedInterest: 0 };
    
    const remainingPrincipal = creditPrincipal - paymentAmount;
    if (remainingPrincipal <= 0) return { newTerm: 0, savedInterest: calculateOverpayment() };
    
    const r = interestRate / 100 / 12;
    const newTerm = Math.ceil(Math.log(1 + (remainingPrincipal * r) / monthlyPayment) / Math.log(1 + r));
    const oldTotalPayment = monthlyPayment * loanTerm;
    const newTotalPayment = monthlyPayment * newTerm + paymentAmount;
    const savedInterest = oldTotalPayment - newTotalPayment;
    
    return { newTerm: Math.max(0, newTerm), savedInterest: Math.max(0, savedInterest) };
  };

  // Функция для генерации графика платежей
  const generatePaymentSchedule = () => {
    const schedule = [];
    let remainingPrincipal = creditPrincipal;
    const monthlyRate = interestRate / 100 / 12;
    
    for (let month = 1; month <= loanTerm; month++) {
      const interestPayment = remainingPrincipal * monthlyRate;
      const principalPayment = monthlyPayment - interestPayment;
      remainingPrincipal -= principalPayment;
      
      schedule.push({
        month,
        payment: monthlyPayment,
        principal: principalPayment,
        interest: interestPayment,
        remaining: Math.max(0, remainingPrincipal)
      });
      
      if (remainingPrincipal <= 0) break;
    }
    
    return schedule;
  };

  // Улучшенная функция проверки кредитоспособности
  const checkCreditworthiness = () => {
    const debtRatio = monthlyPayment / monthlyIncome;
    let score = 100;
    
    // Снижаем балл в зависимости от долговой нагрузки
    if (debtRatio > 0.5) score -= 40;
    else if (debtRatio > 0.3) score -= 20;
    
    // Учитываем кредитную историю
    if (creditHistory === 'bad') score -= 30;
    else if (creditHistory === 'average') score -= 15;
    
    // Учитываем тип занятости
    if (employmentType === 'unemployed') score -= 50;
    else if (employmentType === 'freelancer') score -= 20;
    
    if (score >= 80) {
      return { status: 'excellent', message: 'Отличная кредитоспособность', score };
    } else if (score >= 60) {
      return { status: 'good', message: 'Хорошая кредитоспособность', score };
    } else if (score >= 40) {
      return { status: 'average', message: 'Средняя кредитоспособность', score };
    } else {
      return { status: 'poor', message: 'Низкая кредитоспособность', score };
    }
  };

  // Функция для получения персонализированных рекомендаций
  const getPersonalizedRecommendations = () => {
    const recommendations = [];
    const creditworthiness = checkCreditworthiness();
    
    if (downPayment < loanAmount * 0.2) {
      recommendations.push({
        type: 'warning',
        text: 'Увеличьте первоначальный взнос до 20% для лучших условий'
      });
    }
    
    if (loanTerm > 60) {
      recommendations.push({
        type: 'info',
        text: 'Долгосрочный кредит увеличивает переплату на ' + Math.round(calculateOverpayment() * 0.3).toLocaleString('ru-RU') + ' ₽'
      });
    }
    
    if (monthlyPayment > monthlyIncome * 0.4) {
      recommendations.push({
        type: 'error',
        text: 'Ежемесячный платеж превышает 40% от дохода. Рекомендуем увеличить срок кредита'
      });
    }
    
    if (creditworthiness.score < 60) {
      recommendations.push({
        type: 'warning',
        text: 'Рассмотрите возможность привлечения поручителя для улучшения условий'
      });
    }
    
    if (!insurance && loanAmount > 1000000) {
      recommendations.push({
        type: 'info',
        text: 'Рекомендуем оформить страхование для крупного кредита'
      });
    }
    
    return recommendations;
  };

  // Функция для переключения показа рекомендаций
  const toggleRecommendations = () => {
    setShowRecommendations(!showRecommendations);
  };

  // Функция для сохранения расчета
  const saveCalculation = () => {
    setShowSaveModal(true);
    window.dispatchEvent(new Event('modalOpen'));
  };

  // Функция для показа графика платежей

  // Функция для удаления сохраненного расчета
  const deleteCalculation = (id) => {
    setSavedCalculations(prev => prev.filter(calc => calc.id !== id));
  };

  // Функция для сравнения предложений
  const compareOffers = () => {
    setShowComparison(!showComparison);
  };

  // Функция для сброса формы
  const resetForm = () => {
    setLoanAmount(0);
    setLoanTerm(6);
    setDownPayment(0);
    setInterestRate(14);
    setBrand('');
    setModel('');
    setTrim('');
    setName('');
    setPhone('');
    setEmail('');
    setFormMessage('');
  };

  // Функция для форматирования телефона
  const formatPhone = (phone) => {
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length === 11) {
      return `+${cleanPhone[0]} (${cleanPhone.slice(1, 4)}) ${cleanPhone.slice(4, 7)}-${cleanPhone.slice(7, 9)}-${cleanPhone.slice(9)}`;
    }
    return phone;
  };

  // Функция для расчета эффективной процентной ставки
  const calculateEffectiveRate = () => {
    // Упрощенный расчет ЭПС
    const totalInterest = monthlyPayment * loanTerm - creditPrincipal;
    const effectiveRate = (totalInterest / creditPrincipal) * (12 / loanTerm) * 100;
    return Math.round(effectiveRate * 100) / 100;
  };

  // Функция для расчета переплаты
  const calculateOverpayment = () => {
    return monthlyPayment * loanTerm - creditPrincipal;
  };

  // Функция для получения рекомендаций по кредиту
  const getCreditRecommendations = () => {
    const recommendations = [];
    
    if (downPayment < loanAmount * 0.2) {
      recommendations.push('Рекомендуем увеличить первоначальный взнос до 20% для лучших условий');
    }
    
    if (loanTerm > 60) {
      recommendations.push('Долгосрочный кредит может увеличить общую переплату');
    }
    
    if (monthlyPayment > 50000) {
      recommendations.push('Высокий ежемесячный платеж, рассмотрите увеличение срока кредита');
    }
    
    return recommendations;
  };

  // Функция для проверки кредитоспособности
  const checkCreditworthinessOld = () => {
    // Упрощенная проверка
    const monthlyIncome = 100000; // Предполагаемый доход
    const debtRatio = monthlyPayment / monthlyIncome;
    
    if (debtRatio > 0.5) {
      return { status: 'high_risk', message: 'Высокий риск одобрения кредита' };
    } else if (debtRatio > 0.3) {
      return { status: 'medium_risk', message: 'Средний риск одобрения кредита' };
    } else {
      return { status: 'low_risk', message: 'Низкий риск одобрения кредита' };
    }
  };

  // Функция для получения специальных предложений
  const getSpecialOffers = () => {
    const offers = [];
    
    if (brand === 'Toyota' || brand === 'Honda') {
      offers.push('Специальная ставка 12% для японских автомобилей');
    }
    
    if (loanTerm >= 24) {
      offers.push('Скидка 0.5% при кредите от 24 месяцев');
    }
    
    if (downPayment >= loanAmount * 0.3) {
      offers.push('Бонусная программа для клиентов с высоким первоначальным взносом');
    }
    
    return offers;
  };

  // Генераторы моделей и комплектаций (для быстрого расширения справочника)
  const generateTrims = (prefix = 'Комплектация', count = 20) =>
    Array.from({ length: count }, (_, i) => `${prefix} ${i + 1}`);

  const generateModels = (modelPrefix = 'Модель', modelsCount = 25, trimsPerModel = 20) => {
    const result = {};
    for (let i = 1; i <= modelsCount; i += 1) {
      result[`${modelPrefix} ${i}`] = generateTrims('Стиль', trimsPerModel);
    }
    return result;
  };

  const generateBrand = (brandName = 'Demo Motors', modelPrefix = 'DM', modelsCount = 25, trimsPerModel = 20) => ({
    [brandName]: generateModels(modelPrefix, modelsCount, trimsPerModel)
  });

  const baseCatalog = {
    Skoda: {
      Octavia: ['Active', 'Ambition', 'Style'],
      Kodiaq: ['Ambition', 'Style']
    },
    Kia: {
      Rio: ['Classic', 'Comfort', 'Luxe'],
      Sportage: ['Comfort', 'Luxe', 'Premium']
    },
    Hyundai: {
      Solaris: ['Active', 'Comfort', 'Elegance'],
      Tucson: ['Family', 'Lifestyle', 'Prime']
    },
    Toyota: {
      Camry: ['Standard', 'Classic', 'Comfort', 'Luxe'],
      Corolla: ['Entry', 'Comfort', 'Prestige'],
      RAV4: ['Standard', 'Style', 'Prestige']
    },
    Volkswagen: {
      Polo: ['Origin', 'Respect', 'Status'],
      Tiguan: ['Respect', 'Status', 'R-Line'],
      Passat: ['Trendline', 'Comfortline', 'Highline']
    },
    BMW: {
      '3 Series': ['Base', 'Sport', 'M Sport'],
      '5 Series': ['Base', 'Luxury', 'M Sport'],
      X5: ['xLine', 'M Sport', 'M50']
    },
    'Mercedes-Benz': {
      'C-Class': ['Base', 'AMG Line', 'Premium'],
      'E-Class': ['Base', 'AMG Line', 'Premium'],
      GLC: ['Base', 'AMG Line', 'Premium']
    },
    Audi: {
      A4: ['Base', 'Design', 'S line'],
      A6: ['Base', 'Design', 'S line'],
      Q5: ['Base', 'Design', 'S line']
    },
    Ford: {
      Focus: ['Trend', 'Titanium', 'ST-Line'],
      Kuga: ['Trend', 'Titanium', 'ST-Line'],
      Mondeo: ['Trend', 'Titanium', 'Vignale']
    },
    Nissan: {
      Qashqai: ['XE', 'SE+', 'LE+'],
      'X-Trail': ['XE', 'SE+', 'LE+'],
      Almera: ['Welcome', 'Comfort', 'Tekna']
    },
    Renault: {
      Logan: ['Life', 'Drive', 'Style'],
      Duster: ['Life', 'Drive', 'Style'],
      Arkana: ['Life', 'Drive', 'Style']
    },
    Mazda: {
      'Mazda 3': ['Drive', 'Active', 'Supreme'],
      'Mazda 6': ['Drive', 'Active', 'Supreme'],
      'CX-5': ['Drive', 'Active', 'Supreme']
    },
    Subaru: {
      Forester: ['Base', 'Elegance', 'Premium'],
      Outback: ['Base', 'Elegance', 'Premium'],
      XV: ['Base', 'Elegance', 'Premium']
    },
    Mitsubishi: {
      Outlander: ['Inform', 'Invite', 'Intense'],
      ASX: ['Inform', 'Invite', 'Intense'],
      Lancer: ['Inform', 'Invite', 'Intense']
    },
    Peugeot: {
      '2008': ['Active', 'Allure', 'GT'],
      '3008': ['Active', 'Allure', 'GT'],
      '408': ['Active', 'Allure', 'GT']
    },
    Citroen: {
      C3: ['Feel', 'Shine', 'Exclusive'],
      C4: ['Feel', 'Shine', 'Exclusive'],
      'C5 Aircross': ['Feel', 'Shine', 'Exclusive']
    },
    Honda: {
      Civic: ['Elegance', 'Sport', 'Executive'],
      'CR-V': ['Elegance', 'Lifestyle', 'Executive'],
      Accord: ['Elegance', 'Sport', 'Executive']
    },
    Lexus: {
      ES: ['Comfort', 'Executive', 'Premium'],
      RX: ['Comfort', 'Executive', 'Premium'],
      NX: ['Comfort', 'Executive', 'Premium']
    },
    Volvo: {
      XC60: ['Momentum', 'Inscription', 'R-Design'],
      S60: ['Momentum', 'Inscription', 'R-Design'],
      XC90: ['Momentum', 'Inscription', 'R-Design']
    },
    Geely: {
      Coolray: ['Comfort', 'Luxury', 'Flagship'],
      'Atlas Pro': ['Comfort', 'Luxury', 'Flagship'],
      Tugella: ['Comfort', 'Luxury', 'Flagship']
    },
    Chery: {
      'Tiggo 4': ['Comfort', 'Luxe', 'Tech'],
      'Tiggo 7 Pro': ['Comfort', 'Luxe', 'Tech'],
      'Tiggo 8': ['Comfort', 'Luxe', 'Tech']
    },
    Haval: {
      Jolion: ['Comfort', 'Elite', 'Premium'],
      F7: ['Comfort', 'Elite', 'Premium'],
      H9: ['Comfort', 'Elite', 'Premium']
    },
    Lada: {
      Vesta: ['Classic', 'Comfort', 'Luxe'],
      Granta: ['Classic', 'Comfort', 'Luxe'],
      XRay: ['Classic', 'Comfort', 'Luxe']
    }
  };

  // Добавляем бренд с 25 моделями и 20 комплектациями у каждой модели
  const catalog = {
    ...baseCatalog,
    ...generateBrand('Generic Motors', 'GM Model', 25, 20)
  };

  const getBrands = (data) => Object.keys(data).sort();
  const getModels = (data, selectedBrand) => selectedBrand ? Object.keys(data[selectedBrand] || {}).sort() : [];
  const getTrims = (data, selectedBrand, selectedModel) => (selectedBrand && selectedModel) ? (data[selectedBrand][selectedModel] || []).slice().sort() : [];

  const availableBrands = getBrands(catalog);
  const availableModels = getModels(catalog, brand);
  const availableTrims = getTrims(catalog, brand, model);

  const sanitizedDownPayment = Math.max(0, Math.min(downPayment, loanAmount));
  const creditPrincipal = Math.max(loanAmount - sanitizedDownPayment, 0);

  const monthlyPayment = useMemo(() => {
    if (creditPrincipal <= 0 || loanTerm <= 0) return 0;
    const annualRate = interestRate / 100;
    const r = annualRate / 12;
    const n = loanTerm;
    const k = Math.pow(1 + r, n);
    return Math.round((creditPrincipal * r * k) / (k - 1));
  }, [creditPrincipal, loanTerm, interestRate]);

  const handleBrandChange = (e) => {
    setBrand(e.target.value);
    setModel('');
    setTrim('');
  };

  const handleModelChange = (e) => {
    setModel(e.target.value);
    setTrim('');
  };

  const handlePhoneChange = (e) => {
    const value = e.target.value;
    const cleaned = value.replace(/[^\d\s\-\+\(\)]/g, '');
    setPhone(cleaned);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setIsCalculating(true);
    
    setTimeout(() => {
      if (!validateForm()) {
        setIsCalculating(false);
        return;
      }

      const phoneClean = phone.replace(/\D/g, '');
      if (!name || phoneClean.length < 10) {
        setFormMessage('Проверьте имя и телефон');
        setIsCalculating(false);
        return;
      }

      const payload = {
        name,
        phone,
        email,
        brand,
        model,
        trim,
        loanAmount,
        downPayment: sanitizedDownPayment,
        loanTerm,
        creditPrincipal,
        monthlyPayment,
        interestRate
      };

      // Имитация отправки
      console.log('Credit form submitted', payload);
      setFormMessage('Заявка отправлена! Мы свяжемся с вами.');
      setIsCalculating(false);
      
      setTimeout(() => setFormMessage(''), 4000);
      showSuccessNotification();
    }, 1000);
  };

  // Сохранение расчетов в localStorage
  useEffect(() => {
    const saved = localStorage.getItem('savedCalculations');
    if (saved) {
      setSavedCalculations(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('savedCalculations', JSON.stringify(savedCalculations));
  }, [savedCalculations]);

  return (
    <div className="creditgive-section">
      <h2 className="creditgive-title">Заявка на автокредит</h2>

      <div className="creditgive-container">
        {/* Левая часть: калькулятор */}
        <div className="calculator-card">
          <div className="selectors-row">
            <select className="selector" value={brand} onChange={handleBrandChange}>
              <option value="">Марка</option>
              {availableBrands.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
            <select className="selector" value={model} onChange={handleModelChange} disabled={!brand}>
              <option value="">Модель</option>
              {availableModels.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
            <select className="selector" value={trim} onChange={(e)=>setTrim(e.target.value)} disabled={!model}>
              <option value="">Комплектация</option>
              {availableTrims.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div className="car-cover" aria-hidden="true" />

          <div className="slider-group">
            <div className="slider-header">
              <span className="slider-label">Сумма кредита, руб</span>
              <span className="slider-value">{loanAmount.toLocaleString('ru-RU')}</span>
            </div>
            <input
              className="slider"
              type="range"
              min="0"
              max="3000000"
              step="10000"
              value={loanAmount}
              onChange={(e) => setLoanAmount(Math.max(0, Number(e.target.value)))}
            />
            <div className="calculator-counters">
              <div className="counter">
                <div className="counter-value">{sanitizedDownPayment.toLocaleString('ru-RU')}</div>
                <div className="counter-caption">Первоначальный взнос</div>
              </div>
              <div className="counter">
                <div className="counter-value">{creditPrincipal.toLocaleString('ru-RU')}</div>
                <div className="counter-caption">Остаток по кредиту</div>
              </div>
            </div>
            <div className="downpayment-input">
              <label>Первоначальный взнос, руб</label>
              <input
                className="number-input"
                type="number"
                min="0"
                max={loanAmount}
                value={downPayment}
                onChange={(e) => setDownPayment(Math.max(0, Number(e.target.value)))}
              />
            </div>
          </div>

          <div className="slider-group">
            <div className="slider-header">
              <span className="slider-label">Срок кредита, мес.</span>
              <span className="slider-value">{loanTerm} мес.</span>
            </div>
            <input
              className="slider"
              type="range"
              min="6"
              max="84"
              step="6"
              value={loanTerm}
              onChange={(e) => setLoanTerm(Number(e.target.value))}
            />
            <div className="monthly-payment">Ежемесячный платёж: <b>{monthlyPayment.toLocaleString('ru-RU')} ₽</b></div>
          </div>

          <div className="slider-group">
            <div className="slider-header">
              <span className="slider-label">Процентная ставка, %</span>
              <span className="slider-value">{interestRate}%</span>
            </div>
            <input
              className="slider"
              type="range"
              min="8"
              max="25"
              step="0.5"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
            />
          </div>

          {/* Выбор банка */}
          <div className="bank-selection">
            <h4>Выберите банк:</h4>
            <select 
              className="bank-selector" 
              value={selectedBank} 
              onChange={(e) => {
                setSelectedBank(e.target.value);
                const bank = banks.find(b => b.id === e.target.value);
                if (bank) setInterestRate(bank.rate);
              }}
            >
              <option value="">Выберите банк</option>
              {banks.map(bank => (
                <option key={bank.id} value={bank.id}>
                  {bank.name} - {bank.rate}%
                </option>
              ))}
            </select>
            {selectedBank && (
              <div className="bank-info">
                {banks.find(b => b.id === selectedBank)?.features.map((feature, index) => (
                  <span key={index} className="bank-feature">✓ {feature}</span>
                ))}
              </div>
            )}
          </div>

          {/* Дополнительные параметры */}
          <div className="additional-params">
            <h4>Дополнительная информация:</h4>
            <div className="param-row">
              <label>Ежемесячный доход:</label>
              <input
                type="number"
                min="20000"
                max="1000000"
                step="5000"
                value={monthlyIncome}
                onChange={(e) => setMonthlyIncome(Math.max(0, Number(e.target.value)))}
                className="income-input"
              />
            </div>
            <div className="param-row">
              <label>Тип занятости:</label>
              <select 
                value={employmentType} 
                onChange={(e) => setEmploymentType(e.target.value)}
                className="employment-select"
              >
                <option value="">Выберите тип</option>
                <option value="employee">Наемный работник</option>
                <option value="entrepreneur">Предприниматель</option>
                <option value="freelancer">Фрилансер</option>
                <option value="unemployed">Безработный</option>
              </select>
            </div>
            <div className="param-row">
              <label>Кредитная история:</label>
              <select 
                value={creditHistory} 
                onChange={(e) => setCreditHistory(e.target.value)}
                className="credit-history-select"
              >
                <option value="excellent">Отличная</option>
                <option value="good">Хорошая</option>
                <option value="average">Средняя</option>
                <option value="bad">Плохая</option>
              </select>
            </div>
          </div>

          {/* Страхование */}
          <div className="insurance-section">
            <div className="insurance-toggle">
              <input
                type="checkbox"
                id="insurance"
                checked={insurance}
                onChange={(e) => setInsurance(e.target.checked)}
              />
              <label htmlFor="insurance">
                Страхование автомобиля ({calculateInsurance().toLocaleString('ru-RU')} ₽/год)
              </label>
            </div>
            {insurance && (
              <div className="insurance-details">
                <p>• Защита от угона и повреждений</p>
                <p>• Снижение процентной ставки на 0.5%</p>
                <p>• Возможность досрочного погашения без комиссии</p>
              </div>
            )}
          </div>

          {/* Дополнительная информация */}
          <div className="credit-details">
            <div className="detail-item">
              <span>Переплата:</span>
              <span>{calculateOverpayment().toLocaleString('ru-RU')} ₽</span>
            </div>
            <div className="detail-item">
              <span>Эффективная ставка:</span>
              <span>{calculateEffectiveRate()}%</span>
            </div>
            <div className="detail-item">
              <span>Кредитоспособность:</span>
              <span className={`status-${checkCreditworthiness().status}`}>
                {checkCreditworthiness().message}
              </span>
            </div>
          </div>

          {/* Кнопка для показа рекомендаций */}
          {getPersonalizedRecommendations().length > 0 && (
            <div className="recommendations-toggle">
              <button className="action-btn secondary" onClick={toggleRecommendations}>
                💡 Показать рекомендации
              </button>
            </div>
          )}

          {/* Модальное окно с рекомендациями */}
          {showRecommendations && (
            <div className={`modal-overlay ${showRecommendations ? 'show' : ''}`} onClick={toggleRecommendations}>
              <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                  <h3 className="modal-title">Персонализированные рекомендации</h3>
                  <button className="modal-close" onClick={toggleRecommendations}>
                    ×
                  </button>
                </div>
                <div className="modal-body">
                  {getPersonalizedRecommendations().map((rec, index) => (
                    <div key={index} className={`recommendation ${rec.type}`}>
                      <span className="rec-icon">{rec.icon}</span>
                      {rec.text}
                    </div>
                  ))}
                </div>
                <div className="modal-footer">
                  <button className="action-btn primary" onClick={toggleRecommendations}>
                    Понятно
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Кнопки действий */}
          <div className="calculator-actions">
            <button className="action-btn primary" onClick={saveCalculation}>
              💾 Сохранить расчет
            </button>
            <button className="action-btn secondary" onClick={() => {
              setShowScheduleModal(true);
              window.dispatchEvent(new Event('modalOpen'));
            }}>
              📊 График платежей
            </button>
            <button className="action-btn secondary" onClick={() => {
              setShowEarlyPaymentModal(true);
              window.dispatchEvent(new Event('modalOpen'));
            }}>
              ⚡ Досрочное погашение
            </button>
            <button className="action-btn secondary" onClick={compareOffers}>
              🔄 Сравнить банки
            </button>
            <button className="action-btn tertiary" onClick={resetForm}>
              🔄 Сбросить
            </button>
          </div>
        </div>

        {/* Правая часть: форма выгоды */}
        <div className="benefit-card">
          <div className="benefit-title">Получить выгоду</div>
          <div className="benefit-amount">
            300 000 <span className="ruble">₽</span>
          </div>

          <div className="benefit-form-content">
            {/* Левая часть - поля ввода */}
            <div className="benefit-inputs-section">
              <div className="form-group">
                <div className="input-with-icon">
                  <span className="input-icon"><FaUser /></span>
                  <input 
                    className={`benefit-input ${errors.name ? 'error' : ''}`}
                    placeholder="Иван Петров" 
                    value={name} 
                    onChange={(e)=>setName(e.target.value)} 
                  />
                </div>
                {errors.name && <div className="input-error">{errors.name}</div>}
              </div>

              <div className="form-group">
                <div className="input-with-icon">
                  <span className="input-icon"><FaPhone /></span>
                  <input 
                    className={`benefit-input ${errors.phone ? 'error' : ''}`}
                    placeholder="+7 (999) 123-45-67" 
                    value={phone} 
                    onChange={handlePhoneChange}
                  />
                </div>
                {errors.phone && <div className="input-error">{errors.phone}</div>}
              </div>

              <div className="form-group">
                <div className="input-with-icon">
                  <span className="input-icon"><FaEnvelope /></span>
                  <input 
                    className={`benefit-input ${errors.email ? 'error' : ''}`}
                    placeholder="ivan.petrov@example.com" 
                    type="email"
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                {errors.email && <div className="input-error">{errors.email}</div>}
              </div>
            </div>

            {/* Правая часть - кнопка и текст */}
            <div className="benefit-action-section">
              <button 
                className="benefit-button" 
                onClick={onSubmit}
                disabled={isCalculating}
              >
                {isCalculating ? 'ОТПРАВЛЯЕМ...' : 'ПОЛУЧИТЬ ПРЕДЛОЖЕНИЕ'}
              </button>

              {formMessage && <div className="benefit-message">{formMessage}</div>}

              <div className="benefit-note">
                Нажимая кнопку «Получить предложение», Вы даёте согласие на обработку своих персональных данных
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Сохраненные расчеты */}
      {savedCalculations.length > 0 && (
        <div className="saved-calculations">
          <h3>Сохраненные расчеты</h3>
          <div className="calculations-grid">
            {savedCalculations.map((calc) => (
              <div key={calc.id} className="calculation-card">
                <div className="calc-header">
                  <span className="calc-date">{calc.date}</span>
                  <button 
                    className="delete-calc" 
                    onClick={() => deleteCalculation(calc.id)}
                  >
                    ✕
                  </button>
                </div>
                <div className="calc-details">
                  <p><strong>{calc.brand} {calc.model}</strong></p>
                  <p>Сумма: {calc.loanAmount.toLocaleString('ru-RU')} ₽</p>
                  <p>Платеж: {calc.monthlyPayment.toLocaleString('ru-RU')} ₽/мес</p>
                  <p>Срок: {calc.loanTerm} мес</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Модальное окно сохранения расчета */}
      {showSaveModal && (
        <div className="modal-overlay show" onClick={() => {
          setShowSaveModal(false);
          window.dispatchEvent(new Event('modalClose'));
        }}>
          <div className="modal-content large-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Сохранение кредитных предложений</h3>
              <button className="modal-close" onClick={() => {
                setShowSaveModal(false);
                window.dispatchEvent(new Event('modalClose'));
              }}>×</button>
            </div>
            <div className="modal-body">
              <div className="save-table">
                <table>
                  <thead>
                    <tr>
                      <th>Банк</th>
                      <th>Ставка</th>
                      <th>Сумма</th>
                      <th>Платеж</th>
                      <th>Переплата</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Сбербанк</td>
                      <td>12.5%</td>
                      <td>0 ₽</td>
                      <td>0 ₽</td>
                      <td>0 ₽</td>
                    </tr>
                    <tr>
                      <td>ВТБ</td>
                      <td>13.5%</td>
                      <td>0 ₽</td>
                      <td>0 ₽</td>
                      <td>0 ₽</td>
                    </tr>
                    <tr>
                      <td>Альфа-Банк</td>
                      <td>14.2%</td>
                      <td>0 ₽</td>
                      <td>0 ₽</td>
                      <td>0 ₽</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div className="modal-footer">
              <button className="action-btn primary">Закрыть</button>
            </div>
          </div>
        </div>
      )}

      {/* Модальное окно графика платежей */}
      {showScheduleModal && (
        <div className="modal-overlay show" onClick={() => {
          setShowScheduleModal(false);
          window.dispatchEvent(new Event('modalClose'));
        }}>
          <div className="modal-content large-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">График платежей</h3>
              <button className="modal-close" onClick={() => {
                setShowScheduleModal(false);
                window.dispatchEvent(new Event('modalClose'));
              }}>×</button>
            </div>
            <div className="modal-body">
              <div className="schedule-table">
                <table>
                  <thead>
                    <tr>
                      <th>№</th>
                      <th>Дата</th>
                      <th>Платеж</th>
                      <th>Основной долг</th>
                      <th>Проценты</th>
                      <th>Остаток</th>
                    </tr>
                  </thead>
                  <tbody>
                    {generatePaymentSchedule().slice(0, Math.min(loanTerm, 12)).map((payment, index) => {
                      const paymentDate = new Date();
                      paymentDate.setMonth(paymentDate.getMonth() + index + 1);
                      
                      return (
                        <tr key={index}>
                          <td>{payment.month}</td>
                          <td>{paymentDate.toLocaleDateString()}</td>
                          <td>{payment.payment.toLocaleString()} ₽</td>
                          <td>{payment.principal.toLocaleString()} ₽</td>
                          <td>{payment.interest.toLocaleString()} ₽</td>
                          <td>{payment.remaining.toLocaleString()} ₽</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              {loanTerm > 12 && (
                <p className="schedule-note">Показаны первые 12 платежей из {loanTerm}</p>
              )}
            </div>
            <div className="modal-footer">
              <button className="action-btn primary" onClick={() => {
                setShowScheduleModal(false);
                window.dispatchEvent(new Event('modalClose'));
              }}>Закрыть</button>
            </div>
          </div>
        </div>
      )}

      {/* Модальное окно досрочного погашения */}
      {showEarlyPaymentModal && (
        <div className="modal-overlay show" onClick={() => {
          setShowEarlyPaymentModal(false);
          window.dispatchEvent(new Event('modalClose'));
        }}>
          <div className="modal-content large-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Калькулятор досрочного погашения</h3>
              <button className="modal-close" onClick={() => {
                setShowEarlyPaymentModal(false);
                window.dispatchEvent(new Event('modalClose'));
              }}>×</button>
            </div>
            <div className="modal-body">
              <div className="early-payment-form">
                <div className="input-group">
                  <label>Сумма досрочного погашения</label>
                  <input
                    type="number"
                    className="early-payment-input"
                    placeholder="Введите сумму"
                    min="0"
                    value={earlyPayment}
                    onChange={(e) => setEarlyPayment(Math.max(0, Number(e.target.value)))}
                  />
                </div>
                <div className="input-group">
                  <label>Месяц погашения</label>
                  <input
                    type="number"
                    className="early-payment-input"
                    placeholder="Номер месяца"
                    min="1"
                    max={loanTerm}
                  />
                </div>
                <div className="early-payment-results">
                  <div className="result-item">
                    <span>Экономия по процентам:</span>
                    <span>0 ₽</span>
                  </div>
                  <div className="result-item">
                    <span>Сокращение срока:</span>
                    <span>0 мес.</span>
                  </div>
                  <div className="result-item">
                    <span>Новый ежемесячный платеж:</span>
                    <span>{monthlyPayment.toLocaleString()} ₽</span>
                  </div>
                </div>
                <button 
                  className="action-btn secondary"
                  onClick={() => {
                    const result = calculateEarlyPayment(earlyPayment);
                    // Здесь можно добавить отображение результатов
                    console.log('Результат досрочного погашения:', result);
                  }}
                >
                  Рассчитать
                </button>
              </div>
            </div>
            <div className="modal-footer">
              <button className="action-btn primary" onClick={() => {
                setShowEarlyPaymentModal(false);
                window.dispatchEvent(new Event('modalClose'));
              }}>Закрыть</button>
            </div>
          </div>
        </div>
      )}

      {/* Сравнение предложений */}
      {showComparison && (
        <div className="comparison-modal">
          <div className="comparison-content">
            <h3>Сравнение кредитных предложений</h3>
            <div className="comparison-table">
              <table>
                <thead>
                  <tr>
                    <th>Банк</th>
                    <th>Ставка</th>
                    <th>Сумма</th>
                    <th>Платеж</th>
                    <th>Переплата</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Сбербанк</td>
                    <td>12.9%</td>
                    <td>{creditPrincipal.toLocaleString('ru-RU')} ₽</td>
                    <td>{Math.round(monthlyPayment * 0.95).toLocaleString('ru-RU')} ₽</td>
                    <td>{Math.round(calculateOverpayment() * 0.9).toLocaleString('ru-RU')} ₽</td>
                  </tr>
                  <tr>
                    <td>ВТБ</td>
                    <td>13.5%</td>
                    <td>{creditPrincipal.toLocaleString('ru-RU')} ₽</td>
                    <td>{Math.round(monthlyPayment * 0.98).toLocaleString('ru-RU')} ₽</td>
                    <td>{Math.round(calculateOverpayment() * 0.95).toLocaleString('ru-RU')} ₽</td>
                  </tr>
                  <tr>
                    <td>Альфа-Банк</td>
                    <td>14.0%</td>
                    <td>{creditPrincipal.toLocaleString('ru-RU')} ₽</td>
                    <td>{monthlyPayment.toLocaleString('ru-RU')} ₽</td>
                    <td>{calculateOverpayment().toLocaleString('ru-RU')} ₽</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <button className="close-comparison" onClick={() => setShowComparison(false)}>
              Закрыть
            </button>
          </div>
        </div>
      )}
      
      {/* Success Notification */}
      {showNotification && (
        <div className="success-notification">
          <p>Заявка успешно отправлена! Мы свяжемся с вами в ближайшее время.</p>
        </div>
      )}
    </div>
  );
}
