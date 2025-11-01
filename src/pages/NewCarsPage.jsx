import React, { useState, useEffect } from 'react';
import { 
  FaSearch, 
  FaFilter, 
  FaEye, 
  FaCalendarAlt,
  FaCheckCircle,
  FaShieldAlt,
  FaHandshake,
  FaWarehouse,
  FaTimes,
  FaCalculator
} from 'react-icons/fa';
import Breadcrumbs from '../components/Breadcrumbs/Breadcrumbs';
import './NewCarsPage.css';

// Import car images
import AudiA4 from '../components/carsImages/Audi-a4.JPG';
import BMWX5 from '../components/carsImages/Bmw-X5.avif';
import MercedesB from '../components/carsImages/Mersedes-Benz.jpg';
import ToyotaCamry from '../components/carsImages/Tayota.jpg';
import KiaRio from '../components/carsImages/Kia-Rio.jpg';
import HyundaiSolaris from '../components/carsImages/Hyundai-Solaris.jpg';
import VolkswagenPolo from '../components/carsImages/Volkswagen-Polo.jpg';
import FordFocus from '../components/carsImages/Ford-Focus.jpg';
import MazdaCX5 from '../components/carsImages/Mazda-CX-5.jpg';
import NissanQashqai from '../components/carsImages/Nissan-Qashqai.jpg';
import LexusRX from '../components/carsImages/Lexus-RX.jpg';
import TayotaCamry2 from '../components/carsImages/Tayota.jpg'; // Tesla placeholder

const NewCarsPage = () => {
  const [allCars] = useState([
    { id: 1, brand: 'Audi', model: 'A4 2024', price: 3200000, year: 2024, bodyType: 'седан', transmission: 'АКПП', fuel: 'бензин', engine: '2.0 TFSI', power: '190 л.с.', consumption: '7.2 л/100км', popularity: 95, image: AudiA4 },
    { id: 2, brand: 'BMW', model: 'X5 2024', price: 5500000, year: 2024, bodyType: 'внедорожник', transmission: 'АКПП', fuel: 'бензин', engine: '3.0 TwinTurbo', power: '340 л.с.', consumption: '9.8 л/100км', popularity: 92, image: BMWX5 },
    { id: 3, brand: 'Mercedes', model: 'C-Class 2024', price: 4100000, year: 2024, bodyType: 'седан', transmission: 'АКПП', fuel: 'бензин', engine: '2.0 Turbo', power: '204 л.с.', consumption: '7.5 л/100км', popularity: 94, image: MercedesB },
    { id: 4, brand: 'Toyota', model: 'Camry 2024', price: 2800000, year: 2024, bodyType: 'седан', transmission: 'АКПП', fuel: 'гибрид', engine: '2.5 Hybrid', power: '218 л.с.', consumption: '5.8 л/100км', popularity: 96, image: ToyotaCamry },
    { id: 5, brand: 'Kia', model: 'Sportage 2024', price: 2400000, year: 2024, bodyType: 'внедорожник', transmission: 'АКПП', fuel: 'бензин', engine: '2.0 MPI', power: '150 л.с.', consumption: '8.1 л/100км', popularity: 88, image: KiaRio },
    { id: 6, brand: 'Hyundai', model: 'Tucson 2024', price: 2600000, year: 2024, bodyType: 'внедорожник', transmission: 'АКПП', fuel: 'бензин', engine: '2.0 GDI', power: '156 л.с.', consumption: '8.3 л/100км', popularity: 87, image: HyundaiSolaris },
    { id: 7, brand: 'Volkswagen', model: 'Golf 2024', price: 2200000, year: 2024, bodyType: 'хэтчбек', transmission: 'МКПП', fuel: 'бензин', engine: '1.5 TSI', power: '150 л.с.', consumption: '6.8 л/100км', popularity: 85, image: VolkswagenPolo },
    { id: 8, brand: 'Ford', model: 'Explorer 2024', price: 4200000, year: 2024, bodyType: 'внедорожник', transmission: 'АКПП', fuel: 'бензин', engine: '2.3 EcoBoost', power: '300 л.с.', consumption: '10.2 л/100км', popularity: 82, image: FordFocus },
    { id: 9, brand: 'Mazda', model: 'CX-5 2024', price: 2700000, year: 2024, bodyType: 'внедорожник', transmission: 'АКПП', fuel: 'бензин', engine: '2.5 SKYACTIV', power: '194 л.с.', consumption: '8.0 л/100км', popularity: 89, image: MazdaCX5 },
    { id: 10, brand: 'Nissan', model: 'Qashqai 2024', price: 2500000, year: 2024, bodyType: 'внедорожник', transmission: 'вариатор', fuel: 'бензин', engine: '2.0 MR20', power: '144 л.с.', consumption: '7.9 л/100км', popularity: 86, image: NissanQashqai },
    { id: 11, brand: 'Lexus', model: 'ES 2024', price: 4800000, year: 2024, bodyType: 'седан', transmission: 'АКПП', fuel: 'гибрид', engine: '2.5 Hybrid', power: '215 л.с.', consumption: '5.9 л/100км', popularity: 91, image: LexusRX },
    { id: 12, brand: 'Tesla', model: 'Model 3 2024', price: 4500000, year: 2024, bodyType: 'седан', transmission: 'автомат', fuel: 'электро', engine: 'Electric', power: '283 л.с.', consumption: '0 л/100км', popularity: 93, image: TayotaCamry2 }
  ]);

  const [filteredCars, setFilteredCars] = useState(allCars);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedBodyTypes, setSelectedBodyTypes] = useState([]);
  const [priceRange, setPriceRange] = useState({ min: 2200000, max: 6200000 });
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedTransmission, setSelectedTransmission] = useState([]);
  const [selectedFuel, setSelectedFuel] = useState([]);
  const [sortBy, setSortBy] = useState('popularity');
  const [showFilters, setShowFilters] = useState(false);
  const [visibleCount, setVisibleCount] = useState(9);
  const [showAll, setShowAll] = useState(false);
  const [selectedCar, setSelectedCar] = useState(null);
  const [showCarModal, setShowCarModal] = useState(false);
  const [showConsultationModal, setShowConsultationModal] = useState(false);
  const [consultationForm, setConsultationForm] = useState({ name: '', phone: '', brand: '' });
  const [calculatorForm, setCalculatorForm] = useState({ carPrice: '', downPayment: '', loanTerm: '36', interestRate: '12' });
  const [calculatorResult, setCalculatorResult] = useState(null);

  const uniqueBrands = [...new Set(allCars.map(car => car.brand))].sort();
  const uniqueBodyTypes = [...new Set(allCars.map(car => car.bodyType))].sort();
  const uniqueTransmissions = [...new Set(allCars.map(car => car.transmission))].sort();
  const uniqueFuels = [...new Set(allCars.map(car => car.fuel))].sort();

  useEffect(() => {
    let filtered = allCars.filter(car => {
      const matchesSearch = car.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           car.model.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(car.brand);
      const matchesBodyType = selectedBodyTypes.length === 0 || selectedBodyTypes.includes(car.bodyType);
      const matchesPrice = car.price >= priceRange.min && car.price <= priceRange.max;
      const matchesYear = !selectedYear || car.year.toString() === selectedYear;
      const matchesTransmission = selectedTransmission.length === 0 || selectedTransmission.includes(car.transmission);
      const matchesFuel = selectedFuel.length === 0 || selectedFuel.includes(car.fuel);
      
      return matchesSearch && matchesBrand && matchesBodyType && matchesPrice && 
             matchesYear && matchesTransmission && matchesFuel;
    });

    switch (sortBy) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'newness':
        filtered.sort((a, b) => b.year - a.year);
        break;
      case 'popularity':
      default:
        filtered.sort((a, b) => b.popularity - a.popularity);
        break;
    }

    setFilteredCars(filtered);
  }, [allCars, searchTerm, selectedBrands, selectedBodyTypes, priceRange, selectedYear, selectedTransmission, selectedFuel, sortBy]);

  const handleBrandChange = (brand) => {
    setSelectedBrands(prev => 
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  const handleBodyTypeChange = (bodyType) => {
    setSelectedBodyTypes(prev => 
      prev.includes(bodyType) ? prev.filter(b => b !== bodyType) : [...prev, bodyType]
    );
  };

  const handleTransmissionChange = (transmission) => {
    setSelectedTransmission(prev => 
      prev.includes(transmission) ? prev.filter(t => t !== transmission) : [...prev, transmission]
    );
  };

  const handleFuelChange = (fuel) => {
    setSelectedFuel(prev => 
      prev.includes(fuel) ? prev.filter(f => f !== fuel) : [...prev, fuel]
    );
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

  const handleCarDetails = (car) => {
    setSelectedCar(car);
    setShowCarModal(true);
    window.dispatchEvent(new Event('modalOpen'));
  };

  const handleBooking = (car) => {
    setConsultationForm(prev => ({ ...prev, brand: `${car.brand} ${car.model}` }));
    setShowConsultationModal(true);
    window.dispatchEvent(new Event('modalOpen'));
  };

  const handleConsultationSubmit = (e) => {
    e.preventDefault();
    if (!consultationForm.name || !consultationForm.phone) {
      alert('Пожалуйста, заполните все обязательные поля');
      return;
    }
    alert('Спасибо за обращение! Мы свяжемся с вами в ближайшее время.');
    setShowConsultationModal(false);
    setConsultationForm({ name: '', phone: '', brand: '' });
    window.dispatchEvent(new Event('modalClose'));
  };

  const calculateLoan = () => {
    const { carPrice, downPayment, loanTerm, interestRate } = calculatorForm;
    
    if (!carPrice || !downPayment) {
      alert('Пожалуйста, заполните все поля');
      return;
    }

    const loanAmount = parseFloat(carPrice) - parseFloat(downPayment);
    const monthlyRate = parseFloat(interestRate) / 100 / 12;
    const numPayments = parseInt(loanTerm);
    
    const monthlyPayment = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / 
                          (Math.pow(1 + monthlyRate, numPayments) - 1);
    
    const totalAmount = monthlyPayment * numPayments;
    const totalInterest = totalAmount - loanAmount;

    setCalculatorResult({
      monthlyPayment: Math.round(monthlyPayment),
      totalAmount: Math.round(totalAmount),
      totalInterest: Math.round(totalInterest),
      loanAmount: Math.round(loanAmount)
    });
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('ru-RU').format(price) + ' ₽';
  };

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedBrands([]);
    setSelectedBodyTypes([]);
    setPriceRange({ min: 2200000, max: 6200000 });
    setSelectedYear('');
    setSelectedTransmission([]);
    setSelectedFuel([]);
    setSortBy('popularity');
  };

  const visibleCars = filteredCars.slice(0, visibleCount);

  return (
    <div className="new-cars-page">
      <Breadcrumbs />

      <section className="new-cars-hero">
        <div className="new-cars-container">
          <h1 className="new-cars-title">Новые автомобили в ABC AUTO</h1>
          <p className="new-cars-subtitle">Большой выбор новых автомобилей с гарантией и официальной поддержкой</p>
        </div>
      </section>

      <div className="new-cars-container">
        <div className="new-cars-controls">
          <div className="new-cars-search-section">
            <div className="new-cars-search-bar">
              <FaSearch className="new-cars-search-icon" />
              <input
                type="text"
                placeholder="Поиск по марке или модели..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <button 
              className="new-cars-filter-toggle"
              onClick={() => setShowFilters(!showFilters)}
            >
              <FaFilter />
              Фильтры
            </button>

            <select 
              className="new-cars-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="popularity">По популярности</option>
              <option value="price-asc">По цене (возрастание)</option>
              <option value="price-desc">По цене (убывание)</option>
              <option value="newness">По новизне</option>
            </select>
          </div>

          {showFilters && (
            <div className="new-cars-filters-panel">
              <div className="new-cars-filters-grid">
                <div className="new-cars-filter-group">
                  <h4>Марка</h4>
                  <div className="new-cars-filter-options">
                    {uniqueBrands.map(brand => (
                      <label key={brand} className="new-cars-filter-checkbox">
                        <input
                          type="checkbox"
                          checked={selectedBrands.includes(brand)}
                          onChange={() => handleBrandChange(brand)}
                        />
                        {brand}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="new-cars-filter-group">
                  <h4>Тип кузова</h4>
                  <div className="new-cars-filter-options">
                    {uniqueBodyTypes.map(bodyType => (
                      <label key={bodyType} className="new-cars-filter-checkbox">
                        <input
                          type="checkbox"
                          checked={selectedBodyTypes.includes(bodyType)}
                          onChange={() => handleBodyTypeChange(bodyType)}
                        />
                        {bodyType}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="new-cars-filter-group">
                  <h4>Цена</h4>
                  <div className="new-cars-price-range">
                    <input
                      type="range"
                      min="2200000"
                      max="6200000"
                      step="100000"
                      value={priceRange.min}
                      onChange={(e) => setPriceRange({...priceRange, min: parseInt(e.target.value)})}
                    />
                    <input
                      type="range"
                      min="2200000"
                      max="6200000"
                      step="100000"
                      value={priceRange.max}
                      onChange={(e) => setPriceRange({...priceRange, max: parseInt(e.target.value)})}
                    />
                    <div className="new-cars-price-labels">
                      <span>{formatPrice(priceRange.min)}</span>
                      <span>{formatPrice(priceRange.max)}</span>
                    </div>
                  </div>
                </div>

                <div className="new-cars-filter-group">
                  <h4>Коробка передач</h4>
                  <div className="new-cars-filter-options">
                    {uniqueTransmissions.map(transmission => (
                      <label key={transmission} className="new-cars-filter-checkbox">
                        <input
                          type="checkbox"
                          checked={selectedTransmission.includes(transmission)}
                          onChange={() => handleTransmissionChange(transmission)}
                        />
                        {transmission}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="new-cars-filter-group">
                  <h4>Топливо</h4>
                  <div className="new-cars-filter-options">
                    {uniqueFuels.map(fuel => (
                      <label key={fuel} className="new-cars-filter-checkbox">
                        <input
                          type="checkbox"
                          checked={selectedFuel.includes(fuel)}
                          onChange={() => handleFuelChange(fuel)}
                        />
                        {fuel}
                      </label>
                    ))}
                  </div>
                </div>
              </div>
              
              <button className="new-cars-reset-filters" onClick={resetFilters}>
                Сбросить фильтры
              </button>
            </div>
          )}
        </div>

        <div className="new-cars-results-info">
          <p>Найдено {filteredCars.length} автомобилей</p>
        </div>

        <div className="new-cars-grid">
          {visibleCars.map(car => (
            <div key={car.id} className="new-cars-card">
              <div className="new-cars-card-image">
                <img 
                  src={car.image} 
                  alt={`${car.brand} ${car.model}`}
                  className="new-cars-car-image"
                />
              </div>
              
              <div className="new-cars-card-content">
                <h3 className="new-cars-card-title">{car.brand} {car.model}</h3>
                <div className="new-cars-card-price">{formatPrice(car.price)}</div>
                
                <div className="new-cars-card-specs">
                  <div className="new-cars-spec-item">
                    <span>Коробка:</span> {car.transmission}
                  </div>
                  <div className="new-cars-spec-item">
                    <span>Двигатель:</span> {car.engine}
                  </div>
                  <div className="new-cars-spec-item">
                    <span>Мощность:</span> {car.power}
                  </div>
                  <div className="new-cars-spec-item">
                    <span>Расход:</span> {car.consumption}
                  </div>
                  <div className="new-cars-spec-item">
                    <span>Год:</span> {car.year}
                  </div>
                </div>
                
                <div className="new-cars-card-actions">
                  <button 
                    className="new-cars-btn-details"
                    onClick={() => handleCarDetails(car)}
                  >
                    <FaEye />
                    Подробнее
                  </button>
                  <button 
                    className="new-cars-btn-book"
                    onClick={() => handleBooking(car)}
                  >
                    <FaCalendarAlt />
                    Забронировать
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredCars.length > 9 && (
          <div className="new-cars-show-more">
            <button onClick={handleShowMore}>
              {showAll ? 'Свернуть' : 'Показать еще'}
            </button>
          </div>
        )}

        <section className="new-cars-advantages">
          <h2>Почему выбирают ABC AUTO</h2>
          <div className="new-cars-advantages-grid">
            <div className="new-cars-advantage-card">
              <FaCheckCircle />
              <h3>Официальные дилеры</h3>
              <p>Работаем напрямую с производителями</p>
            </div>
            <div className="new-cars-advantage-card">
              <FaShieldAlt />
              <h3>Гарантия и сервис</h3>
              <p>Полная гарантия и сервисное обслуживание</p>
            </div>
            <div className="new-cars-advantage-card">
              <FaHandshake />
              <h3>Честные цены</h3>
              <p>Прозрачное ценообразование без скрытых платежей</p>
            </div>
            <div className="new-cars-advantage-card">
              <FaWarehouse />
              <h3>Авто в наличии и под заказ</h3>
              <p>Большой выбор в наличии и возможность заказа</p>
            </div>
          </div>
        </section>

        <section className="new-cars-calculator">
          <h2>Рассчитать кредит или лизинг</h2>
          <div className="new-cars-calculator-form">
            <div className="new-cars-calculator-inputs">
              <div className="new-cars-input-group">
                <label>Стоимость автомобиля (₽)</label>
                <input
                  type="number"
                  value={calculatorForm.carPrice}
                  onChange={(e) => setCalculatorForm({...calculatorForm, carPrice: e.target.value})}
                  placeholder="3000000"
                />
              </div>
              <div className="new-cars-input-group">
                <label>Первый взнос (₽)</label>
                <input
                  type="number"
                  value={calculatorForm.downPayment}
                  onChange={(e) => setCalculatorForm({...calculatorForm, downPayment: e.target.value})}
                  placeholder="500000"
                />
              </div>
              <div className="new-cars-input-group">
                <label>Срок кредита (месяцы)</label>
                <select
                  value={calculatorForm.loanTerm}
                  onChange={(e) => setCalculatorForm({...calculatorForm, loanTerm: e.target.value})}
                >
                  <option value="12">12 месяцев</option>
                  <option value="24">24 месяца</option>
                  <option value="36">36 месяцев</option>
                  <option value="48">48 месяцев</option>
                  <option value="60">60 месяцев</option>
                </select>
              </div>
              <div className="new-cars-input-group">
                <label>Процентная ставка (%)</label>
                <input
                  type="number"
                  step="0.1"
                  value={calculatorForm.interestRate}
                  onChange={(e) => setCalculatorForm({...calculatorForm, interestRate: e.target.value})}
                  placeholder="12"
                />
              </div>
            </div>
            
            <button className="new-cars-calculate-btn" onClick={calculateLoan}>
              <FaCalculator />
              Рассчитать
            </button>

            {calculatorResult && (
              <div className="new-cars-calculator-result">
                <h3>Результат расчета</h3>
                <div className="new-cars-result-item">
                  <span>Сумма кредита:</span>
                  <strong>{formatPrice(calculatorResult.loanAmount)}</strong>
                </div>
                <div className="new-cars-result-item">
                  <span>Ежемесячный платеж:</span>
                  <strong>{formatPrice(calculatorResult.monthlyPayment)}</strong>
                </div>
                <div className="new-cars-result-item">
                  <span>Общая сумма:</span>
                  <strong>{formatPrice(calculatorResult.totalAmount)}</strong>
                </div>
                <div className="new-cars-result-item">
                  <span>Переплата:</span>
                  <strong>{formatPrice(calculatorResult.totalInterest)}</strong>
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="new-cars-consultation">
          <h2>Нужна консультация?</h2>
          <p>Поможем выбрать идеальный автомобиль для вас</p>
          <button 
            className="new-cars-consultation-btn"
            onClick={() => {
              setShowConsultationModal(true);
              window.dispatchEvent(new Event('modalOpen'));
            }}
          >
            Получить консультацию
          </button>
        </section>
      </div>

      {showCarModal && selectedCar && (
        <div className="new-cars-modal-overlay" onClick={() => {
          setShowCarModal(false);
          window.dispatchEvent(new Event('modalClose'));
        }}>
          <div className="new-cars-modal" onClick={(e) => e.stopPropagation()}>
            <div className="new-cars-modal-header">
              <h3>{selectedCar.brand} {selectedCar.model}</h3>
              <button onClick={() => {
                setShowCarModal(false);
                window.dispatchEvent(new Event('modalClose'));
              }}>
                <FaTimes />
              </button>
            </div>
            <div className="new-cars-modal-content">
              <div className="new-cars-modal-image">
                <img 
                  src={selectedCar.image} 
                  alt={`${selectedCar.brand} ${selectedCar.model}`}
                  className="new-cars-modal-car-image"
                />
              </div>
              <div className="new-cars-modal-details">
                <div className="new-cars-modal-price">{formatPrice(selectedCar.price)}</div>
                <div className="new-cars-modal-specs">
                  <div><strong>Тип кузова:</strong> {selectedCar.bodyType}</div>
                  <div><strong>Коробка передач:</strong> {selectedCar.transmission}</div>
                  <div><strong>Топливо:</strong> {selectedCar.fuel}</div>
                  <div><strong>Двигатель:</strong> {selectedCar.engine}</div>
                  <div><strong>Мощность:</strong> {selectedCar.power}</div>
                  <div><strong>Расход:</strong> {selectedCar.consumption}</div>
                  <div><strong>Год выпуска:</strong> {selectedCar.year}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {showConsultationModal && (
        <div className="new-cars-modal-overlay" onClick={() => {
          setShowConsultationModal(false);
          window.dispatchEvent(new Event('modalClose'));
        }}>
          <div className="new-cars-modal" onClick={(e) => e.stopPropagation()}>
            <div className="new-cars-modal-header">
              <h3>Получить консультацию</h3>
              <button onClick={() => {
                setShowConsultationModal(false);
                window.dispatchEvent(new Event('modalClose'));
              }}>
                <FaTimes />
              </button>
            </div>
            <form className="new-cars-consultation-form" onSubmit={handleConsultationSubmit}>
              <div className="new-cars-form-group">
                <input
                  type="text"
                  placeholder="Ваше имя *"
                  value={consultationForm.name}
                  onChange={(e) => setConsultationForm({...consultationForm, name: e.target.value})}
                  required
                />
              </div>
              <div className="new-cars-form-group">
                <input
                  type="tel"
                  placeholder="Телефон *"
                  value={consultationForm.phone}
                  onChange={(e) => setConsultationForm({...consultationForm, phone: e.target.value})}
                  required
                />
              </div>
              <div className="new-cars-form-group">
                <select
                  value={consultationForm.brand}
                  onChange={(e) => setConsultationForm({...consultationForm, brand: e.target.value})}
                >
                  <option value="">Выберите марку</option>
                  {uniqueBrands.map(brand => (
                    <option key={brand} value={brand}>{brand}</option>
                  ))}
                </select>
              </div>
              <button type="submit" className="new-cars-submit-btn">
                Отправить
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewCarsPage;
