import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { FaSearch, FaFilter, FaCar, FaCheckCircle, FaEye, FaCalendarAlt, FaTimes, FaShieldAlt, FaCogs, FaFileAlt, FaRoad, FaStar, FaQuoteLeft, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import Breadcrumbs from '../components/Breadcrumbs/Breadcrumbs';
import './VerifiedCarsPage.css';

export default function VerifiedCarsPage() {
  // Sample verified cars data
  const allVerifiedCars = useMemo(() => [
    {
      id: 1,
      brand: 'Toyota',
      model: 'Camry',
      year: 2020,
      price: 2800000,
      mileage: 35000,
      transmission: 'Автомат',
      fuel: 'Бензин',
      engine: '2.5L',
      drivetrain: 'Передний привод',
      popularity: 95,
      verified: true,
      verificationDate: '2024-02-15',
      image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      brand: 'BMW',
      model: '3 Series',
      year: 2019,
      price: 3200000,
      mileage: 42000,
      transmission: 'Автомат',
      fuel: 'Бензин',
      engine: '2.0L Turbo',
      drivetrain: 'Задний привод',
      popularity: 88,
      verified: true,
      verificationDate: '2024-02-10',
      image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop'
    },
    {
      id: 3,
      brand: 'Mercedes',
      model: 'C-Class',
      year: 2021,
      price: 4100000,
      mileage: 28000,
      transmission: 'Автомат',
      fuel: 'Бензин',
      engine: '1.5L Turbo',
      drivetrain: 'Задний привод',
      popularity: 82,
      verified: true,
      verificationDate: '2024-02-20',
      image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&h=300&fit=crop'
    },
    {
      id: 4,
      brand: 'Audi',
      model: 'A4',
      year: 2020,
      price: 3600000,
      mileage: 38000,
      transmission: 'Автомат',
      fuel: 'Бензин',
      engine: '2.0L TFSI',
      drivetrain: 'Полный привод',
      popularity: 79,
      verified: true,
      verificationDate: '2024-02-18',
      image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=300&fit=crop'
    },
    {
      id: 5,
      brand: 'Lexus',
      model: 'ES',
      year: 2021,
      price: 3900000,
      mileage: 25000,
      transmission: 'Автомат',
      fuel: 'Бензин',
      engine: '2.5L Hybrid',
      drivetrain: 'Передний привод',
      popularity: 85,
      verified: true,
      verificationDate: '2024-02-22',
      image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?w=400&h=300&fit=crop'
    },
    {
      id: 6,
      brand: 'Volkswagen',
      model: 'Passat',
      year: 2019,
      price: 2400000,
      mileage: 45000,
      transmission: 'Автомат',
      fuel: 'Бензин',
      engine: '1.8L TSI',
      drivetrain: 'Передний привод',
      popularity: 76,
      verified: true,
      verificationDate: '2024-02-12',
      image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=400&h=300&fit=crop'
    },
    {
      id: 7,
      brand: 'Honda',
      model: 'Accord',
      year: 2020,
      price: 2700000,
      mileage: 32000,
      transmission: 'Автомат',
      fuel: 'Бензин',
      engine: '2.0L Turbo',
      drivetrain: 'Передний привод',
      popularity: 81,
      verified: true,
      verificationDate: '2024-02-16',
      image: 'https://images.unsplash.com/photo-1606016159991-7d4b2c4a2e1d?w=400&h=300&fit=crop'
    },
    {
      id: 8,
      brand: 'Hyundai',
      model: 'Sonata',
      year: 2021,
      price: 2300000,
      mileage: 18000,
      transmission: 'Автомат',
      fuel: 'Бензин',
      engine: '2.5L',
      drivetrain: 'Передний привод',
      popularity: 73,
      verified: true,
      verificationDate: '2024-02-25',
      image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=400&h=300&fit=crop'
    },
    {
      id: 9,
      brand: 'Mazda',
      model: 'CX-5',
      year: 2020,
      price: 2900000,
      mileage: 40000,
      transmission: 'Автомат',
      fuel: 'Бензин',
      engine: '2.5L',
      drivetrain: 'Полный привод',
      popularity: 78,
      verified: true,
      verificationDate: '2024-02-14',
      image: 'https://images.unsplash.com/photo-1581540222194-0def2dda95b8?w=400&h=300&fit=crop'
    },
    {
      id: 10,
      brand: 'Nissan',
      model: 'Altima',
      year: 2019,
      price: 2200000,
      mileage: 48000,
      transmission: 'Автомат',
      fuel: 'Бензин',
      engine: '2.5L',
      drivetrain: 'Передний привод',
      popularity: 70,
      verified: true,
      verificationDate: '2024-02-11',
      image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop'
    },
    {
      id: 11,
      brand: 'Subaru',
      model: 'Outback',
      year: 2021,
      price: 3100000,
      mileage: 22000,
      transmission: 'Автомат',
      fuel: 'Бензин',
      engine: '2.5L Boxer',
      drivetrain: 'Полный привод',
      popularity: 77,
      verified: true,
      verificationDate: '2024-02-19',
      image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=300&fit=crop'
    },
    {
      id: 12,
      brand: 'Kia',
      model: 'Optima',
      year: 2020,
      price: 2100000,
      mileage: 35000,
      transmission: 'Автомат',
      fuel: 'Бензин',
      engine: '2.4L',
      drivetrain: 'Передний привод',
      popularity: 69,
      verified: true,
      verificationDate: '2024-02-13',
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop'
    },
    {
      id: 13,
      brand: 'Genesis',
      model: 'G90',
      year: 2021,
      price: 4800000,
      mileage: 15000,
      transmission: 'Автомат',
      fuel: 'Бензин',
      engine: '3.3L Twin Turbo',
      drivetrain: 'Задний привод',
      popularity: 84,
      verified: true,
      verificationDate: '2024-02-24',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop'
    },
    {
      id: 14,
      brand: 'Infiniti',
      model: 'Q50',
      year: 2020,
      price: 3400000,
      mileage: 30000,
      transmission: 'Автомат',
      fuel: 'Бензин',
      engine: '3.0L Twin Turbo',
      drivetrain: 'Задний привод',
      popularity: 75,
      verified: true,
      verificationDate: '2024-02-17',
      image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=400&h=300&fit=crop'
    },
    {
      id: 15,
      brand: 'Acura',
      model: 'TLX',
      year: 2021,
      price: 3300000,
      mileage: 20000,
      transmission: 'Автомат',
      fuel: 'Бензин',
      engine: '2.0L Turbo',
      drivetrain: 'Полный привод',
      popularity: 72,
      verified: true,
      verificationDate: '2024-02-21',
      image: 'https://images.unsplash.com/photo-1494976688153-018c804d2581?w=400&h=300&fit=crop'
    },
    {
      id: 16,
      brand: 'Cadillac',
      model: 'CT5',
      year: 2020,
      price: 4200000,
      mileage: 26000,
      transmission: 'Автомат',
      fuel: 'Бензин',
      engine: '3.0L Twin Turbo',
      drivetrain: 'Задний привод',
      popularity: 80,
      verified: true,
      verificationDate: '2024-02-23',
      image: 'https://images.unsplash.com/photo-1563694983011-6f4d90358083?w=400&h=300&fit=crop'
    }
  ], []);

  // State management
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedYears, setSelectedYears] = useState([]);
  const [selectedMileage, setSelectedMileage] = useState([]);
  const [priceRange, setPriceRange] = useState({ min: 2000000, max: 5000000 });
  const [selectedTransmissions, setSelectedTransmissions] = useState([]);
  const [selectedFuels, setSelectedFuels] = useState([]);
  const [sortBy, setSortBy] = useState('price');
  const [filteredCars, setFilteredCars] = useState([]);
  const [visibleCount, setVisibleCount] = useState(6);
  const [showAll, setShowAll] = useState(false);
  const [selectedCar, setSelectedCar] = useState(null);
  const [showCarModal, setShowCarModal] = useState(false);
  const [showConsultationModal, setShowConsultationModal] = useState(false);
  const [consultationForm, setConsultationForm] = useState({ name: '', phone: '', brand: '' });
  const [expandedFaq, setExpandedFaq] = useState(null);

  const uniqueBrands = [...new Set(allVerifiedCars.map(car => car.brand))].sort();
  const uniqueYears = [...new Set(allVerifiedCars.map(car => car.year))].sort().reverse();
  const mileageRanges = ['до 20 000 км', 'до 50 000 км', 'до 100 000 км'];
  const uniqueTransmissions = [...new Set(allVerifiedCars.map(car => car.transmission))].sort();
  const uniqueFuels = [...new Set(allVerifiedCars.map(car => car.fuel))].sort();

  const applyFilters = useCallback(() => {
    let filtered = allVerifiedCars.filter(car => {
      const matchesSearch = car.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           car.model.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(car.brand);
      const matchesYear = selectedYears.length === 0 || selectedYears.includes(car.year);
      const matchesMileage = selectedMileage.length === 0 || 
        selectedMileage.some(range => {
          if (range === 'до 20 000 км') return car.mileage <= 20000;
          if (range === 'до 50 000 км') return car.mileage <= 50000;
          if (range === 'до 100 000 км') return car.mileage <= 100000;
          return false;
        });
      const matchesPrice = car.price >= priceRange.min && car.price <= priceRange.max;
      const matchesTransmission = selectedTransmissions.length === 0 || selectedTransmissions.includes(car.transmission);
      const matchesFuel = selectedFuels.length === 0 || selectedFuels.includes(car.fuel);

      return matchesSearch && matchesBrand && matchesYear && matchesMileage && matchesPrice && matchesTransmission && matchesFuel;
    });

    // Apply sorting
    switch (sortBy) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'mileage-asc':
        filtered.sort((a, b) => a.mileage - b.mileage);
        break;
      case 'mileage-desc':
        filtered.sort((a, b) => b.mileage - a.mileage);
        break;
      case 'year-desc':
        filtered.sort((a, b) => b.year - a.year);
        break;
      case 'year-asc':
        filtered.sort((a, b) => a.year - b.year);
        break;
      case 'popularity':
        filtered.sort((a, b) => b.popularity - a.popularity);
        break;
      default:
        filtered.sort((a, b) => a.price - b.price);
    }

    setFilteredCars(filtered);
  }, [allVerifiedCars, searchTerm, selectedBrands, selectedYears, selectedMileage, priceRange, selectedTransmissions, selectedFuels, sortBy]);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  const handleFilterChange = (type, value) => {
    switch (type) {
      case 'brand':
        setSelectedBrands(prev => 
          prev.includes(value) ? prev.filter(b => b !== value) : [...prev, value]
        );
        break;
      case 'year':
        setSelectedYears(prev => 
          prev.includes(value) ? prev.filter(y => y !== value) : [...prev, value]
        );
        break;
      case 'mileage':
        setSelectedMileage(prev => 
          prev.includes(value) ? prev.filter(m => m !== value) : [...prev, value]
        );
        break;
      case 'transmission':
        setSelectedTransmissions(prev => 
          prev.includes(value) ? prev.filter(t => t !== value) : [...prev, value]
        );
        break;
      case 'fuel':
        setSelectedFuels(prev => 
          prev.includes(value) ? prev.filter(f => f !== value) : [...prev, value]
        );
        break;
      default:
        break;
    }
  };

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedBrands([]);
    setSelectedYears([]);
    setSelectedMileage([]);
    setPriceRange({ min: 2000000, max: 5000000 });
    setSelectedTransmissions([]);
    setSelectedFuels([]);
  };

  const handleShowMore = () => {
    if (showAll) {
      setVisibleCount(6);
      setShowAll(false);
    } else {
      setVisibleCount(filteredCars.length);
      setShowAll(true);
    }
  };

  const openCarModal = (car) => {
    setSelectedCar(car);
    setShowCarModal(true);
    window.dispatchEvent(new Event('modalOpen'));
  };

  const handleConsultationSubmit = (e) => {
    e.preventDefault();
    console.log('Consultation form submitted:', consultationForm);
    setShowConsultationModal(false);
    setConsultationForm({ name: '', phone: '', brand: '' });
    window.dispatchEvent(new Event('modalClose'));
  };

  const verificationSteps = [
    {
      icon: <FaCogs />,
      title: 'Техническая диагностика',
      description: 'Проверка двигателя, коробки передач, подвески и всех систем автомобиля'
    },
    {
      icon: <FaFileAlt />,
      title: 'Проверка документов',
      description: 'Юридическая чистота, история владения, отсутствие залогов и ограничений'
    },
    {
      icon: <FaRoad />,
      title: 'Тест-драйв',
      description: 'Проверка поведения автомобиля на дороге и работы всех систем в движении'
    },
    {
      icon: <FaCheckCircle />,
      title: 'Финальная сертификация',
      description: 'Выдача сертификата качества и гарантийных обязательств'
    }
  ];

  const customerReviews = [
    {
      id: 1,
      name: 'Алексей Петров',
      car: 'Toyota Camry 2020',
      rating: 5,
      text: 'Отличный сервис! Купил проверенную Камри, все как описано. Никаких скрытых проблем, машина в идеальном состоянии.',
      date: '2024-01-15'
    },
    {
      id: 2,
      name: 'Мария Иванова',
      car: 'BMW 3 Series 2019',
      rating: 5,
      text: 'Очень довольна покупкой! Процесс проверки впечатлил - показали все документы, дали протестировать. Рекомендую!',
      date: '2024-01-20'
    }
  ];

  const faqData = [
    {
      question: 'Чем проверенные авто отличаются от авто с пробегом?',
      answer: 'Проверенные авто проходят полную 100+ параметровую диагностику, юридическую проверку и получают гарантию. Обычные авто с пробегом продаются "как есть" без гарантий.'
    },
    {
      question: 'Сколько дается гарантия на проверенные машины?',
      answer: 'Мы даем гарантию 6 месяцев на двигатель и коробку передач, а также 30 дней на возврат автомобиля, если он вам не подойдет.'
    },
    {
      question: 'Можно ли пройти вместе с экспертом диагностику?',
      answer: 'Да, вы можете присутствовать при диагностике или заказать независимую экспертизу. Мы полностью открыты в процессе проверки.'
    },
    {
      question: 'Есть ли возврат, если авто не подойдет?',
      answer: 'Да, у вас есть 30 дней на возврат автомобиля без объяснения причин. Мы вернем полную стоимость за вычетом расходов на оформление.'
    }
  ];

  const displayedCars = filteredCars.slice(0, visibleCount);

  return (
    <div className="verified-cars-page">
      <div className="verified-cars-container">
        <Breadcrumbs />
        
        {/* Hero Section */}
        <section className="verified-cars-hero">
          <div className="verified-cars-hero-content">
            <h1 className="verified-cars-title">Проверенные автомобили от ABC AUTO</h1>
            <p className="verified-cars-subtitle">
              Каждый автомобиль прошел полную диагностику и готов к эксплуатации
            </p>
            <button className="verified-cars-hero-btn" onClick={() => document.getElementById('cars-section').scrollIntoView({ behavior: 'smooth', block: 'start' })}>
              <FaCar /> Подобрать авто
            </button>
          </div>
          <div className="verified-cars-hero-visual">
            <div className="verified-cars-hero-placeholder">
              <FaShieldAlt className="verified-cars-hero-icon" />
              <span>Экспертная проверка</span>
            </div>
          </div>
        </section>

        {/* Search and Filters */}
        <section className="verified-cars-controls" id="cars-section">
          <div className="verified-cars-search-section">
            <div className="verified-cars-search-bar">
              <FaSearch className="verified-cars-search-icon" />
              <input
                type="text"
                placeholder="Поиск по марке или модели..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button 
              className="verified-cars-filter-toggle"
              onClick={() => setShowFilters(!showFilters)}
            >
              <FaFilter /> Фильтры
            </button>
            <select 
              className="verified-cars-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="price-asc">По цене (возр.)</option>
              <option value="price-desc">По цене (убыв.)</option>
              <option value="mileage-asc">По пробегу (возр.)</option>
              <option value="mileage-desc">По пробегу (убыв.)</option>
              <option value="year-desc">По году (новые)</option>
              <option value="year-asc">По году (старые)</option>
              <option value="popularity">По популярности</option>
            </select>
          </div>

          {showFilters && (
            <div className="verified-cars-filters-panel">
              <div className="verified-cars-filters-grid">
                <div className="verified-cars-filter-group">
                  <h4>Марка</h4>
                  <div className="verified-cars-filter-options">
                    {uniqueBrands.map(brand => (
                      <label key={brand} className="verified-cars-filter-checkbox">
                        <input
                          type="checkbox"
                          checked={selectedBrands.includes(brand)}
                          onChange={() => handleFilterChange('brand', brand)}
                        />
                        {brand}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="verified-cars-filter-group">
                  <h4>Год выпуска</h4>
                  <div className="verified-cars-filter-options">
                    {uniqueYears.map(year => (
                      <label key={year} className="verified-cars-filter-checkbox">
                        <input
                          type="checkbox"
                          checked={selectedYears.includes(year)}
                          onChange={() => handleFilterChange('year', year)}
                        />
                        {year}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="verified-cars-filter-group">
                  <h4>Пробег</h4>
                  <div className="verified-cars-filter-options">
                    {mileageRanges.map(range => (
                      <label key={range} className="verified-cars-filter-checkbox">
                        <input
                          type="checkbox"
                          checked={selectedMileage.includes(range)}
                          onChange={() => handleFilterChange('mileage', range)}
                        />
                        {range}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="verified-cars-filter-group">
                  <h4>Цена (руб)</h4>
                  <div className="verified-cars-price-range">
                    <div className="verified-cars-price-labels">
                      <span>{priceRange.min.toLocaleString()} ₽</span>
                      <span>{priceRange.max.toLocaleString()} ₽</span>
                    </div>
                    <input
                      type="range"
                      min="2000000"
                      max="5000000"
                      step="100000"
                      value={priceRange.min}
                      onChange={(e) => setPriceRange(prev => ({ ...prev, min: parseInt(e.target.value) }))}
                    />
                  </div>
                </div>

                <div className="verified-cars-filter-group">
                  <h4>Коробка передач</h4>
                  <div className="verified-cars-filter-options">
                    {uniqueTransmissions.map(transmission => (
                      <label key={transmission} className="verified-cars-filter-checkbox">
                        <input
                          type="checkbox"
                          checked={selectedTransmissions.includes(transmission)}
                          onChange={() => handleFilterChange('transmission', transmission)}
                        />
                        {transmission}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="verified-cars-filter-group">
                  <h4>Топливо</h4>
                  <div className="verified-cars-filter-options">
                    {uniqueFuels.map(fuel => (
                      <label key={fuel} className="verified-cars-filter-checkbox">
                        <input
                          type="checkbox"
                          checked={selectedFuels.includes(fuel)}
                          onChange={() => handleFilterChange('fuel', fuel)}
                        />
                        {fuel}
                      </label>
                    ))}
                  </div>
                </div>
              </div>
              <button className="verified-cars-reset-filters" onClick={resetFilters}>
                Сбросить фильтры
              </button>
            </div>
          )}
        </section>

        {/* Results Info */}
        <div className="verified-cars-results-info">
          Найдено {filteredCars.length} проверенных автомобилей
        </div>

        {/* Verified Cars Grid */}
        <section className="verified-cars-grid">
          {displayedCars.map(car => (
            <div key={car.id} className="verified-cars-card">
              <div className="verified-cars-card-image">
                <img 
                  src={car.image} 
                  alt={`${car.brand} ${car.model} ${car.year}`}
                  className="verified-cars-car-image"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="verified-cars-placeholder-image" style={{display: 'none'}}>
                  <FaCar />
                  <span>Фото автомобиля</span>
                </div>
                <div className="verified-cars-verification-badge">
                  <FaCheckCircle /> Проверено экспертами ABC AUTO
                </div>
              </div>
              <div className="verified-cars-card-content">
                <h3 className="verified-cars-card-title">{car.brand} {car.model} {car.year}</h3>
                <div className="verified-cars-card-price">{car.price.toLocaleString()} ₽</div>
                <div className="verified-cars-card-specs">
                  <div className="verified-cars-spec-item">
                    <span>Пробег:</span>
                    <strong>{car.mileage.toLocaleString()} км</strong>
                  </div>
                  <div className="verified-cars-spec-item">
                    <span>Год выпуска:</span>
                    <strong>{car.year}</strong>
                  </div>
                  <div className="verified-cars-spec-item">
                    <span>Коробка:</span>
                    <strong>{car.transmission}</strong>
                  </div>
                  <div className="verified-cars-spec-item">
                    <span>Двигатель:</span>
                    <strong>{car.engine}</strong>
                  </div>
                  <div className="verified-cars-spec-item">
                    <span>Привод:</span>
                    <strong>{car.drivetrain}</strong>
                  </div>
                </div>
                <div className="verified-cars-card-actions">
                  <button 
                    className="verified-cars-btn-details"
                    onClick={() => openCarModal(car)}
                  >
                    <FaEye /> Подробнее
                  </button>
                  <button 
                    className="verified-cars-btn-book"
                    onClick={() => {
                      setConsultationForm(prev => ({ ...prev, brand: `${car.brand} ${car.model}` }));
                      setShowConsultationModal(true);
                      window.dispatchEvent(new Event('modalOpen'));
                    }}
                  >
                    <FaCalendarAlt /> Забронировать
                  </button>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Show More Button */}
        {filteredCars.length > 6 && (
          <div className="verified-cars-show-more">
            <button onClick={handleShowMore}>
              {showAll ? 'Скрыть' : 'Посмотреть еще'}
            </button>
          </div>
        )}

        {/* What means verified cars */}
        <section className="verified-cars-advantages">
          <h2>Что значит проверенные авто?</h2>
          <div className="verified-cars-advantages-grid">
            <div className="verified-cars-advantage-card">
              <FaCogs />
              <h3>Полная диагностика 100+ параметров</h3>
              <p>Проверяем двигатель, коробку, подвеску, электронику и все системы автомобиля</p>
            </div>
            <div className="verified-cars-advantage-card">
              <FaFileAlt />
              <h3>Проверка юридической чистоты</h3>
              <p>Проверяем историю владения, отсутствие залогов, арестов и других ограничений</p>
            </div>
            <div className="verified-cars-advantage-card">
              <FaShieldAlt />
              <h3>Гарантия на двигатель и коробку</h3>
              <p>Даем 6 месяцев гарантии на основные агрегаты и 30 дней на возврат</p>
            </div>
            <div className="verified-cars-advantage-card">
              <FaRoad />
              <h3>Пробег подтвержден</h3>
              <p>Проверяем реальный пробег по всем доступным базам данных и сервисным книжкам</p>
            </div>
          </div>
        </section>

        {/* Verification Process */}
        <section className="verified-cars-process">
          <h2>Как проходит проверка</h2>
          <div className="verified-cars-process-steps">
            {verificationSteps.map((step, index) => (
              <div key={index} className="verified-cars-process-step">
                <div className="verified-cars-step-icon">
                  {step.icon}
                </div>
                <div className="verified-cars-step-content">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Customer Reviews */}
        <section className="verified-cars-reviews">
          <h2>Отзывы покупателей</h2>
          <div className="verified-cars-reviews-grid">
            {customerReviews.map(review => (
              <div key={review.id} className="verified-cars-review-card">
                <div className="verified-cars-review-header">
                  <div className="verified-cars-review-info">
                    <h4>{review.name}</h4>
                    <span>{review.car}</span>
                  </div>
                  <div className="verified-cars-review-rating">
                    {[...Array(review.rating)].map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>
                </div>
                <div className="verified-cars-review-text">
                  <FaQuoteLeft className="verified-cars-quote-icon" />
                  <p>{review.text}</p>
                </div>
                <div className="verified-cars-review-date">
                  {new Date(review.date).toLocaleDateString('ru-RU')}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ Section */}
        <section className="verified-cars-faq">
          <h2>Частые вопросы</h2>
          <div className="verified-cars-faq-list">
            {faqData.map((faq, index) => (
              <div key={index} className="verified-cars-faq-item">
                <button 
                  className="verified-cars-faq-question"
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                >
                  {faq.question}
                  {expandedFaq === index ? <FaChevronUp /> : <FaChevronDown />}
                </button>
                {expandedFaq === index && (
                  <div className="verified-cars-faq-answer">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Car Detail Modal */}
      {showCarModal && selectedCar && (
        <div className="verified-cars-modal-overlay" onClick={() => {
          setShowCarModal(false);
          window.dispatchEvent(new Event('modalClose'));
        }}>
          <div className="verified-cars-modal" onClick={(e) => e.stopPropagation()}>
            <div className="verified-cars-modal-header">
              <h3>{selectedCar.brand} {selectedCar.model} {selectedCar.year}</h3>
              <button onClick={() => {
                setShowCarModal(false);
                window.dispatchEvent(new Event('modalClose'));
              }}>
                <FaTimes />
              </button>
            </div>
            <div className="verified-cars-modal-content">
              <div className="verified-cars-modal-image">
                <img 
                  src={selectedCar.image} 
                  alt={`${selectedCar.brand} ${selectedCar.model} ${selectedCar.year}`}
                  className="verified-cars-modal-car-image"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="verified-cars-modal-placeholder" style={{display: 'none'}}>
                  <FaCar />
                  <span>Фото автомобиля</span>
                </div>
                <div className="verified-cars-modal-verification">
                  <FaCheckCircle /> Проверено {new Date(selectedCar.verificationDate).toLocaleDateString('ru-RU')}
                </div>
              </div>
              <div className="verified-cars-modal-details">
                <div className="verified-cars-modal-price">{selectedCar.price.toLocaleString()} ₽</div>
                <div className="verified-cars-modal-specs">
                  <div><strong>Пробег:</strong> {selectedCar.mileage.toLocaleString()} км</div>
                  <div><strong>Год выпуска:</strong> {selectedCar.year}</div>
                  <div><strong>Коробка передач:</strong> {selectedCar.transmission}</div>
                  <div><strong>Топливо:</strong> {selectedCar.fuel}</div>
                  <div><strong>Двигатель:</strong> {selectedCar.engine}</div>
                  <div><strong>Привод:</strong> {selectedCar.drivetrain}</div>
                </div>
                <button 
                  className="verified-cars-modal-book"
                  onClick={() => {
                    setConsultationForm(prev => ({ ...prev, brand: `${selectedCar.brand} ${selectedCar.model}` }));
                    setShowCarModal(false);
                    setShowConsultationModal(true);
                    window.dispatchEvent(new Event('modalOpen'));
                  }}
                >
                  <FaCalendarAlt /> Забронировать
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Consultation Modal */}
      {showConsultationModal && (
        <div className="verified-cars-modal-overlay" onClick={() => {
          setShowConsultationModal(false);
          window.dispatchEvent(new Event('modalClose'));
        }}>
          <div className="verified-cars-modal" onClick={(e) => e.stopPropagation()}>
            <div className="verified-cars-modal-header">
              <h3>Получить консультацию</h3>
              <button onClick={() => {
                setShowConsultationModal(false);
                window.dispatchEvent(new Event('modalClose'));
              }}>
                <FaTimes />
              </button>
            </div>
            <form className="verified-cars-consultation-form" onSubmit={handleConsultationSubmit}>
              <div className="verified-cars-form-group">
                <label>Имя:</label>
                <input
                  type="text"
                  value={consultationForm.name}
                  onChange={(e) => setConsultationForm(prev => ({ ...prev, name: e.target.value }))}
                  required
                />
              </div>
              <div className="verified-cars-form-group">
                <label>Телефон:</label>
                <input
                  type="tel"
                  value={consultationForm.phone}
                  onChange={(e) => setConsultationForm(prev => ({ ...prev, phone: e.target.value }))}
                  required
                />
              </div>
              <div className="verified-cars-form-group">
                <label>Желаемая марка:</label>
                <select
                  value={consultationForm.brand}
                  onChange={(e) => setConsultationForm(prev => ({ ...prev, brand: e.target.value }))}
                >
                  <option value="">Выберите марку</option>
                  {uniqueBrands.map(brand => (
                    <option key={brand} value={brand}>{brand}</option>
                  ))}
                </select>
              </div>
              <button type="submit" className="verified-cars-submit-btn">
                Отправить заявку
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
