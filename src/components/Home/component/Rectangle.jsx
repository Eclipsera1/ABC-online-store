import React, { useState, useEffect, useMemo } from 'react';
import { FaFilter, FaCar, FaCog, FaSearch, FaHeart, FaExchangeAlt, FaTrash, FaSort, FaLightbulb, FaHistory, FaTrophy, FaStar, FaGasPump, FaBolt, FaRoad, FaUndo, FaShoppingCart } from 'react-icons/fa';
import './../styles/Rectangle.css';

import AudiA4 from '../../carsImages/Audi-a4.JPG';
import TayotaCamry from '../../carsImages/Tayota.jpg';
import MercedesB from '../../carsImages/Mersedes-Benz.jpg';
import BMWX5  from '../../carsImages/Bmw-X5.avif';
import HindaCivic from '../../carsImages/Honda-Cvic.webp';
import LexusRX from '../../carsImages/Lexus-RX.jpg';
import FordFocus from '../../carsImages/Ford-Focus.jpg';
import VolkswagenPolo from '../../carsImages/Volkswagen-Polo.jpg';
import KiaRio from '../../carsImages/Kia-Rio.jpg';
import NissanQashqai from '../../carsImages/Nissan-Qashqai.jpg';
import HyundaiSolaris from '../../carsImages/Hyundai-Solaris.jpg';
import VolvoXC60 from '../../carsImages/Volvo XC60.jpg';
import MazdaCX5 from '../../carsImages/Mazda-CX-5.jpg';
import SkodaOctavia from '../../carsImages/Skoda Octavia.jpg';
import ChevroletCruze from '../../carsImages/Chevrolet-Cruze.jpg';
import RenaultDuster from '../../carsImages/Renault-Duster.jpg';
import HavalF7 from '../../carsImages/Haval-F7.jpg';
import MitsubishiOutlander from '../../carsImages/Mitsubishi-Outlander.jpg';
import CheryTiggo7 from '../../carsImages/Chery-Tiggo-7.jpg';
import SubaruForester from '../../carsImages/Subaru-Forester.jpg';
import InfinitiQX50 from '../../carsImages/Infiniti QX50.jpg';
import Peugeot308 from '../../carsImages/Peugeot-308.jpg';
import CitroenC4 from '../../carsImages/Citroen-C4.jpg';
import OpelAstra from '../../carsImages/Opel-Astra-car.jpg';
import GeelyAtlas from '../../carsImages/Geely-Atlas.jpg';
import SuzukiVitara from '../../carsImages/Suzuki-Vitara.jpg';
import ExeedTXL from '../../carsImages/Exeed-TXL.jpg';
import FiatDucato from '../../carsImages/Fiat-Ducato-car.jpg';
import LadaVesta from '../../carsImages/Lada-Vesta.jpg';
import DatsunONDO from '../../carsImages/Datsun-on-DO.jpg';

export default function Rectangle() {
  // Filter states
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedBodyTypes, setSelectedBodyTypes] = useState([]);
  const [transmission, setTransmission] = useState('');
  const [priceRange, setPriceRange] = useState([0, 5000000]);
  const [yearRange, setYearRange] = useState([2010, 2024]);
  const [mileageRange, setMileageRange] = useState([0, 300000]);
  const [resultsCount, setResultsCount] = useState(0);
  const [filteredCars, setFilteredCars] = useState([]);

  // Новые состояния
  const [compareList, setCompareList] = useState([]);
  const [sortBy, setSortBy] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [searchHistory, setSearchHistory] = useState([]);
  const [showTopCars, setShowTopCars] = useState(false);
  const [fuelConsumption, setFuelConsumption] = useState([0, 20]);
  const [power, setPower] = useState([0, 500]);
  const [driveType, setDriveType] = useState('');
  const [condition, setCondition] = useState('');
  const [showRecommendations, setShowRecommendations] = useState(false);

  // Sample car data for filtering with images
  const [allCars] = useState([
    { id: 1, brand: 'Audi', model: 'A4', bodyType: 'Седан', transmission: 'Автомат', price: 2800000, year: 2023, mileage: 15000, image: AudiA4 },
    { id: 2, brand: 'Toyota', model: 'Camry', bodyType: 'Седан', transmission: 'Автомат', price: 2500000, year: 2023, mileage: 5000, image: TayotaCamry },
    { id: 3, brand: 'Mercedes', model: 'B-Class', bodyType: 'Хэтчбек', transmission: 'Автомат', price: 3200000, year: 2023, mileage: 10000, image: MercedesB },
    { id: 4, brand: 'BMW', model: 'X5', bodyType: 'Кроссовер', transmission: 'Автомат', price: 4500000, year: 2022, mileage: 25000, image: BMWX5 },
    { id: 5, brand: 'Honda', model: 'Civic', bodyType: 'Седан', transmission: 'Механика', price: 1800000, year: 2023, mileage: 0, image: HindaCivic },
    { id: 6, brand: 'Lexus', model: 'RX', bodyType: 'Кроссовер', transmission: 'Автомат', price: 5200000, year: 2023, mileage: 8000, image: LexusRX },
    { id: 7, brand: 'Ford', model: 'Focus', bodyType: 'Хэтчбек', transmission: 'Автомат', price: 1600000, year: 2021, mileage: 45000, image: FordFocus },
    { id: 8, brand: 'Volkswagen', model: 'Polo', bodyType: 'Хэтчбек', transmission: 'Автомат', price: 1450000, year: 2023, mileage: 0, image: VolkswagenPolo },
    { id: 9, brand: 'Kia', model: 'Rio', bodyType: 'Седан', transmission: 'Механика', price: 1200000, year: 2023, mileage: 0, image: KiaRio },
    { id: 10, brand: 'Nissan', model: 'Qashqai', bodyType: 'Кроссовер', transmission: 'Вариатор', price: 2300000, year: 2022, mileage: 30000, image: NissanQashqai },
    { id: 11, brand: 'Hyundai', model: 'Solaris', bodyType: 'Седан', transmission: 'Автомат', price: 1350000, year: 2023, mileage: 15000, image: HyundaiSolaris },
    { id: 12, brand: 'Volvo', model: 'XC60', bodyType: 'Кроссовер', transmission: 'Автомат', price: 3800000, year: 2022, mileage: 20000, image: VolvoXC60 },
    { id: 13, brand: 'Mazda', model: 'CX-5', bodyType: 'Кроссовер', transmission: 'Автомат', price: 2600000, year: 2023, mileage: 12000, image: MazdaCX5 },
    { id: 14, brand: 'Skoda', model: 'Octavia', bodyType: 'Седан', transmission: 'Робот', price: 1900000, year: 2022, mileage: 25000, image: SkodaOctavia },
    { id: 15, brand: 'Chevrolet', model: 'Cruze', bodyType: 'Седан', transmission: 'Автомат', price: 1700000, year: 2021, mileage: 35000, image: ChevroletCruze },
    { id: 16, brand: 'Renault', model: 'Duster', bodyType: 'Кроссовер', transmission: 'Механика', price: 1400000, year: 2022, mileage: 28000, image: RenaultDuster },
    { id: 17, brand: 'Haval', model: 'F7', bodyType: 'Кроссовер', transmission: 'Автомат', price: 2100000, year: 2023, mileage: 5000, image: HavalF7 },
    { id: 18, brand: 'Mitsubishi', model: 'Outlander', bodyType: 'Кроссовер', transmission: 'Вариатор', price: 2700000, year: 2022, mileage: 22000, image: MitsubishiOutlander },
    { id: 19, brand: 'Chery', model: 'Tiggo 7', bodyType: 'Кроссовер', transmission: 'Автомат', price: 1800000, year: 2023, mileage: 8000, image: CheryTiggo7 },
    { id: 20, brand: 'Subaru', model: 'Forester', bodyType: 'Кроссовер', transmission: 'Вариатор', price: 3100000, year: 2022, mileage: 18000, image: SubaruForester },
    { id: 21, brand: 'Infiniti', model: 'QX50', bodyType: 'Кроссовер', transmission: 'Вариатор', price: 3600000, year: 2021, mileage: 32000, image: InfinitiQX50 },
    { id: 22, brand: 'Peugeot', model: '308', bodyType: 'Хэтчбек', transmission: 'Автомат', price: 1900000, year: 2022, mileage: 24000, image: Peugeot308 },
    { id: 23, brand: 'Citroen', model: 'C4', bodyType: 'Хэтчбек', transmission: 'Автомат', price: 1750000, year: 2021, mileage: 38000, image: CitroenC4 },
    { id: 24, brand: 'Opel', model: 'Astra', bodyType: 'Хэтчбек', transmission: 'Механика', price: 1600000, year: 2020, mileage: 45000, image: OpelAstra },
    { id: 25, brand: 'Geely', model: 'Atlas', bodyType: 'Кроссовер', transmission: 'Автомат', price: 2200000, year: 2023, mileage: 6000, image: GeelyAtlas },
    { id: 26, brand: 'Suzuki', model: 'Vitara', bodyType: 'Кроссовер', transmission: 'Автомат', price: 2000000, year: 2022, mileage: 26000, image: SuzukiVitara },
    { id: 27, brand: 'Exeed', model: 'TXL', bodyType: 'Кроссовер', transmission: 'Автомат', price: 2400000, year: 2023, mileage: 4000, image: ExeedTXL },
    { id: 28, brand: 'Fiat', model: 'Ducato', bodyType: 'Минивэн', transmission: 'Механика', price: 2800000, year: 2021, mileage: 40000, image: FiatDucato },
    { id: 29, brand: 'Lada', model: 'Vesta', bodyType: 'Седан', transmission: 'Механика', price: 950000, year: 2023, mileage: 0, image: LadaVesta },
    { id: 30, brand: 'Datsun', model: 'on-DO', bodyType: 'Седан', transmission: 'Механика', price: 800000, year: 2020, mileage: 55000, image: DatsunONDO }
  ]);

  // Состояния для аккордеонов
  const [expandedSections, setExpandedSections] = useState({
    basic: true,
    advanced: false,
    actions: false,
    history: false
  });

  // ⬇️ ДИНАМИЧЕСКИЙ СПИСОК МАРОК ТОЛЬКО ПО ТЕМ, ЧТО ЕСТЬ В allCars (с реальными фото)
  const brands = useMemo(
    () => [...new Set(allCars.map(car => car.brand))],
    [allCars]
  );

  const bodyTypes = [
    'Седан', 'Хэтчбек', 'Универсал', 'Кроссовер', 'SUV', 'Минивэн', 'Пикап', 'Купе', 'Кабриолет'
  ];

  const transmissions = [
    'Механика', 'Автомат', 'Робот', 'Вариатор'
  ];

  const driveTypes = [
    'Передний', 'Задний', 'Полный'
  ];

  const conditions = [
    'Новый', 'Б/У'
  ];

  const topCars = [
    { id: 1, brand: 'Toyota', model: 'Camry', popularity: 95, image: TayotaCamry, price: '2,500,000 сом' },
    { id: 2, brand: 'Hyundai', model: 'Solaris', popularity: 89, image: HyundaiSolaris, price: '1,350,000 сом' },
    { id: 3, brand: 'Kia', model: 'Rio', popularity: 87, image: KiaRio, price: '1,200,000 сом' },
    { id: 4, brand: 'Volkswagen', model: 'Polo', popularity: 85, image: VolkswagenPolo, price: '1,450,000 сом' },
    { id: 5, brand: 'BMW', model: 'X5', popularity: 83, image: BMWX5, price: '4,500,000 сом' }
  ];

  const priceLabels = ['0', '500т', '800т', '1,1м', '1,4м', '1,7м', '2м', '2,3м', '2,7м', '3м'];

  const mockCarData = [
    { id: 1, brand: 'Toyota', model: 'Camry', price: '1 500 000', bodyType: 'Седан', transmission: 'Автомат', condition: 'Новый', driveType: 'Передний', fuelConsumption: 8, power: 200 },
    { id: 2, brand: 'Hyundai', model: 'Elantra', price: '1 200 000', bodyType: 'Седан', transmission: 'Автомат', condition: 'Новый', driveType: 'Передний', fuelConsumption: 7, power: 180 },
    { id: 3, brand: 'Kia', model: 'Rio', price: '900 000', bodyType: 'Хэтчбек', transmission: 'Механика', condition: 'Новый', driveType: 'Передний', fuelConsumption: 6, power: 160 },
    { id: 4, brand: 'Volkswagen', model: 'Polo', price: '1 000 000', bodyType: 'Хэтчбек', transmission: 'Автомат', condition: 'Новый', driveType: 'Передний', fuelConsumption: 7, power: 170 },
    { id: 5, brand: 'Skoda', model: 'Rapid', price: '800 000', bodyType: 'Седан', transmission: 'Механика', condition: 'Новый', driveType: 'Передний', fuelConsumption: 6, power: 150 },
  ];

  const handleBrandChange = (brand) => {
    setSelectedBrands(prev =>
      prev.includes(brand)
        ? prev.filter(b => b !== brand)
        : [...prev, brand]
    );
  };

  const handleBodyTypeChange = (bodyType) => {
    setSelectedBodyTypes(prev =>
      prev.includes(bodyType)
        ? prev.filter(b => b !== bodyType)
        : [...prev, bodyType]
    );
  };

  const resetAllFilters = () => {
    setSelectedBrands([]);
    setSelectedBodyTypes([]);
    setTransmission('');
    setPriceRange([0, 5000000]);
    setYearRange([2010, 2024]);
    setMileageRange([0, 300000]);
    setSortBy('');
    setCondition('');
    setDriveType('');
  };

  const selectAllBrands = () => {
    setSelectedBrands(selectedBrands.length === brands.length ? [] : brands);
  };

  const handlePriceChange = (index, value) => {
    const newRange = [...priceRange];
    newRange[index] = parseInt(value, 10);
    setPriceRange(newRange);
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // Brand information database
  const brandDatabase = {
    'Audi': { country: 'Германия', founded: '1909', price: '2,800,000 сом', image: AudiA4 },
    'Toyota': { country: 'Япония', founded: '1937', price: '2,500,000 сом', image: TayotaCamry },
    'Mercedes': { country: 'Германия', founded: '1926', price: '3,200,000 сом', image: MercedesB },
    'BMW': { country: 'Германия', founded: '1916', price: '4,500,000 сом', image: BMWX5 },
    'Honda': { country: 'Япония', founded: '1948', price: '1,800,000 сом', image: HindaCivic },
    'Lexus': { country: 'Япония', founded: '1989', price: '5,200,000 сом', image: LexusRX },
    'Ford': { country: 'США', founded: '1903', price: '1,600,000 сом', image: FordFocus },
    'Volkswagen': { country: 'Германия', founded: '1937', price: '1,450,000 сом', image: VolkswagenPolo },
    'Kia': { country: 'Южная Корея', founded: '1944', price: '1,200,000 сом', image: KiaRio },
    'Nissan': { country: 'Япония', founded: '1933', price: '2,300,000 сом', image: NissanQashqai },
    'Hyundai': { country: 'Южная Корея', founded: '1967', price: '1,350,000 сом', image: HyundaiSolaris },
    'Volvo': { country: 'Швеция', founded: '1927', price: '3,800,000 сом', image: VolvoXC60 },
    'Mazda': { country: 'Япония', founded: '1920', price: '2,600,000 сом', image: MazdaCX5 },
    'Skoda': { country: 'Чехия', founded: '1895', price: '1,900,000 сом', image: SkodaOctavia },
    'Chevrolet': { country: 'США', founded: '1911', price: '1,700,000 сом', image: ChevroletCruze },
    'Renault': { country: 'Франция', founded: '1899', price: '1,400,000 сом', image: RenaultDuster },
    'Haval': { country: 'Китай', founded: '2013', price: '2,100,000 сом', image: HavalF7 },
    'Mitsubishi': { country: 'Япония', founded: '1970', price: '2,700,000 сом', image: MitsubishiOutlander },
    'Chery': { country: 'Китай', founded: '1997', price: '1,800,000 сом', image: CheryTiggo7 },
    'Subaru': { country: 'Япония', founded: '1953', price: '3,100,000 сом', image: SubaruForester },
    'Infiniti': { country: 'Япония', founded: '1989', price: '3,600,000 сом', image: InfinitiQX50 },
    'Peugeot': { country: 'Франция', founded: '1810', price: '1,900,000 сом', image: Peugeot308 },
    'Citroen': { country: 'Франция', founded: '1919', price: '1,750,000 сом', image: CitroenC4 },
    'Opel': { country: 'Германия', founded: '1862', price: '1,600,000 сом', image: OpelAstra },
    'Geely': { country: 'Китай', founded: '1986', price: '2,200,000 сом', image: GeelyAtlas },
    'Suzuki': { country: 'Япония', founded: '1909', price: '2,000,000 сом', image: SuzukiVitara },
    'Exeed': { country: 'Китай', founded: '2018', price: '2,400,000 сом', image: ExeedTXL },
    'Fiat': { country: 'Италия', founded: '1899', price: '2,800,000 сом', image: FiatDucato },
    'Lada': { country: 'Россия', founded: '1966', price: '950,000 сом', image: LadaVesta },
    'Datsun': { country: 'Япония', founded: '1931', price: '800,000 сом', image: DatsunONDO }
  };

  const getBrandInfo = (brand) => {
    return brandDatabase[brand] || { country: 'Неизвестно', founded: 'Неизвестно', price: 'По запросу', image: null };
  };

  const clearCompare = () => {
    setCompareList([]);
  };

  const removeFromCompare = (carId) => {
    setCompareList(prev => prev.filter(id => id !== carId));
  };

  const addToCompare = (carId) => {
    if (!compareList.includes(carId) && compareList.length < 3) {
      setCompareList(prev => [...prev, carId]);
    }
  };

  const toggleFavorite = (carId) => {
    setFavorites(prev =>
      prev.includes(carId)
        ? prev.filter(id => id !== carId)
        : [...prev, carId]
    );
  };

  const addToCart = (carId) => {
    console.log('Added to cart:', carId);
  };

  const applyHistorySearch = (searchParams) => {
    setSelectedBrands(searchParams.brands || []);
    setSelectedBodyTypes(searchParams.bodyTypes || []);
    setTransmission(searchParams.transmission || '');
    setPriceRange(searchParams.priceRange || [0, 5000000]);
  };

  const showResults = () => {
    console.log('Showing results for:', { selectedBrands, selectedBodyTypes, transmission, priceRange });
    // при желании можно пушить в историю
    // setSearchHistory(prev => [{ id: Date.now(), params: { brands: selectedBrands, bodyTypes: selectedBodyTypes, transmission, priceRange }, timestamp: new Date().toLocaleString() }, ...prev]);
  };

  const getRecommendations = () => {
    return allCars.slice(0, 3);
  };

  const filterCars = () => {
    let filtered = allCars;

    // Brand filter
    if (selectedBrands.length > 0) {
      filtered = filtered.filter(car => selectedBrands.includes(car.brand));
    }

    // Body type filter
    if (selectedBodyTypes.length > 0) {
      filtered = filtered.filter(car => selectedBodyTypes.includes(car.bodyType));
    }

    // Transmission filter
    if (transmission) {
      filtered = filtered.filter(car => car.transmission === transmission);
    }

    // Price range filter
    filtered = filtered.filter(car => car.price >= priceRange[0] && car.price <= priceRange[1]);

    // Year range filter
    filtered = filtered.filter(car => car.year >= yearRange[0] && car.year <= yearRange[1]);

    // Mileage range filter
    filtered = filtered.filter(car => car.mileage >= mileageRange[0] && car.mileage <= mileageRange[1]);

    // Доп. фильтры (по желанию можно привязать реальные поля в allCars)
    // Состояние, расход, мощность, привод — сейчас декоративные

    // Сортировка
    if (sortBy) {
      const sorted = [...filtered];
      switch (sortBy) {
        case 'price-asc': sorted.sort((a, b) => a.price - b.price); break;
        case 'price-desc': sorted.sort((a, b) => b.price - a.price); break;
        case 'mileage-asc': sorted.sort((a, b) => a.mileage - b.mileage); break;
        case 'mileage-desc': sorted.sort((a, b) => b.mileage - a.mileage); break;
        case 'year-asc': sorted.sort((a, b) => a.year - b.year); break;
        case 'year-desc': sorted.sort((a, b) => b.year - a.year); break;
        default: break;
      }
      filtered = sorted;
    }

    return filtered;
  };

  useEffect(() => {
    const filtered = filterCars();
    setFilteredCars(filtered);
    setResultsCount(filtered.length);
  // добавил sortBy и остальные, чтобы изменения сразу отражались
  }, [selectedBrands, selectedBodyTypes, transmission, priceRange, yearRange, mileageRange, sortBy, condition, driveType, fuelConsumption, power, allCars]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('ru-RU').format(price) + ' сом';
  };

  return (
    <section className='rectangle-section'>
      {/* Верхняя секция - Сетка брендов */}
      <div className='brands-panel'>
        <div className='brands-header'>
          <h3 className='brands-title'>
            <FaCar className='brands-icon' />
            Выберите бренды
          </h3>
          <button
            className={`select-all-brands ${selectedBrands.length === brands.length ? 'active' : ''}`}
            onClick={selectAllBrands}
          >
            {selectedBrands.length === brands.length ? 'Снять все' : 'Выбрать все'}
          </button>
        </div>

        <div className='brands-grid'>
          {brands.map((brand) => (
            <div
              key={brand}
              className={`brand-item ${selectedBrands.includes(brand) ? 'selected' : ''}`}
              onClick={() => handleBrandChange(brand)}
            >
              <div className='brand-checkbox'>
                <input
                  type="checkbox"
                  checked={selectedBrands.includes(brand)}
                  onChange={() => handleBrandChange(brand)}
                />
                <label>{brand}</label>
              </div>
            </div>
          ))}
        </div>

        <div className='brands-summary'>
          <span>Выбрано: {selectedBrands.length} из {brands.length}</span>
        </div>
      </div>

      {/* Информация о выбранных брендах */}
      {selectedBrands.length > 0 && (
        <div className='brand-info-panel'>
          <div className='brand-info-header'>
            <h3>Информация о выбранных марках</h3>
          </div>
          <div className='brand-info-grid'>
            {selectedBrands.map((brand) => (
              <div key={brand} className='brand-info-card'>
                <div className='brand-info-name'>{brand}</div>
                <div className='brand-info-details'>
                  <div className='brand-info-image'>
                    {getBrandInfo(brand).image && (
                      <img
                        src={getBrandInfo(brand).image}
                        alt={brand}
                        className='brand-car-image'
                      />
                    )}
                  </div>
                  <div className='brand-info-item'>
                    <span className='info-label'>Страна:</span>
                    <span className='info-value'>{getBrandInfo(brand).country}</span>
                  </div>
                  <div className='brand-info-item'>
                    <span className='info-label'>Основан:</span>
                    <span className='info-value'>{getBrandInfo(brand).founded}</span>
                  </div>
                  <div className='brand-info-item'>
                    <span className='info-label'>Цена:</span>
                    <span className='info-value'>{getBrandInfo(brand).price}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Нижняя секция - Фильтры */}
      <div className='filters-panel'>
        <div className='panel-header'>
          <h2 className='panel-title'>
            <FaFilter className='panel-icon' />
            Быстрый подбор авто
          </h2>
          <p className='panel-subtitle'>Найдите свой идеальный автомобиль</p>
        </div>

        {/* Filter Statistics */}
        <div className='filter-stats'>
          <div className='stats-item'>
            <span className='stats-label'>Найдено автомобилей:</span>
            <span className='stats-value'>{resultsCount}</span>
          </div>
          <div className='stats-item'>
            <span className='stats-label'>Выбрано брендов:</span>
            <span className='stats-value'>{selectedBrands.length}</span>
          </div>
          <div className='stats-item'>
            <span className='stats-label'>Типов кузова:</span>
            <span className='stats-value'>{selectedBodyTypes.length}</span>
          </div>
          <button className='reset-filters-btn' onClick={resetAllFilters}>
            <FaUndo /> Сбросить фильтры
          </button>
        </div>

        {/* Price Range Filter */}
        <div className='price-section'>
          <div className='price-title'>
            <FaFilter className='price-icon' />
            Цена: {formatPrice(priceRange[0])} - {formatPrice(priceRange[1])}
          </div>
          <div className='price-slider-container'>
            <div className='dual-slider'>
              <input
                type="range"
                min="0"
                max="5000000"
                step="50000"
                value={priceRange[0]}
                onChange={(e) => setPriceRange([parseInt(e.target.value, 10), priceRange[1]])}
                className='range-slider price-slider-min'
              />
              <input
                type="range"
                min="0"
                max="5000000"
                step="50000"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value, 10)])}
                className='range-slider price-slider-max'
              />
            </div>
            <div className='price-labels'>
              <span>{formatPrice(priceRange[0])}</span>
              <span>{formatPrice(priceRange[1])}</span>
            </div>
          </div>
        </div>

        {/* Year Range Filter */}
        <div className='year-section'>
          <div className='year-title'>
            <FaCar className='year-icon' />
            Год выпуска: {yearRange[0]} - {yearRange[1]}
          </div>
          <div className='year-slider-container'>
            <div className='dual-slider'>
              <input
                type="range"
                min="2010"
                max="2024"
                step="1"
                value={yearRange[0]}
                onChange={(e) => setYearRange([parseInt(e.target.value, 10), yearRange[1]])}
                className='range-slider year-slider-min'
              />
              <input
                type="range"
                min="2010"
                max="2024"
                step="1"
                value={yearRange[1]}
                onChange={(e) => setYearRange([yearRange[0], parseInt(e.target.value, 10)])}
                className='range-slider year-slider-max'
              />
            </div>
            <div className='year-labels'>
              <span>{yearRange[0]}</span>
              <span>{yearRange[1]}</span>
            </div>
          </div>
        </div>

        {/* Mileage Range Filter */}
        <div className='mileage-section'>
          <div className='mileage-title'>
            <FaRoad className='mileage-icon' />
            Пробег: {mileageRange[0].toLocaleString()} - {mileageRange[1].toLocaleString()} км
          </div>
          <div className='mileage-slider-container'>
            <div className='dual-slider'>
              <input
                type="range"
                min="0"
                max="300000"
                step="5000"
                value={mileageRange[0]}
                onChange={(e) => setMileageRange([parseInt(e.target.value, 10), mileageRange[1]])}
                className='range-slider mileage-slider-min'
              />
              <input
                type="range"
                min="0"
                max="300000"
                step="5000"
                value={mileageRange[1]}
                onChange={(e) => setMileageRange([mileageRange[0], parseInt(e.target.value, 10)])}
                className='range-slider mileage-slider-max'
              />
            </div>
            <div className='mileage-labels'>
              <span>{mileageRange[0].toLocaleString()} км</span>
              <span>{mileageRange[1].toLocaleString()} км</span>
            </div>
          </div>
        </div>

        {/* Body Type Filter */}
        <div className='body-type-section'>
          <div className='body-type-title'>
            <FaCar className='body-type-icon' />
            Тип кузова
          </div>
          <div className='body-type-checkboxes'>
            {bodyTypes.map(type => (
              <label key={type} className='body-type-checkbox'>
                <input
                  type="checkbox"
                  checked={selectedBodyTypes.includes(type)}
                  onChange={() => handleBodyTypeChange(type)}
                />
                <span className='checkbox-label'>{type}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Выбор коробки передач */}
        <div className='transmission-section'>
          <div className='transmission-title'>
            <FaCog className='transmission-icon' />
            Коробка передач
          </div>
          <select
            className='transmission-select'
            value={transmission}
            onChange={(e) => setTransmission(e.target.value)}
          >
            <option value="">Выберите коробку передач</option>
            {transmissions.map(trans => (
              <option key={trans} value={trans}>{trans}</option>
            ))}
          </select>
        </div>

        {/* Filtered Cars Display */}
        <div className='filtered-cars-section'>
          <h3 className='filtered-cars-title'>Результаты поиска ({resultsCount})</h3>
          {resultsCount === 0 ? (
            <div className='no-results'>
              <p>Нет подходящих автомобилей</p>
              <p>Попробуйте изменить параметры поиска</p>
            </div>
          ) : (
            <div className='cars-grid'>
              {filteredCars.slice(0, 6).map(car => (
                <div key={car.id} className='car-card'>
                  <div className='car-image-container'>
                    <img
                      src={car.image}
                      alt={`${car.brand} ${car.model}`}
                      className='car-image'
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    <div className='car-image-placeholder' style={{display: 'none'}}>
                      <FaCar className='car-placeholder-icon' />
                    </div>
                  </div>
                  <div className='car-info'>
                    <h4 className='car-title'>{car.brand} {car.model}</h4>
                    <div className='car-details'>
                      <span className='car-detail'>{car.year} г.</span>
                      <span className='car-detail'>{car.bodyType}</span>
                      <span className='car-detail'>{car.transmission}</span>
                    </div>
                    <div className='car-mileage'>{car.mileage.toLocaleString()} км</div>
                    <div className='car-price'>{formatPrice(car.price)}</div>
                    <div className='car-actions'>
                      <button
                        className={`car-btn favorite-btn ${favorites.includes(car.id) ? 'active' : ''}`}
                        onClick={() => toggleFavorite(car.id)}
                      >
                        <FaHeart />
                      </button>
                      <button
                        className='car-btn cart-btn'
                        onClick={() => addToCart(car.id)}
                      >
                        <FaShoppingCart /> В корзину
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Аккордеон: Расширенные фильтры */}
        <div className='accordion-section'>
          <div
            className='accordion-header'
            onClick={() => toggleSection('advanced')}
          >
            <span className='accordion-title'>
              <FaCog className='accordion-icon' />
              Расширенные фильтры
            </span>
            <span className={`accordion-arrow ${expandedSections.advanced ? 'expanded' : ''}`}>
              ▼
            </span>
          </div>

          {expandedSections.advanced && (
            <div className='accordion-content'>
              {/* Состояние авто */}
              <div className='filter-row'>
                <div className='filter-label'>
                  <FaStar className='filter-icon' />
                  Состояние
                </div>
                <div className='condition-buttons'>
                  {conditions.map(cond => (
                    <button
                      key={cond}
                      className={`condition-btn ${condition === cond ? 'active' : ''}`}
                      onClick={() => setCondition(condition === cond ? '' : cond)}
                    >
                      {cond}
                    </button>
                  ))}
                </div>
              </div>

              {/* Расход топлива */}
              <div className='filter-row'>
                <div className='filter-label'>
                  <FaGasPump className='filter-icon' />
                  Расход: {fuelConsumption[0]} - {fuelConsumption[1]} л/100км
                </div>
                <div className='dual-slider'>
                  <input
                    type="range"
                    min="0"
                    max="20"
                    value={fuelConsumption[0]}
                    onChange={(e) => setFuelConsumption([parseInt(e.target.value, 10), fuelConsumption[1]])}
                    className='range-slider'
                  />
                  <input
                    type="range"
                    min="0"
                    max="20"
                    value={fuelConsumption[1]}
                    onChange={(e) => setFuelConsumption([fuelConsumption[0], parseInt(e.target.value, 10)])}
                    className='range-slider'
                  />
                </div>
              </div>

              {/* Мощность */}
              <div className='filter-row'>
                <div className='filter-label'>
                  <FaBolt className='filter-icon' />
                  Мощность: {power[0]} - {power[1]} л.с.
                </div>
                <div className='dual-slider'>
                  <input
                    type="range"
                    min="0"
                    max="500"
                    value={power[0]}
                    onChange={(e) => setPower([parseInt(e.target.value, 10), power[1]])}
                    className='range-slider'
                  />
                  <input
                    type="range"
                    min="0"
                    max="500"
                    value={power[1]}
                    onChange={(e) => setPower([power[0], parseInt(e.target.value, 10)])}
                    className='range-slider'
                  />
                </div>
              </div>

              {/* Тип привода */}
              <div className='filter-row'>
                <div className='filter-label'>
                  <FaRoad className='filter-icon' />
                  Тип привода
                </div>
                <select
                  className='compact-select'
                  value={driveType}
                  onChange={(e) => setDriveType(e.target.value)}
                >
                  <option value="">Выберите привод</option>
                  {driveTypes.map(drive => (
                    <option key={drive} value={drive}>{drive}</option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Аккордеон: Действия и сортировка */}
        <div className='accordion-section'>
          <div
            className='accordion-header'
            onClick={() => toggleSection('actions')}
          >
            <span className='accordion-title'>
              <FaSort className='accordion-icon' />
              Действия и сортировка
            </span>
            <span className={`accordion-arrow ${expandedSections.actions ? 'expanded' : ''}`}>
              ▼
            </span>
          </div>

          {expandedSections.actions && (
            <div className='accordion-content'>
              {/* Сортировка */}
              <div className='filter-row'>
                <div className='filter-label'>
                  <FaSort className='filter-icon' />
                  Сортировка
                </div>
                <select
                  className='compact-select'
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="">Без сортировки</option>
                  <option value="price-asc">Цена ↑</option>
                  <option value="price-desc">Цена ↓</option>
                  <option value="mileage-asc">Пробег ↑</option>
                  <option value="mileage-desc">Пробег ↓</option>
                  <option value="year-asc">Год ↑</option>
                  <option value="year-desc">Год ↓</option>
                </select>
              </div>

              {/* Быстрые действия */}
              <div className='action-buttons'>
                <button
                  className='action-btn primary'
                  onClick={showResults}
                >
                  <FaSearch className='btn-icon' />
                  Показать результаты
                </button>
                <button
                  className='action-btn secondary'
                  onClick={resetAllFilters}
                >
                  <FaUndo className='btn-icon' />
                  Сбросить
                </button>
                <button
                  className='action-btn secondary'
                  onClick={() => setShowRecommendations(!showRecommendations)}
                >
                  <FaLightbulb className='btn-icon' />
                  Рекомендации
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Панель сравнения */}
        {compareList.length > 0 && (
          <div className='compare-panel'>
            <div className='compare-header'>
              <FaExchangeAlt className='compare-icon' />
              <span>Сравнение ({compareList.length}/3)</span>
              <button className='compare-clear' onClick={clearCompare}>
                <FaTrash />
              </button>
            </div>
            <div className='compare-items'>
              {compareList.map(carId => (
                <div key={carId} className='compare-item'>
                  Авто #{carId}
                  <button onClick={() => removeFromCompare(carId)}>×</button>
                </div>
              ))}
            </div>
            {compareList.length >= 2 && (
              <button className='compare-btn'>
                Сравнить выбранные
              </button>
            )}
          </div>
        )}

        {/* Информационная панель */}
        <div className='filters-info'>
          <div className='filters-info-title'>Статистика поиска</div>
          <div className='filters-stats'>
            <div className='filter-stat'>
              <div className='filter-stat-value'>{resultsCount}</div>
              <div className='filter-stat-label'>Найдено авто</div>
            </div>
            <div className='filter-stat'>
              <div className='filter-stat-value'>{selectedBrands.length}</div>
              <div className='filter-stat-label'>Выбрано брендов</div>
            </div>
            <div className='filter-stat'>
              <div className='filter-stat-value'>{selectedBodyTypes.length}</div>
              <div className='filter-stat-label'>Тип кузова</div>
            </div>
          </div>
        </div>

        {/* Быстрые действия */}
        <div className='quick-actions'>
          <h3>Быстрые действия</h3>
          <div className='quick-actions-grid'>
            <div className='quick-action-item' onClick={() => setShowTopCars(!showTopCars)}>
              <FaTrophy className='quick-action-icon' />
              <div className='quick-action-title'>Топ-10 популярных</div>
              <div className='quick-action-text'>Часто выбираемые авто</div>
            </div>
            <div className='quick-action-item' onClick={() => setShowRecommendations(!showRecommendations)}>
              <FaLightbulb className='quick-action-icon' />
              <div className='quick-action-title'>Рекомендации</div>
              <div className='quick-action-text'>Подбор по вашим критериям</div>
            </div>
            <div className='quick-action-item'>
              <FaHeart className={`quick-action-icon ${favorites.length > 0 ? 'active' : ''}`} />
              <div className='quick-action-title'>Избранное ({favorites.length})</div>
              <div className='quick-action-text'>Сохраненные авто</div>
            </div>
            <div className='quick-action-item' onClick={() => addToCompare(Date.now())}>
              <FaExchangeAlt className='quick-action-icon' />
              <div className='quick-action-title'>Добавить к сравнению</div>
              <div className='quick-action-text'>Сравните характеристики</div>
            </div>
          </div>
        </div>

        {/* История поиска */}
        {searchHistory.length > 0 && (
          <div className='search-history'>
            <div className='history-header'>
              <FaHistory className='history-icon' />
              <span>История поиска</span>
            </div>
            <div className='history-items'>
              {searchHistory.slice(0, 3).map(search => (
                <div key={search.id} className='history-item' onClick={() => applyHistorySearch(search.params)}>
                  <div className='history-info'>
                    <div className='history-brands'>
                      {search.params.brands.length > 0 ? `${search.params.brands.slice(0, 2).join(', ')}${search.params.brands.length > 2 ? '...' : ''}` : 'Все бренды'}
                    </div>
                    <div className='history-time'>{search.timestamp}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Топ популярных авто */}
        {showTopCars && (
          <div className='top-cars'>
            <div className='top-cars-header'>
              <FaTrophy className='top-cars-icon' />
              <span>Топ-5 популярных авто</span>
            </div>
            <div className='top-cars-list'>
              {topCars.map(car => (
                <div key={car.id} className='top-car-item'>
                  <div className='top-car-image'>
                    <img 
                      src={car.image} 
                      alt={`${car.brand} ${car.model}`}
                      className='top-car-photo'
                    />
                  </div>
                  <div className='top-car-info'>
                    <div className='top-car-name'>{car.brand} {car.model}</div>
                    <div className='top-car-price'>{car.price}</div>
                    <div className='top-car-popularity'>{car.popularity}% популярности</div>
                  </div>
                  <div className='top-car-actions'>
                    <button
                      onClick={() => toggleFavorite(car.id)}
                      className={`top-car-favorite ${favorites.includes(car.id) ? 'active' : ''}`}
                    >
                      <FaHeart />
                    </button>
                    <button onClick={() => addToCart(car.id)} className='top-car-cart'>
                      <FaShoppingCart />
                    </button>
                    <button onClick={() => addToCompare(car.id)} className='top-car-compare'>
                      <FaExchangeAlt />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Рекомендации */}
        {showRecommendations && (
          <div className='recommendations'>
            <div className='recommendations-header'>
              <FaLightbulb className='recommendations-icon' />
              <span>Рекомендации для вас</span>
            </div>
            <div className='recommendations-list'>
              {getRecommendations().map((car) => (
                <div key={car.id} className='recommendation-item'>
                  <div className='recommendation-image'>
                    <img 
                      src={car.image} 
                      alt={`${car.brand} ${car.model}`}
                      className='recommendation-photo'
                    />
                  </div>
                  <div className='recommendation-info'>
                    <div className='recommendation-name'>{car.brand} {car.model}</div>
                    <div className='recommendation-price'>{formatPrice(car.price)}</div>
                  </div>
                  <div className='recommendation-actions'>
                    <button
                      onClick={() => toggleFavorite(car.id)}
                      className={`recommendation-favorite ${favorites.includes(car.id) ? 'active' : ''}`}
                    >
                      <FaHeart />
                    </button>
                    <button onClick={() => addToCompare(car.id)} className='recommendation-compare'>
                      <FaExchangeAlt />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
