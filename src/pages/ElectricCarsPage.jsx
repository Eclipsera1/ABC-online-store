import React, { useState, useEffect } from 'react';
import { FaSearch, FaFilter, FaCar, FaEye, FaCalendarAlt, FaBolt, FaLeaf, FaCogs, FaDollarSign, FaMapMarkerAlt, FaChevronDown, FaChevronUp, FaTimes, FaCalculator, FaPhone } from 'react-icons/fa';
import Breadcrumbs from '../components/Breadcrumbs/Breadcrumbs';
import './ElectricCarsPage.css';

import BMWi4 from '../components/carsImages/BMW-i4.jpg';
import TeslaModel3  from '../components/carsImages/Tesla Model.jpg';
import TeslaModelY from '../components/carsImages/Tesla Model Y.jpg';
import KiaEV6 from '../components/carsImages/Kia EV6 .jpg';
import BYDTangEV from '../components/carsImages/BYD Tang EV.jpg';
import AudiEtronGT from '../components/carsImages/BMW iX3 .jpg';
import BMWiX3 from '../components/carsImages/BMW iX3 .jpg';
import MercedesEQC400 from '../components/carsImages/Mercedes EQC EQC .jpg';


export default function ElectricCarsPage() {
  // Sample electric cars data
  const allElectricCars = [
    {
      id: 1,
      brand: 'Tesla',
      model: 'Model 3',
      year: 2024,
      price: 4500000,
      range: 560,
      chargingTime: { fast: 30, home: 8 },
      bodyType: 'Седан',
      power: 283,
      battery: '75 кВт·ч',
      drivetrain: 'Задний привод',
      popularity: 95,
      isNew: true,
      image: TeslaModel3
    },
    {
      id: 2,
      brand: 'BMW',
      model: 'iX3',
      year: 2024,
      price: 5200000,
      range: 460,
      chargingTime: { fast: 34, home: 7.5 },
      bodyType: 'Кроссовер',
      power: 286,
      battery: '80 кВт·ч',
      drivetrain: 'Задний привод',
      popularity: 88,
      isNew: true,
      image: BMWiX3
    },
    {
      id: 3,
      brand: 'Mercedes EQC',
      model: 'EQC 400',
      year: 2024,
      price: 6100000,
      range: 417,
      chargingTime: { fast: 40, home: 9 },
      bodyType: 'Кроссовер',
      power: 408,
      battery: '80 кВт·ч',
      drivetrain: 'Полный привод',
      popularity: 82,
      isNew: false,
      image: MercedesEQC400
    },
    {
      id: 4,
      brand: 'Audi',
      model: 'e-tron GT',
      year: 2024,
      price: 7800000,
      range: 488,
      chargingTime: { fast: 23, home: 9.5 },
      bodyType: 'Седан',
      power: 476,
      battery: '93.4 кВт·ч',
      drivetrain: 'Полный привод',
      popularity: 79,
      isNew: true,
      image: AudiEtronGT
    },
    {
      id: 5,
      brand: 'Kia',
      model: 'EV6',
      year: 2024,
      price: 3800000,
      range: 528,
      chargingTime: { fast: 18, home: 7 },
      bodyType: 'Кроссовер',
      power: 229,
      battery: '77.4 кВт·ч',
      drivetrain: 'Задний привод',
      popularity: 91,
      isNew: true,
      image: KiaEV6
    },
    {
      id: 6,
      brand: 'BYD',
      model: 'Tang EV',
      year: 2024,
      price: 4200000,
      range: 505,
      chargingTime: { fast: 30, home: 8 },
      bodyType: 'Кроссовер',
      power: 517,
      battery: '86.4 кВт·ч',
      drivetrain: 'Полный привод',
      popularity: 76,
      isNew: true,
      image: BYDTangEV
    },
    {
      id: 7,
      brand: 'Tesla',
      model: 'Model Y',
      year: 2024,
      price: 5500000,
      range: 533,
      chargingTime: { fast: 27, home: 8 },
      bodyType: 'Кроссовер',
      power: 351,
      battery: '75 кВт·ч',
      drivetrain: 'Полный привод',
      popularity: 97,
      isNew: true,
      image: TeslaModelY
    },
    {
      id: 8,
      brand: 'BMW',
      model: 'i4',
      year: 2024,
      price: 4900000,
      range: 590,
      chargingTime: { fast: 31, home: 8.25 },
      bodyType: 'Седан',
      power: 340,
      battery: '83.9 кВт·ч',
      drivetrain: 'Задний привод',
      popularity: 85,
      isNew: false,
      image: BMWi4
    }
  ];

  // State management
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedBodyTypes, setSelectedBodyTypes] = useState([]);
  const [rangeFilter, setRangeFilter] = useState({ min: 200, max: 800 });
  const [chargingTimeFilter, setChargingTimeFilter] = useState([]);
  const [priceRange, setPriceRange] = useState({ min: 3000000, max: 9000000 });
  const [powerRange, setPowerRange] = useState({ min: 200, max: 600 });
  const [sortBy, setSortBy] = useState('range');
  const [filteredCars, setFilteredCars] = useState([]);
  const [visibleCount, setVisibleCount] = useState(9);
  const [showAll, setShowAll] = useState(false);
  const [selectedCar, setSelectedCar] = useState(null);
  const [showCarModal, setShowCarModal] = useState(false);
  const [showConsultationModal, setShowConsultationModal] = useState(false);
  const [consultationForm, setConsultationForm] = useState({ name: '', phone: '', brand: '', service: 'consultation' });
  const [comparisonForm, setComparisonForm] = useState({ electricCar: '', gasCar: '', monthlyKm: '1500' });
  const [comparisonResult, setComparisonResult] = useState(null);
  const [expandedFaq, setExpandedFaq] = useState(null);

  const uniqueBrands = [...new Set(allElectricCars.map(car => car.brand))].sort();
  const uniqueBodyTypes = [...new Set(allElectricCars.map(car => car.bodyType))].sort();
  const chargingTypes = ['Быстрая зарядка (до 30 мин)', 'Домашняя зарядка (до 8 часов)', 'Ультрабыстрая зарядка (до 20 мин)'];

  useEffect(() => {
    let filtered = allElectricCars.filter(car => {
      const matchesSearch = car.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           car.model.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(car.brand);
      const matchesBodyType = selectedBodyTypes.length === 0 || selectedBodyTypes.includes(car.bodyType);
      const matchesRange = car.range >= rangeFilter.min && car.range <= rangeFilter.max;
      const matchesPrice = car.price >= priceRange.min && car.price <= priceRange.max;
      const matchesPower = car.power >= powerRange.min && car.power <= powerRange.max;

      return matchesSearch && matchesBrand && matchesBodyType && matchesRange && matchesPrice && matchesPower;
    });

    // Apply sorting
    switch (sortBy) {
      case 'range-desc':
        filtered.sort((a, b) => b.range - a.range);
        break;
      case 'range-asc':
        filtered.sort((a, b) => a.range - b.range);
        break;
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'newness':
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      default:
        filtered.sort((a, b) => b.range - a.range);
    }

    setFilteredCars(filtered);
  }, [searchTerm, selectedBrands, selectedBodyTypes, rangeFilter, chargingTimeFilter, priceRange, powerRange, sortBy]);

  const handleFilterChange = (type, value) => {
    switch (type) {
      case 'brand':
        setSelectedBrands(prev => 
          prev.includes(value) ? prev.filter(b => b !== value) : [...prev, value]
        );
        break;
      case 'bodyType':
        setSelectedBodyTypes(prev => 
          prev.includes(value) ? prev.filter(b => b !== value) : [...prev, value]
        );
        break;
      case 'chargingTime':
        setChargingTimeFilter(prev => 
          prev.includes(value) ? prev.filter(c => c !== value) : [...prev, value]
        );
        break;
      default:
        break;
    }
  };

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedBrands([]);
    setSelectedBodyTypes([]);
    setRangeFilter({ min: 200, max: 800 });
    setChargingTimeFilter([]);
    setPriceRange({ min: 3000000, max: 9000000 });
    setPowerRange({ min: 200, max: 600 });
  };

  const handleShowMore = () => {
    if (showAll) {
      setVisibleCount(9);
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
    setConsultationForm({ name: '', phone: '', brand: '', service: 'consultation' });
    window.dispatchEvent(new Event('modalClose'));
  };

  const calculateComparison = () => {
    if (!comparisonForm.electricCar || !comparisonForm.gasCar) return;

    const monthlyKm = parseInt(comparisonForm.monthlyKm);
    const electricCost = (monthlyKm / 100) * 15;
    const gasCost = (monthlyKm / 100) * 8 * 55;
    const yearlySavings = (gasCost - electricCost) * 12;

    setComparisonResult({
      electricMonthly: electricCost,
      gasMonthly: gasCost,
      yearlySavings: yearlySavings
    });
  };

  const faqData = [
    {
      question: 'Сколько служит батарея?',
      answer: 'Батарея электромобиля служит 8-10 лет или 150-200 тысяч км. Большинство производителей дают гарантию на батарею 8 лет.'
    },
    {
      question: 'Где можно заряжать электрокар?',
      answer: 'Зарядка доступна дома, на работе, в торговых центрах и на специальных зарядных станциях по всему городу.'
    },
    {
      question: 'Можно ли заряжать от обычной розетки?',
      answer: 'Да, можно заряжать от обычной розетки 220В, но это займет 8-12 часов. Для быстрой зарядки лучше использовать специальные станции.'
    },
    {
      question: 'Сколько стоит обслуживание электромобиля?',
      answer: 'Обслуживание электромобиля на 40-60% дешевле бензинового: нет масла, свечей, фильтров. Основные расходы - на тормозные колодки и шины.'
    }
  ];

  const displayedCars = filteredCars.slice(0, visibleCount);

  return (
    <div className="electric-cars-page">
      <div className="electric-cars-container">
        <Breadcrumbs />
        
        {/* Hero Section */}
        <section className="electric-cars-hero">
          <div className="electric-cars-hero-content">
            <h1 className="electric-cars-title">Электромобили в ABC AUTO</h1>
            <p className="electric-cars-subtitle">
              Будущее уже здесь – экологичные и современные электрокары для вас
            </p>
            <div className="electric-cars-hero-buttons">
              <button className="electric-cars-hero-btn primary" onClick={() => document.getElementById('cars-section').scrollIntoView()}>
                <FaCar /> Подобрать авто
              </button>
              <button className="electric-cars-hero-btn secondary" onClick={() => {
                setShowConsultationModal(true);
                window.dispatchEvent(new Event('modalOpen'));
              }}>
                <FaPhone /> Получить консультацию
              </button>
            </div>
          </div>
          <div className="electric-cars-hero-visual">
            <div className="electric-cars-hero-placeholder">
              <FaBolt className="electric-cars-hero-icon" />
              <span>Электромобиль</span>
            </div>
          </div>
        </section>

        {/* Search and Filters */}
        <section className="electric-cars-controls" id="cars-section">
          <div className="electric-cars-search-section">
            <div className="electric-cars-search-bar">
              <FaSearch className="electric-cars-search-icon" />
              <input
                type="text"
                placeholder="Поиск по марке или модели..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button 
              className="electric-cars-filter-toggle"
              onClick={() => setShowFilters(!showFilters)}
            >
              <FaFilter /> Фильтры
            </button>
            <select 
              className="electric-cars-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="range-desc">По запасу хода (убыв.)</option>
              <option value="range-asc">По запасу хода (возр.)</option>
              <option value="price-asc">По цене (возр.)</option>
              <option value="price-desc">По цене (убыв.)</option>
              <option value="newness">По новизне</option>
            </select>
          </div>

          {showFilters && (
            <div className="electric-cars-filters-panel">
              <div className="electric-cars-filters-grid">
                <div className="electric-cars-filter-group">
                  <h4>Марка</h4>
                  <div className="electric-cars-filter-options">
                    {uniqueBrands.map(brand => (
                      <label key={brand} className="electric-cars-filter-checkbox">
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

                <div className="electric-cars-filter-group">
                  <h4>Тип кузова</h4>
                  <div className="electric-cars-filter-options">
                    {uniqueBodyTypes.map(bodyType => (
                      <label key={bodyType} className="electric-cars-filter-checkbox">
                        <input
                          type="checkbox"
                          checked={selectedBodyTypes.includes(bodyType)}
                          onChange={() => handleFilterChange('bodyType', bodyType)}
                        />
                        {bodyType}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="electric-cars-filter-group">
                  <h4>Запас хода (км)</h4>
                  <div className="electric-cars-range-filter">
                    <div className="electric-cars-range-labels">
                      <span>{rangeFilter.min} км</span>
                      <span>{rangeFilter.max} км</span>
                    </div>
                    <input
                      type="range"
                      min="200"
                      max="800"
                      value={rangeFilter.min}
                      onChange={(e) => setRangeFilter(prev => ({ ...prev, min: parseInt(e.target.value) }))}
                    />
                    <input
                      type="range"
                      min="200"
                      max="800"
                      value={rangeFilter.max}
                      onChange={(e) => setRangeFilter(prev => ({ ...prev, max: parseInt(e.target.value) }))}
                    />
                  </div>
                </div>

                <div className="electric-cars-filter-group">
                  <h4>Время зарядки</h4>
                  <div className="electric-cars-filter-options">
                    {chargingTypes.map(type => (
                      <label key={type} className="electric-cars-filter-checkbox">
                        <input
                          type="checkbox"
                          checked={chargingTimeFilter.includes(type)}
                          onChange={() => handleFilterChange('chargingTime', type)}
                        />
                        {type}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="electric-cars-filter-group">
                  <h4>Цена (руб)</h4>
                  <div className="electric-cars-price-range">
                    <div className="electric-cars-price-labels">
                      <span>{priceRange.min.toLocaleString()} ₽</span>
                      <span>{priceRange.max.toLocaleString()} ₽</span>
                    </div>
                    <input
                      type="range"
                      min="3000000"
                      max="9000000"
                      step="100000"
                      value={priceRange.min}
                      onChange={(e) => setPriceRange(prev => ({ ...prev, min: parseInt(e.target.value) }))}
                    />
                  </div>
                </div>

                <div className="electric-cars-filter-group">
                  <h4>Мощность (л.с.)</h4>
                  <div className="electric-cars-power-range">
                    <div className="electric-cars-power-labels">
                      <span>{powerRange.min} л.с.</span>
                      <span>{powerRange.max} л.с.</span>
                    </div>
                    <input
                      type="range"
                      min="200"
                      max="600"
                      value={powerRange.min}
                      onChange={(e) => setPowerRange(prev => ({ ...prev, min: parseInt(e.target.value) }))}
                    />
                  </div>
                </div>
              </div>
              <button className="electric-cars-reset-filters" onClick={resetFilters}>
                Сбросить фильтры
              </button>
            </div>
          )}
        </section>

        {/* Results Info */}
        <div className="electric-cars-results-info">
          Найдено {filteredCars.length} электромобилей
        </div>

        {/* Electric Cars Grid */}
        <section className="electric-cars-grid">
          {displayedCars.map(car => (
            <div key={car.id} className="electric-cars-card">
              <div className="electric-cars-card-image">
                <img 
                  src={car.image} 
                  alt={`${car.brand} ${car.model} ${car.year}`}
                  className="electric-cars-car-image"
                />
              </div>
              <div className="electric-cars-card-content">
                <h3 className="electric-cars-card-title">{car.brand} {car.model} {car.year}</h3>
                <div className="electric-cars-card-price">{car.price.toLocaleString()} ₽</div>
                <div className="electric-cars-card-specs">
                  <div className="electric-cars-spec-item">
                    <span>Запас хода:</span>
                    <strong>{car.range} км</strong>
                  </div>
                  <div className="electric-cars-spec-item">
                    <span>Быстрая зарядка:</span>
                    <strong>{car.chargingTime.fast} мин</strong>
                  </div>
                  <div className="electric-cars-spec-item">
                    <span>Домашняя зарядка:</span>
                    <strong>{car.chargingTime.home} ч</strong>
                  </div>
                  <div className="electric-cars-spec-item">
                    <span>Мощность:</span>
                    <strong>{car.power} л.с.</strong>
                  </div>
                  <div className="electric-cars-spec-item">
                    <span>Батарея:</span>
                    <strong>{car.battery}</strong>
                  </div>
                </div>
                <div className="electric-cars-card-actions">
                  <button 
                    className="electric-cars-btn-details"
                    onClick={() => openCarModal(car)}
                  >
                    <FaEye /> Подробнее
                  </button>
                  <button 
                    className="electric-cars-btn-test-drive"
                    onClick={() => {
                      setConsultationForm(prev => ({ ...prev, brand: `${car.brand} ${car.model}`, service: 'test-drive' }));
                      setShowConsultationModal(true);
                      window.dispatchEvent(new Event('modalOpen'));
                    }}
                  >
                    <FaCalendarAlt /> Тест-драйв
                  </button>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Show More Button */}
        {filteredCars.length > 9 && (
          <div className="electric-cars-show-more">
            <button onClick={handleShowMore}>
              {showAll ? 'Свернуть' : 'Показать еще'}
            </button>
          </div>
        )}

        {/* Advantages Section */}
        <section className="electric-cars-advantages">
          <h2>Преимущества электромобилей</h2>
          <div className="electric-cars-advantages-grid">
            <div className="electric-cars-advantage-card">
              <FaDollarSign />
              <h3>Экономия на топливе</h3>
              <p>Электричество в 3-4 раза дешевле бензина. Экономия до 200,000 ₽ в год на топливе.</p>
            </div>
            <div className="electric-cars-advantage-card">
              <FaLeaf />
              <h3>Экологичность</h3>
              <p>Нулевые выбросы CO2 при движении. Вклад в чистую экологию и здоровье города.</p>
            </div>
            <div className="electric-cars-advantage-card">
              <FaCogs />
              <h3>Современные технологии</h3>
              <p>Автопилот, умная навигация, обновления по воздуху и передовые системы безопасности.</p>
            </div>
            <div className="electric-cars-advantage-card">
              <FaBolt />
              <h3>Низкие расходы на обслуживание</h3>
              <p>Меньше движущихся частей означает меньше поломок и расходов на ремонт.</p>
            </div>
          </div>
        </section>

        {/* Comparison Calculator */}
        <section className="electric-cars-calculator">
          <h2>Калькулятор «Электро vs Бензин»</h2>
          <div className="electric-cars-calculator-inputs">
            <div className="electric-cars-input-group">
              <label>Выберите электромобиль:</label>
              <select 
                value={comparisonForm.electricCar}
                onChange={(e) => setComparisonForm(prev => ({ ...prev, electricCar: e.target.value }))}
              >
                <option value="">Выберите модель</option>
                {allElectricCars.map(car => (
                  <option key={car.id} value={`${car.brand} ${car.model}`}>
                    {car.brand} {car.model} - {car.range} км
                  </option>
                ))}
              </select>
            </div>
            <div className="electric-cars-input-group">
              <label>Аналогичный бензиновый авто:</label>
              <select 
                value={comparisonForm.gasCar}
                onChange={(e) => setComparisonForm(prev => ({ ...prev, gasCar: e.target.value }))}
              >
                <option value="">Выберите модель</option>
                <option value="BMW 3 Series">BMW 3 Series</option>
                <option value="Mercedes C-Class">Mercedes C-Class</option>
                <option value="Audi A4">Audi A4</option>
                <option value="Kia K5">Kia K5</option>
                <option value="Toyota Camry">Toyota Camry</option>
              </select>
            </div>
            <div className="electric-cars-input-group">
              <label>Пробег в месяц (км):</label>
              <input
                type="number"
                value={comparisonForm.monthlyKm}
                onChange={(e) => setComparisonForm(prev => ({ ...prev, monthlyKm: e.target.value }))}
                placeholder="1500"
              />
            </div>
          </div>
          <button className="electric-cars-calculate-btn" onClick={calculateComparison}>
            <FaCalculator /> Рассчитать экономию
          </button>
          
          {comparisonResult && (
            <div className="electric-cars-calculator-result">
              <h3>Результат сравнения</h3>
              <div className="electric-cars-result-item">
                <span>Расходы на электричество в месяц:</span>
                <strong>{comparisonResult.electricMonthly.toFixed(0)} ₽</strong>
              </div>
              <div className="electric-cars-result-item">
                <span>Расходы на бензин в месяц:</span>
                <strong>{comparisonResult.gasMonthly.toFixed(0)} ₽</strong>
              </div>
              <div className="electric-cars-result-item">
                <span>Экономия в год:</span>
                <strong className="savings">{comparisonResult.yearlySavings.toFixed(0)} ₽</strong>
              </div>
            </div>
          )}
        </section>

        {/* Charging Infrastructure */}
        <section className="electric-cars-infrastructure">
          <h2>Инфраструктура зарядки</h2>
          <div className="electric-cars-infrastructure-content">
            <div className="electric-cars-map-placeholder">
              <FaMapMarkerAlt className="electric-cars-map-icon" />
              <p>Карта зарядных станций</p>
              <span>Интерактивная карта с отмеченными зарядными станциями</span>
            </div>
            <div className="electric-cars-infrastructure-info">
              <h3>Зарядная сеть ABC AUTO</h3>
              <p>Более 500 зарядных станций по всей России</p>
              <ul>
                <li>Быстрая зарядка DC до 150 кВт</li>
                <li>Стандартная зарядка AC 22 кВт</li>
                <li>Круглосуточная поддержка</li>
                <li>Мобильное приложение для поиска станций</li>
              </ul>
              <button className="electric-cars-find-station-btn">
                <FaMapMarkerAlt /> Найти ближайшую
              </button>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="electric-cars-faq">
          <h2>Частые вопросы про электромобили</h2>
          <div className="electric-cars-faq-list">
            {faqData.map((faq, index) => (
              <div key={index} className="electric-cars-faq-item">
                <button 
                  className="electric-cars-faq-question"
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                >
                  {faq.question}
                  {expandedFaq === index ? <FaChevronUp /> : <FaChevronDown />}
                </button>
                {expandedFaq === index && (
                  <div className="electric-cars-faq-answer">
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
        <div className="electric-cars-modal-overlay" onClick={() => {
          setShowCarModal(false);
          window.dispatchEvent(new Event('modalClose'));
        }}>
          <div className="electric-cars-modal" onClick={(e) => e.stopPropagation()}>
            <div className="electric-cars-modal-header">
              <h3>{selectedCar.brand} {selectedCar.model} {selectedCar.year}</h3>
              <button onClick={() => {
                setShowCarModal(false);
                window.dispatchEvent(new Event('modalClose'));
              }}>
                <FaTimes />
              </button>
            </div>
            <div className="electric-cars-modal-content">
              <div className="electric-cars-modal-image">
                <img 
                  src={selectedCar.image} 
                  alt={`${selectedCar.brand} ${selectedCar.model} ${selectedCar.year}`}
                  className="electric-cars-modal-car-image"
                />
              </div>
              <div className="electric-cars-modal-details">
                <div className="electric-cars-modal-price">{selectedCar.price.toLocaleString()} ₽</div>
                <div className="electric-cars-modal-specs">
                  <div><strong>Запас хода:</strong> {selectedCar.range} км</div>
                  <div><strong>Быстрая зарядка:</strong> {selectedCar.chargingTime.fast} мин</div>
                  <div><strong>Домашняя зарядка:</strong> {selectedCar.chargingTime.home} ч</div>
                  <div><strong>Мощность:</strong> {selectedCar.power} л.с.</div>
                  <div><strong>Батарея:</strong> {selectedCar.battery}</div>
                  <div><strong>Привод:</strong> {selectedCar.drivetrain}</div>
                  <div><strong>Тип кузова:</strong> {selectedCar.bodyType}</div>
                </div>
                <button 
                  className="electric-cars-modal-test-drive"
                  onClick={() => {
                    setConsultationForm(prev => ({ ...prev, brand: `${selectedCar.brand} ${selectedCar.model}`, service: 'test-drive' }));
                    setShowCarModal(false);
                    setShowConsultationModal(true);
                    window.dispatchEvent(new Event('modalOpen'));
                  }}
                >
                  <FaCalendarAlt /> Заказать тест-драйв
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Consultation Modal */}
      {showConsultationModal && (
        <div className="electric-cars-modal-overlay" onClick={() => {
          setShowConsultationModal(false);
          window.dispatchEvent(new Event('modalClose'));
        }}>
          <div className="electric-cars-modal" onClick={(e) => e.stopPropagation()}>
            <div className="electric-cars-modal-header">
              <h3>{consultationForm.service === 'test-drive' ? 'Заказать тест-драйв' : 'Получить консультацию'}</h3>
              <button onClick={() => {
                setShowConsultationModal(false);
                window.dispatchEvent(new Event('modalClose'));
              }}>
                <FaTimes />
              </button>
            </div>
            <form className="electric-cars-consultation-form" onSubmit={handleConsultationSubmit}>
              <div className="electric-cars-form-group">
                <label>Имя:</label>
                <input
                  type="text"
                  value={consultationForm.name}
                  onChange={(e) => setConsultationForm(prev => ({ ...prev, name: e.target.value }))}
                  required
                />
              </div>
              <div className="electric-cars-form-group">
                <label>Телефон:</label>
                <input
                  type="tel"
                  value={consultationForm.phone}
                  onChange={(e) => setConsultationForm(prev => ({ ...prev, phone: e.target.value }))}
                  required
                />
              </div>
              <div className="electric-cars-form-group">
                <label>Марка:</label>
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
              <button type="submit" className="electric-cars-submit-btn">
                {consultationForm.service === 'test-drive' ? 'Заказать тест-драйв' : 'Оставить заявку'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
