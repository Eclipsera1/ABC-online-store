import React, { useState, useEffect } from 'react';
import { FaSearch, FaFire, FaStar, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import Breadcrumbs from '../components/Breadcrumbs/Breadcrumbs';
import './SalePage.css';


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


const SalePage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    brand: '',
    discountLevel: '',
    stock: '',
    priceRange: ''
  });
  const [sortBy, setSortBy] = useState('discount');
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    minutes: 35,
    seconds: 42
  });
  const [finalTimeLeft, setFinalTimeLeft] = useState({
    hours: 5,
    minutes: 23,
    seconds: 17
  });
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    model: ''
  });
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedCar, setSelectedCar] = useState(null);
  const [soldToday] = useState(37);

  // Countdown timer effect for main sale
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Countdown timer effect for final chance
  useEffect(() => {
    const timer = setInterval(() => {
      setFinalTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    alert('Заявка отправлена! Мы свяжемся с вами в ближайшее время.');
    setFormData({ name: '', phone: '', model: '' });
  };

  const openBookingModal = (car) => {
    setSelectedCar(car);
    setShowBookingModal(true);
    document.body.classList.add('modal-open');
  };

  const openDetailsModal = (car) => {
    setSelectedCar(car);
    setShowDetailsModal(true);
    document.body.classList.add('modal-open');
  };

  const closeModal = () => {
    setShowBookingModal(false);
    setShowDetailsModal(false);
    setSelectedCar(null);
    document.body.classList.remove('modal-open');
  };

  const openWhatsApp = () => {
    const message = selectedCar 
      ? `Здравствуйте! Хочу забронировать ${selectedCar.name} по цене ${selectedCar.salePrice.toLocaleString()} сом со скидкой ${selectedCar.discount}%. Когда можно посмотреть авто?`
      : 'Здравствуйте! Интересует бронирование автомобиля с распродажи ABC AUTO';
    const whatsappUrl = `https://wa.me/996700123456?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const openTelegram = () => {
    const message = selectedCar 
      ? `Здравствуйте! Хочу забронировать ${selectedCar.name} по цене ${selectedCar.salePrice.toLocaleString()} сом со скидкой ${selectedCar.discount}%. Когда можно посмотреть авто?`
      : 'Здравствуйте! Интересует бронирование автомобиля с распродажи ABC AUTO';
    const telegramUrl = `https://t.me/abcauto_kg?text=${encodeURIComponent(message)}`;
    window.open(telegramUrl, '_blank');
  };

  const saleCars = [
    {
      id: 1,
      name: 'Toyota Camry 2023',
      image: TayotaCamry,
      originalPrice: 2500000,
      salePrice: 1875000,
      discount: 25,
      discountAmount: 625000,
      stock: 'low',
      stockCount: 2,
      brand: 'Toyota',
      engine: '2.5L 4-цилиндровый',
      power: '203 л.с.',
      mileage: '15 000 км',
      color: 'Серебристый металлик',
      transmission: 'Автоматическая CVT',
      fuel: 'Бензин',
      year: 2023,
      condition: 'Отличное'
    },
    {
      id: 2,
      name: 'BMW X5 2022',
      image: BMWX5,
      originalPrice: 4200000,
      salePrice: 2730000,
      discount: 35,
      discountAmount: 1470000,
      stock: 'low',
      stockCount: 1,
      brand: 'BMW',
      engine: '3.0L 6-цилиндровый турбо',
      power: '340 л.с.',
      mileage: '22 000 км',
      color: 'Черный металлик',
      transmission: 'Автоматическая 8-ступенчатая',
      fuel: 'Бензин',
      year: 2022,
      condition: 'Отличное'
    },
    {
      id: 3,
      name: 'Mercedes E-Class 2023',
      image: MercedesB,
      originalPrice: 3800000,
      salePrice: 2660000,
      discount: 30,
      discountAmount: 1140000,
      stock: 'medium',
      stockCount: 5,
      brand: 'Mercedes',
      engine: '2.0L 4-цилиндровый турбо',
      power: '258 л.с.',
      mileage: '8 500 км',
      color: 'Белый перламутр',
      transmission: 'Автоматическая 9G-TRONIC',
      fuel: 'Бензин',
      year: 2023,
      condition: 'Как новый'
    },
    {
      id: 4,
      name: 'Audi A6 2022',
      image: AudiA4,
      originalPrice: 3200000,
      salePrice: 2240000,
      discount: 30,
      discountAmount: 960000,
      stock: 'low',
      stockCount: 3,
      brand: 'Audi',
      engine: '2.0L TFSI турбо',
      power: '245 л.с.',
      mileage: '18 000 км',
      color: 'Синий металлик',
      transmission: 'Автоматическая S tronic',
      fuel: 'Бензин',
      year: 2022,
      condition: 'Отличное'
    },
    {
      id: 5,
      name: 'Tesla Model 3 2023',
      image: HindaCivic,
      originalPrice: 2800000,
      salePrice: 2100000,
      discount: 25,
      discountAmount: 700000,
      stock: 'high',
      stockCount: 8,
      brand: 'Tesla',
      engine: 'Электродвигатель',
      power: '283 л.с.',
      mileage: '5 000 км',
      color: 'Красный металлик',
      transmission: 'Односкоростная',
      fuel: 'Электричество',
      year: 2023,
      condition: 'Как новый'
    },
    {
      id: 6,
      name: 'Volkswagen Passat 2022',
      image: VolkswagenPolo,
      originalPrice: 1800000,
      salePrice: 1260000,
      discount: 30,
      discountAmount: 540000,
      stock: 'medium',
      stockCount: 4,
      brand: 'Volkswagen',
      engine: '1.4L TSI турбо',
      power: '150 л.с.',
      mileage: '25 000 км',
      color: 'Серый металлик',
      transmission: 'Автоматическая DSG',
      fuel: 'Бензин',
      year: 2022,
      condition: 'Хорошее'
    }
  ];

  const hotStockCars = saleCars.filter(car => car.stockCount <= 2);

  const warehouseSpecials = [
    {
      id: 7,
      name: 'Hyundai Sonata 2020',
      image: HyundaiSolaris,
      originalPrice: 1600000,
      salePrice: 960000,
      discount: 40,
      discountAmount: 640000,
      reason: 'Снят с производства',
      engine: '2.0L 4-цилиндровый',
      power: '159 л.с.',
      mileage: '35 000 км',
      color: 'Белый',
      transmission: 'Автоматическая',
      fuel: 'Бензин',
      year: 2020,
      condition: 'Хорошее'
    },
    {
      id: 8,
      name: 'Kia Optima 2019',
      image: KiaRio,
      originalPrice: 1400000,
      salePrice: 770000,
      discount: 45,
      discountAmount: 630000,
      reason: 'Последние экземпляры',
      engine: '2.4L 4-цилиндровый',
      power: '185 л.с.',
      mileage: '42 000 км',
      color: 'Черный',
      transmission: 'Автоматическая',
      fuel: 'Бензин',
      year: 2019,
      condition: 'Хорошее'
    }
  ];

  const topDeals = [...saleCars, ...warehouseSpecials]
    .sort((a, b) => b.discountAmount - a.discountAmount)
    .slice(0, 5);

  const reviews = [
    {
      id: 1,
      name: 'Алексей М.',
      text: 'Успел купить Hyundai Tucson на распродаже и сэкономил 400 000 сом. Отличное качество!',
      rating: 5,
      savings: 400000
    },
    {
      id: 2,
      name: 'Мария К.',
      text: 'BMW X3 со скидкой 30% - это невероятно! Спасибо ABC AUTO за такие цены.',
      rating: 5,
      savings: 850000
    },
    {
      id: 3,
      name: 'Дмитрий Р.',
      text: 'Купил Toyota Camry на последний день распродажи. Сэкономил 625 000 сом!',
      rating: 5,
      savings: 625000
    }
  ];

  const faqItems = [
    {
      question: 'Чем распродажа отличается от обычных скидок?',
      answer: 'Распродажа предлагает максимальные скидки до 35% на ограниченное количество автомобилей. Это временная акция с фиксированными сроками.'
    },
    {
      question: 'Можно ли купить авто с распродажи в кредит?',
      answer: 'Да, все автомобили с распродажи доступны в кредит на стандартных условиях. Скидка применяется к первоначальной стоимости.'
    },
    {
      question: 'Что будет, если я не успею забронировать авто?',
      answer: 'После окончания распродажи цены вернутся к обычным. Рекомендуем бронировать понравившийся автомобиль как можно скорее.'
    },
    {
      question: 'Есть ли гарантия на авто с распродажи?',
      answer: 'Да, все автомобили поставляются с полной заводской гарантией, независимо от размера скидки.'
    }
  ];

  const filteredCars = saleCars.filter(car => {
    const matchesSearch = car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         car.brand.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesBrand = !filters.brand || car.brand === filters.brand;
    const matchesDiscount = !filters.discountLevel || 
      (filters.discountLevel === 'high' && car.discount >= 30) ||
      (filters.discountLevel === 'medium' && car.discount >= 20 && car.discount < 30) ||
      (filters.discountLevel === 'low' && car.discount < 20);
    const matchesStock = !filters.stock || car.stock === filters.stock;
    const matchesPrice = !filters.priceRange ||
      (filters.priceRange === 'low' && car.salePrice < 2000000) ||
      (filters.priceRange === 'medium' && car.salePrice >= 2000000 && car.salePrice < 3000000) ||
      (filters.priceRange === 'high' && car.salePrice >= 3000000);

    return matchesSearch && matchesBrand && matchesDiscount && matchesStock && matchesPrice;
  });

  const sortedCars = [...filteredCars].sort((a, b) => {
    switch (sortBy) {
      case 'discount':
        return b.discount - a.discount;
      case 'price':
        return a.salePrice - b.salePrice;
      case 'savings':
        return b.discountAmount - a.discountAmount;
      default:
        return 0;
    }
  });

  return (
    <div className="sale-page">
      <Breadcrumbs />
      
      {/* Hero Section */}
      <div className="sale-hero">
        <div className="sale-hero-content">
          <h1 className="sale-hero-title">Большая распродажа автомобилей от ABC AUTO</h1>
          <p className="sale-hero-subtitle">
            Последние модели со склада — по минимальной цене
          </p>
          <div className="sale-hero-banner">
            <div className="sale-banner-text">
              <span className="sale-banner-main">Распродажа до -35%</span>
              <span className="sale-banner-sub">ограниченное время</span>
            </div>
          </div>
          
          {/* Main Timer */}
          <div className="sale-timer">
            <h3>До окончания распродажи:</h3>
            <div className="sale-timer-display">
              <div className="sale-timer-unit">
                <span className="sale-timer-number">{timeLeft.days}</span>
                <span className="sale-timer-label">дней</span>
              </div>
              <div className="sale-timer-unit">
                <span className="sale-timer-number">{timeLeft.hours}</span>
                <span className="sale-timer-label">часов</span>
              </div>
              <div className="sale-timer-unit">
                <span className="sale-timer-number">{timeLeft.minutes}</span>
                <span className="sale-timer-label">минут</span>
              </div>
              <div className="sale-timer-unit">
                <span className="sale-timer-number">{timeLeft.seconds}</span>
                <span className="sale-timer-label">секунд</span>
              </div>
            </div>
          </div>
          
          <button 
            className="sale-hero-btn"
            onClick={() => {
              const carsSection = document.querySelector('.sale-cars');
              if (carsSection) {
                carsSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            Успеть купить
          </button>
        </div>
      </div>

      <div className="sale-container">
        {/* Filters and Search */}
        <div className="sale-filters">
          <h2 className="sale-section-title">Фильтры и поиск</h2>
          <div className="sale-filters-grid">
            <div className="sale-search-box">
              <FaSearch className="sale-search-icon" />
              <input
                type="text"
                placeholder="Поиск по марке или модели..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="sale-search-input"
              />
            </div>
            
            <select
              value={filters.brand}
              onChange={(e) => handleFilterChange('brand', e.target.value)}
              className="sale-filter-select"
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
              value={filters.discountLevel}
              onChange={(e) => handleFilterChange('discountLevel', e.target.value)}
              className="sale-filter-select"
            >
              <option value="">Уровень скидки</option>
              <option value="high">Высокий (30%+)</option>
              <option value="medium">Средний (20-29%)</option>
              <option value="low">Низкий (до 19%)</option>
            </select>

            <select
              value={filters.stock}
              onChange={(e) => handleFilterChange('stock', e.target.value)}
              className="sale-filter-select"
            >
              <option value="">Остатки</option>
              <option value="low">Мало (1-3 шт)</option>
              <option value="medium">Средне (4-6 шт)</option>
              <option value="high">Много (7+ шт)</option>
            </select>

            <select
              value={filters.priceRange}
              onChange={(e) => handleFilterChange('priceRange', e.target.value)}
              className="sale-filter-select"
            >
              <option value="">Цена</option>
              <option value="low">До 2 млн сом</option>
              <option value="medium">2-3 млн сом</option>
              <option value="high">От 3 млн сом</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sale-sort-select"
            >
              <option value="discount">По размеру скидки</option>
              <option value="price">По цене</option>
              <option value="savings">По экономии</option>
            </select>
          </div>
        </div>

        {/* Sale Cars Catalog */}
        <div className="sale-cars">
          <h2 className="sale-section-title">Авто на распродаже</h2>
          <div className="sale-cars-grid">
            {sortedCars.map(car => (
              <div key={car.id} className="sale-car-card">
                <div className="sale-car-image">
                  <img src={car.image} alt={car.name} />
                  {car.stockCount <= 3 && (
                    <div className="sale-stock-alert">
                      <FaFire /> Последние {car.stockCount} авто!
                    </div>
                  )}
                  <div className="sale-discount-badge">-{car.discount}%</div>
                </div>
                <div className="sale-car-info">
                  <h3 className="sale-car-name">{car.name}</h3>
                  <div className="sale-car-prices">
                    <span className="sale-old-price">{car.originalPrice.toLocaleString()} сом</span>
                    <span className="sale-new-price">{car.salePrice.toLocaleString()} сом</span>
                  </div>
                  <div className="sale-savings">
                    <span className="sale-savings-percent">Скидка {car.discount}%</span>
                    <span className="sale-savings-amount">Экономия: {car.discountAmount.toLocaleString()} сом</span>
                  </div>
                  <div className="sale-car-actions">
                    <button 
                      className="sale-details-btn"
                      onClick={() => openDetailsModal(car)}
                    >
                      Подробнее
                    </button>
                    <button 
                      className="sale-reserve-btn"
                      onClick={() => openBookingModal(car)}
                    >
                      Забронировать
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hot Stock */}
        <div className="sale-hot-stock">
          <h2 className="sale-section-title">Горячие остатки</h2>
          <p className="sale-hot-subtitle">Автомобили, которых осталось всего 1-2 штуки</p>
          <div className="sale-hot-grid">
            {hotStockCars.map(car => (
              <div key={car.id} className="sale-hot-card">
                <div className="sale-hot-pulse"></div>
                <img src={car.image} alt={car.name} className="sale-hot-image" />
                <div className="sale-hot-info">
                  <h4>{car.name}</h4>
                  <div className="sale-hot-stock">Осталось: {car.stockCount} шт</div>
                  <div className="sale-hot-price">{car.salePrice.toLocaleString()} сом</div>
                  <button className="sale-hot-btn">Успеть забрать</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Final Chance */}
        <div className="sale-final-chance">
          <h2 className="sale-section-title">Финальный шанс</h2>
          <div className="sale-final-content">
            <div className="sale-final-timer">
              <h3>Последние часы распродажи:</h3>
              <div className="sale-final-display">
                <span>{finalTimeLeft.hours}:{finalTimeLeft.minutes.toString().padStart(2, '0')}:{finalTimeLeft.seconds.toString().padStart(2, '0')}</span>
              </div>
            </div>
            <div className="sale-final-stats">
              <p>Уже купили <strong>{soldToday}</strong> авто за сегодня</p>
              <button className="sale-final-btn">Купить прямо сейчас</button>
            </div>
          </div>
        </div>

        {/* Warehouse Specials */}
        <div className="sale-warehouse">
          <h2 className="sale-section-title">Спецпредложения склада</h2>
          <p className="sale-warehouse-subtitle">Автомобили снятые с производства и старых годов выпуска с максимальной скидкой</p>
          <div className="sale-warehouse-grid">
            {warehouseSpecials.map(car => (
              <div key={car.id} className="sale-warehouse-card">
                <img src={car.image} alt={car.name} />
                <div className="sale-warehouse-info">
                  <h4>{car.name}</h4>
                  <div className="sale-warehouse-reason">{car.reason}</div>
                  <div className="sale-warehouse-prices">
                    <span className="sale-warehouse-old">{car.originalPrice.toLocaleString()} сом</span>
                    <span className="sale-warehouse-new">{car.salePrice.toLocaleString()} сом</span>
                  </div>
                  <div className="sale-warehouse-discount">-{car.discount}%</div>
                  <button className="sale-warehouse-btn">Купить со скидкой</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Deals */}
        <div className="sale-top-deals">
          <h2 className="sale-section-title">Топ выгодных предложений</h2>
          <div className="sale-top-list">
            {topDeals.map((car, index) => (
              <div key={car.id} className="sale-top-item">
                <div className="sale-top-rank">#{index + 1}</div>
                <img src={car.image} alt={car.name} className="sale-top-image" />
                <div className="sale-top-info">
                  <h4>{car.name}</h4>
                  <div className="sale-top-savings">Экономия: {car.discountAmount.toLocaleString()} сом</div>
                  <div className="sale-top-rating">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className="sale-star" />
                    ))}
                  </div>
                </div>
                <div className="sale-top-price">{car.salePrice.toLocaleString()} сом</div>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Reviews */}
        <div className="sale-reviews">
          <h2 className="sale-section-title">Отзывы клиентов</h2>
          <p className="sale-reviews-subtitle">Реальные истории экономии наших клиентов</p>
          <div className="sale-reviews-grid">
            {reviews.map(review => (
              <div key={review.id} className="sale-review-card">
                <div className="sale-review-header">
                  <h4>{review.name}</h4>
                  <div className="sale-review-rating">
                    {[...Array(review.rating)].map((_, i) => (
                      <FaStar key={i} className="sale-star" />
                    ))}
                  </div>
                </div>
                <p className="sale-review-text">{review.text}</p>
                <div className="sale-review-savings">
                  Сэкономил: {review.savings.toLocaleString()} сом
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="sale-faq">
          <h2 className="sale-section-title">Частые вопросы</h2>
          <div className="sale-faq-list">
            {faqItems.map((item, index) => (
              <div key={index} className="sale-faq-item">
                <button 
                  className="sale-faq-question"
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                >
                  {item.question}
                  {expandedFaq === index ? <FaChevronUp /> : <FaChevronDown />}
                </button>
                {expandedFaq === index && (
                  <div className="sale-faq-answer">{item.answer}</div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Reservation Form */}
        <div className="sale-form-section">
          <h2 className="sale-section-title">Забронировать авто по распродаже</h2>
          <p className="sale-form-subtitle">Оставьте заявку и получите гарантированную скидку</p>
          <form className="sale-form" onSubmit={handleFormSubmit}>
            <div className="sale-form-group">
              <input
                type="text"
                placeholder="Ваше имя"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
                className="sale-form-input"
              />
            </div>
            <div className="sale-form-group">
              <input
                type="tel"
                placeholder="Номер телефона"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                required
                className="sale-form-input"
              />
            </div>
            <div className="sale-form-group">
              <select
                value={formData.model}
                onChange={(e) => setFormData({...formData, model: e.target.value})}
                required
                className="sale-form-select"
              >
                <option value="">Выберите модель</option>
                {saleCars.map(car => (
                  <option key={car.id} value={car.name}>{car.name}</option>
                ))}
              </select>
            </div>
            <button type="submit" className="sale-form-submit">
              Забронировать сейчас
            </button>
          </form>
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && selectedCar && (
        <div className="sale-modal-overlay" onClick={closeModal}>
          <div className="sale-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="sale-modal-close" onClick={closeModal}>×</button>
            
            <div className="sale-modal-car">
              <div className="sale-modal-image">
                <img src={selectedCar.image} alt={selectedCar.name} />
                <div className="sale-modal-badge">-{selectedCar.discount}%</div>
              </div>
              
              <div className="sale-modal-info">
                <h3>{selectedCar.name}</h3>
                
                <div className="sale-modal-characteristics">
                  <div className="sale-modal-char">
                    <span className="sale-modal-char-label">Двигатель:</span>
                    <span className="sale-modal-char-value">{selectedCar.engine}</span>
                  </div>
                  <div className="sale-modal-char">
                    <span className="sale-modal-char-label">Мощность:</span>
                    <span className="sale-modal-char-value">{selectedCar.power}</span>
                  </div>
                  <div className="sale-modal-char">
                    <span className="sale-modal-char-label">Пробег:</span>
                    <span className="sale-modal-char-value">{selectedCar.mileage}</span>
                  </div>
                  <div className="sale-modal-char">
                    <span className="sale-modal-char-label">Цвет:</span>
                    <span className="sale-modal-char-value">{selectedCar.color}</span>
                  </div>
                  <div className="sale-modal-char">
                    <span className="sale-modal-char-label">Коробка:</span>
                    <span className="sale-modal-char-value">{selectedCar.transmission}</span>
                  </div>
                  <div className="sale-modal-char">
                    <span className="sale-modal-char-label">Топливо:</span>
                    <span className="sale-modal-char-value">{selectedCar.fuel}</span>
                  </div>
                  <div className="sale-modal-char">
                    <span className="sale-modal-char-label">Год:</span>
                    <span className="sale-modal-char-value">{selectedCar.year}</span>
                  </div>
                  <div className="sale-modal-char">
                    <span className="sale-modal-char-label">Состояние:</span>
                    <span className="sale-modal-char-value">{selectedCar.condition}</span>
                  </div>
                </div>

                <div className="sale-modal-prices">
                  <div className="sale-modal-old-price">
                    Было: <span>{selectedCar.originalPrice.toLocaleString()} сом</span>
                  </div>
                  <div className="sale-modal-new-price">
                    Цена со скидкой: <span>{selectedCar.salePrice.toLocaleString()} сом</span>
                  </div>
                  <div className="sale-modal-savings">
                    Ваша экономия: <span>{selectedCar.discountAmount.toLocaleString()} сом</span>
                  </div>
                </div>

                <div className="sale-modal-payment">
                  <h4>Условия оплаты:</h4>
                  <ul>
                    <li>Предоплата: от 20% от стоимости</li>
                    <li>Кредит: от 12% годовых на 5 лет</li>
                    <li>Рассрочка: до 24 месяцев без %</li>
                    <li>Trade-in: зачет старого авто</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="sale-modal-contact">
              <p>Забронировать автомобиль:</p>
              <div className="sale-modal-buttons">
                <button className="sale-modal-whatsapp" onClick={openWhatsApp}>
                  <span className="sale-modal-icon">📱</span>
                  WhatsApp
                </button>
                <button className="sale-modal-telegram" onClick={openTelegram}>
                  <span className="sale-modal-icon">✈️</span>
                  Telegram
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Details Modal */}
      {showDetailsModal && selectedCar && (
        <div className="sale-modal-overlay" onClick={closeModal}>
          <div className="sale-modal-content sale-details-modal" onClick={(e) => e.stopPropagation()}>
            <button className="sale-modal-close" onClick={closeModal}>×</button>
            
            <div className="sale-details-header">
              <h3>Подробная информация</h3>
              <p>{selectedCar.name}</p>
            </div>

            <div className="sale-details-content">
              <div className="sale-details-image">
                <img src={selectedCar.image} alt={selectedCar.name} />
              </div>
              
              <div className="sale-details-specs">
                <h4>Технические характеристики:</h4>
                <div className="sale-details-grid">
                  <div className="sale-detail-item">
                    <strong>Двигатель:</strong> {selectedCar.engine}
                  </div>
                  <div className="sale-detail-item">
                    <strong>Мощность:</strong> {selectedCar.power}
                  </div>
                  <div className="sale-detail-item">
                    <strong>Пробег:</strong> {selectedCar.mileage}
                  </div>
                  <div className="sale-detail-item">
                    <strong>Цвет:</strong> {selectedCar.color}
                  </div>
                  <div className="sale-detail-item">
                    <strong>Коробка передач:</strong> {selectedCar.transmission}
                  </div>
                  <div className="sale-detail-item">
                    <strong>Тип топлива:</strong> {selectedCar.fuel}
                  </div>
                  <div className="sale-detail-item">
                    <strong>Год выпуска:</strong> {selectedCar.year}
                  </div>
                  <div className="sale-detail-item">
                    <strong>Состояние:</strong> {selectedCar.condition}
                  </div>
                </div>

                <div className="sale-details-features">
                  <h4>Комплектация:</h4>
                  <ul>
                    <li>Кондиционер / Климат-контроль</li>
                    <li>Электростеклоподъемники</li>
                    <li>Центральный замок</li>
                    <li>ABS + ESP</li>
                    <li>Подушки безопасности</li>
                    <li>Мультимедиа система</li>
                    <li>Парктроник</li>
                    <li>Камера заднего вида</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="sale-details-actions">
              <button 
                className="sale-details-book-btn"
                onClick={() => {
                  setShowDetailsModal(false);
                  setShowBookingModal(true);
                }}
              >
                Забронировать этот автомобиль
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SalePage;
