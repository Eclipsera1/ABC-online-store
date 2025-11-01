import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaFilter, FaTh, FaList, FaShoppingCart, FaEye, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import Breadcrumbs from '../components/Breadcrumbs/Breadcrumbs';
import './AllProductsPage.css';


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




const AllProductsPage = () => {
  const navigate = useNavigate();

  // Состояние для модального окна
  const [selectedCar, setSelectedCar] = useState(null);

  // Функция для случайного назначения меток
  const getRandomBadges = () => {
    const badges = ['new', 'sale', 'hit'];
    const numBadges = Math.floor(Math.random() * 2); // 0 или 1 метка
    if (numBadges === 0) return [];
    
    const shuffled = badges.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, numBadges);
  };

  // Функция для генерации детальной информации об автомобиле
  const generateCarDetails = (car) => {
    const engines = ['1.6 MPI', '2.0 TSI', '3.0 V6', '2.5 Hybrid', '1.4 Turbo', '2.2 Diesel'];
    const transmissions = ['Механическая 6-ст', 'Автоматическая 8-ст', 'Вариатор CVT', 'Робот DSG'];
    const bodyTypes = ['Седан', 'Хэтчбек', 'Кроссовер', 'Универсал', 'Купе'];
    const fuelTypes = ['Бензин', 'Дизель', 'Гибрид', 'Электро'];
    const colors = ['Белый', 'Черный', 'Серебристый', 'Красный', 'Синий', 'Серый'];
    
    const features = [
      'Кондиционер', 'ABS', 'ESP', 'Подушки безопасности', 'Электростеклоподъемники',
      'Центральный замок', 'Сигнализация', 'Парктроник', 'Камера заднего вида',
      'Навигационная система', 'Bluetooth', 'USB', 'Круиз-контроль', 'Подогрев сидений',
      'Кожаный салон', 'Люк', 'Ксеноновые фары', 'Легкосплавные диски'
    ];
    
    return {
      ...car,
      engine: engines[Math.floor(Math.random() * engines.length)],
      power: Math.floor(Math.random() * 200) + 100,
      transmission: transmissions[Math.floor(Math.random() * transmissions.length)],
      bodyType: bodyTypes[Math.floor(Math.random() * bodyTypes.length)],
      fuelType: fuelTypes[Math.floor(Math.random() * fuelTypes.length)],
      year: 2020 + Math.floor(Math.random() * 4),
      mileage: Math.floor(Math.random() * 50000),
      color: colors[Math.floor(Math.random() * colors.length)],
      features: features.sort(() => 0.5 - Math.random()).slice(0, 8 + Math.floor(Math.random() * 6)),
      description: `Отличный автомобиль ${car.brand} ${car.model} в превосходном состоянии. Регулярное техническое обслуживание, один владелец. Все документы в порядке.`,
      images: [car.image, car.image, car.image] // Для демонстрации используем одно изображение
    };
  };

  // Данные автомобилей с метками и изображениями
  const [allProducts] = useState([
    { id: 1, brand: 'Audi', model: 'A4', price: 2500000, popularity: 95, badges: getRandomBadges(), image: AudiA4 },
    { id: 2, brand: 'BMW', model: 'X5', price: 4200000, popularity: 92, badges: getRandomBadges(), image: BMWX5 },
    { id: 3, brand: 'Chery', model: 'Tiggo 7', price: 1800000, popularity: 78, badges: getRandomBadges(), image: CheryTiggo7 },
    { id: 4, brand: 'Chevrolet', model: 'Cruze', price: 1600000, popularity: 82, badges: getRandomBadges(), image: ChevroletCruze },
    { id: 5, brand: 'Citroen', model: 'C4', price: 1900000, popularity: 75, badges: getRandomBadges(), image: CitroenC4 },
    { id: 6, brand: 'Datsun', model: 'on-DO', price: 800000, popularity: 65, badges: getRandomBadges(), image: DatsunONDO }, 
    { id: 7, brand: 'Fiat', model: 'Ducato', price: 2200000, popularity: 70, badges: getRandomBadges(), image: FiatDucato },
    { id: 8, brand: 'Ford', model: 'Focus', price: 1700000, popularity: 88, badges: getRandomBadges(), image: FordFocus },
    { id: 9, brand: 'Geely', model: 'Atlas', price: 2100000, popularity: 73, badges: getRandomBadges(), image: GeelyAtlas },
    { id: 10, brand: 'Haval', model: 'F7', price: 2300000, popularity: 80, badges: getRandomBadges(), image: HavalF7 },
    { id: 11, brand: 'Honda', model: 'Civic', price: 2000000, popularity: 90, badges: getRandomBadges(), image: HindaCivic },
    { id: 12, brand: 'Hyundai', model: 'Solaris', price: 1400000, popularity: 85, badges: getRandomBadges(), image: HyundaiSolaris },
    { id: 13, brand: 'Infiniti', model: 'QX50', price: 3500000, popularity: 77, badges: getRandomBadges(), image: InfinitiQX50 },
    { id: 14, brand: 'Kia', model: 'Rio', price: 1300000, popularity: 87, badges: getRandomBadges(), image: KiaRio },
    { id: 15, brand: 'Lada', model: 'Vesta', price: 900000, popularity: 68, badges: getRandomBadges(), image: LadaVesta },
    { id: 16, brand: 'Lexus', model: 'RX', price: 4800000, popularity: 89, badges: getRandomBadges(), image: LexusRX },
    { id: 17, brand: 'Mazda', model: 'CX-5', price: 2400000, popularity: 84, badges: getRandomBadges(), image: MazdaCX5 },
    { id: 18, brand: 'Mercedes-Benz', model: 'C-Class', price: 3800000, popularity: 93, badges: getRandomBadges(), image: MercedesB },
    { id: 19, brand: 'Mitsubishi', model: 'Outlander', price: 2600000, popularity: 79, badges: getRandomBadges(), image: MitsubishiOutlander },
    { id: 20, brand: 'Nissan', model: 'Qashqai', price: 2200000, popularity: 86, badges: getRandomBadges(), image: NissanQashqai },
    { id: 21, brand: 'Opel', model: 'Astra', price: 1800000, popularity: 74, badges: getRandomBadges(), image: OpelAstra },
    { id: 22, brand: 'Peugeot', model: '308', price: 2000000, popularity: 76, badges: getRandomBadges(), image: Peugeot308 },
    { id: 23, brand: 'Renault', model: 'Duster', price: 1500000, popularity: 81, badges: getRandomBadges(), image: RenaultDuster },
    { id: 24, brand: 'Skoda', model: 'Octavia', price: 2100000, popularity: 83, badges: getRandomBadges(), image: SkodaOctavia },
    { id: 25, brand: 'Subaru', model: 'Forester', price: 2700000, popularity: 78, badges: getRandomBadges(), image: SubaruForester },
    { id: 26, brand: 'Suzuki', model: 'Vitara', price: 1900000, popularity: 72, badges: getRandomBadges(), image: SuzukiVitara },
    { id: 27, brand: 'Toyota', model: 'Camry', price: 2800000, popularity: 94, badges: getRandomBadges(), image: TayotaCamry },
    { id: 28, brand: 'Volkswagen', model: 'Polo', price: 1600000, popularity: 88, badges: getRandomBadges(), image: VolkswagenPolo },
    { id: 29, brand: 'Volvo', model: 'XC60', price: 4000000, popularity: 85, badges: getRandomBadges(), image: VolvoXC60 },
    { id: 30, brand: 'Exeed', model: 'TXL', price: 2500000, popularity: 71, badges: getRandomBadges(), image: ExeedTXL }
  ]);

  // Состояния для фильтрации и сортировки
  const [filteredProducts, setFilteredProducts] = useState(allProducts);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [priceRange, setPriceRange] = useState({ min: 800000, max: 4800000 });
  const [sortBy, setSortBy] = useState('popularity');
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);

  // Пагинация
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(12);

  // Получить уникальные бренды
  const uniqueBrands = [...new Set(allProducts.map(product => product.brand))].sort();

  // Минимальная и максимальная цены для слайдера
  const minPrice = Math.min(...allProducts.map(p => p.price));
  const maxPrice = Math.max(...allProducts.map(p => p.price));

  // Фильтрация и сортировка
  useEffect(() => {
    let filtered = allProducts.filter(product => {
      const matchesSearch = product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.model.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(product.brand);
      const matchesPrice = product.price >= priceRange.min && product.price <= priceRange.max;
      
      return matchesSearch && matchesBrand && matchesPrice;
    });

    // Сортировка
    switch (sortBy) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        filtered.sort((a, b) => `${a.brand} ${a.model}`.localeCompare(`${b.brand} ${b.model}`));
        break;
      case 'popularity':
      default:
        filtered.sort((a, b) => b.popularity - a.popularity);
        break;
    }

    setFilteredProducts(filtered);
    setCurrentPage(1);
  }, [allProducts, searchTerm, selectedBrands, priceRange, sortBy]);

  // Пагинация
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  // Обработчики
  const handleBrandChange = (brand) => {
    setSelectedBrands(prev => 
      prev.includes(brand) 
        ? prev.filter(b => b !== brand)
        : [...prev, brand]
    );
  };

  const handleAddToCart = (product) => {
    const savedCart = localStorage.getItem('cart');
    const cart = savedCart ? JSON.parse(savedCart) : [];
    
    const existingItem = cart.find(item => item.id === product.id);
    if (!existingItem) {
      const cartItem = {
        id: product.id,
        name: `${product.brand} ${product.model}`,
        price: product.price,
        quantity: 1,
        addedAt: new Date().toISOString()
      };
      cart.push(cartItem);
      localStorage.setItem('cart', JSON.stringify(cart));
      window.dispatchEvent(new Event('cartUpdated'));
      alert(`${product.brand} ${product.model} добавлен в корзину!`);
    } else {
      alert(`${product.brand} ${product.model} уже в корзине!`);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('ru-RU').format(price) + ' ₽';
  };

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedBrands([]);
    setPriceRange({ min: minPrice, max: maxPrice });
    setSortBy('popularity');
  };

  // Функции для модального окна
  const openCarDetails = (car) => {
    const detailedCar = generateCarDetails(car);
    setSelectedCar(detailedCar);
    document.body.classList.add('modal-open');
    window.dispatchEvent(new Event('modalOpen'));
  };

  const closeCarDetails = () => {
    setSelectedCar(null);
    document.body.classList.remove('modal-open');
    window.dispatchEvent(new Event('modalClose'));
  };

  // Функция для правильного склонения
  const getProductCountText = (count) => {
    const lastDigit = count % 10;
    const lastTwoDigits = count % 100;
    
    if (lastTwoDigits >= 11 && lastTwoDigits <= 19) {
      return `${count} автомобилей`;
    }
    
    switch (lastDigit) {
      case 1:
        return `${count} автомобиль`;
      case 2:
      case 3:
      case 4:
        return `${count} автомобиля`;
      default:
        return `${count} автомобилей`;
    }
  };

  // Рендер метки
  const renderBadge = (badge) => {
    const badgeConfig = {
      new: { text: 'Новинка', className: 'all-products-badge-new' },
      sale: { text: 'Скидка', className: 'all-products-badge-sale' },
      hit: { text: 'Хит', className: 'all-products-badge-hit' }
    };
    
    const config = badgeConfig[badge];
    if (!config) return null;
    
    return (
      <span key={badge} className={`all-products-product-badge ${config.className}`}>
        {config.text}
      </span>
    );
  };

  return (
    <div className="all-products-page">
      {/* Breadcrumbs */}
      <Breadcrumbs />

      <div className="all-products-container">
        <div className="all-products-page-header">
          <h1>Все автомобили</h1>
          <p className="all-products-results-count">Найдено {getProductCountText(filteredProducts.length)}</p>
        </div>

        {/* Поиск и управление */}
        <div className="all-products-search-controls">
          <div className="all-products-search-bar">
            <FaSearch className="all-products-search-icon" />
            <input
              type="text"
              placeholder="Поиск по марке или модели..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="all-products-controls-right">
            <button 
              className={`all-products-filter-toggle ${showFilters ? 'active' : ''}`}
              onClick={() => setShowFilters(!showFilters)}
            >
              <FaFilter /> Фильтры
            </button>
            
            <select 
              className="all-products-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="popularity">По популярности</option>
              <option value="price-asc">По цене (сначала дешёвые)</option>
              <option value="price-desc">По цене (сначала дорогие)</option>
              <option value="name">По алфавиту (A–Z)</option>
            </select>
            
            <div className="all-products-view-toggle">
              <button 
                className={viewMode === 'grid' ? 'active' : ''}
                onClick={() => setViewMode('grid')}
              >
                <FaTh />
              </button>
              <button 
                className={viewMode === 'list' ? 'active' : ''}
                onClick={() => setViewMode('list')}
              >
                <FaList />
              </button>
            </div>
          </div>
        </div>

        <div className="all-products-content-wrapper">
          {/* Боковые фильтры */}
          <div className={`all-products-filters-sidebar ${showFilters ? 'show' : ''}`}>
            <div className="all-products-filters-header">
              <h3>Фильтры</h3>
              <button className="all-products-reset-filters" onClick={resetFilters}>
                Сбросить фильтры
              </button>
            </div>

            {/* Фильтр по цене со слайдером */}
            <div className="all-products-filter-group">
              <h4>Цена</h4>
              <div className="all-products-price-slider-container">
                <div className="all-products-price-values">
                  <span>{formatPrice(priceRange.min)}</span>
                  <span>{formatPrice(priceRange.max)}</span>
                </div>
                <div className="all-products-price-slider">
                  <input
                    type="range"
                    min={minPrice}
                    max={maxPrice}
                    value={priceRange.min}
                    onChange={(e) => setPriceRange(prev => ({ ...prev, min: Number(e.target.value) }))}
                    className="all-products-slider all-products-slider-min"
                  />
                  <input
                    type="range"
                    min={minPrice}
                    max={maxPrice}
                    value={priceRange.max}
                    onChange={(e) => setPriceRange(prev => ({ ...prev, max: Number(e.target.value) }))}
                    className="all-products-slider all-products-slider-max"
                  />
                </div>
              </div>
            </div>

            {/* Фильтр по брендам */}
            <div className="all-products-filter-group">
              <h4>Марка</h4>
              <div className="all-products-brands-list">
                {uniqueBrands.map(brand => (
                  <label key={brand} className="all-products-brand-checkbox">
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => handleBrandChange(brand)}
                    />
                    <span>{brand}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Список товаров */}
          <div className="all-products-products-content">
            <div className={`all-products-products-grid ${viewMode}`}>
              {currentProducts.map(product => (
                <div key={product.id} className="all-products-product-card">
                  {/* Метки товара */}
                  <div className="all-products-product-badges">
                    {product.badges.map(badge => renderBadge(badge))}
                  </div>

                  {/* Изображение автомобиля */}
                  <div className="all-products-product-image">
                    <img 
                      src={product.image} 
                      alt={`${product.brand} ${product.model}`}
                      className="all-products-car-image"
                    />
                  </div>

                  <div className="all-products-product-info">
                    <h3 className="all-products-product-title">{product.brand} {product.model}</h3>
                    <p className="all-products-product-price">{formatPrice(product.price)}</p>
                    <div className="all-products-product-actions">
                      <button 
                        className="all-products-btn-details"
                        onClick={() => openCarDetails(product)}
                      >
                        <FaEye /> Подробнее
                      </button>
                      <button 
                        className="all-products-btn-cart"
                        onClick={() => handleAddToCart(product)}
                      >
                        <FaShoppingCart /> В корзину
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Пагинация */}
            {totalPages > 1 && (
              <div className="all-products-pagination">
                <button 
                  className="all-products-page-btn"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(currentPage - 1)}
                >
                  <FaChevronLeft />
                </button>
                
                {[...Array(totalPages)].map((_, index) => {
                  const pageNumber = index + 1;
                  if (
                    pageNumber === 1 ||
                    pageNumber === totalPages ||
                    (pageNumber >= currentPage - 2 && pageNumber <= currentPage + 2)
                  ) {
                    return (
                      <button
                        key={pageNumber}
                        className={`all-products-page-btn ${currentPage === pageNumber ? 'active' : ''}`}
                        onClick={() => setCurrentPage(pageNumber)}
                      >
                        {pageNumber}
                      </button>
                    );
                  } else if (
                    pageNumber === currentPage - 3 ||
                    pageNumber === currentPage + 3
                  ) {
                    return <span key={pageNumber} className="all-products-page-dots">...</span>;
                  }
                  return null;
                })}
                
                <button 
                  className="all-products-page-btn"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(currentPage + 1)}
                >
                  <FaChevronRight />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Модальное окно с деталями автомобиля */}
      {selectedCar && (
        <div className="all-products-car-details-modal" onClick={closeCarDetails}>
          <div className="all-products-car-details-content" onClick={(e) => e.stopPropagation()}>
            <div className="all-products-car-details-header">
              <h2>{selectedCar.brand} {selectedCar.model}</h2>
              <button className="all-products-close-details" onClick={closeCarDetails}>✕</button>
            </div>
            
            <div className="all-products-car-details-body">
              <div className="all-products-car-details-left">
                <div className="all-products-car-image-gallery">
                  {selectedCar.images.map((image, index) => (
                    <div key={index} className="all-products-car-image">
                      <img
                        src={image || '/logo512.png'}
                        alt={`${selectedCar.brand} ${selectedCar.model} ${index+1}`}
                        onError={(e) => { e.currentTarget.src = '/logo512.png'; }}
                      />
                    </div>
                  ))}
                </div>
                
                <div className="all-products-car-specs-detailed">
                  <h4>Технические характеристики</h4>
                  <div className="all-products-specs-grid">
                    <div className="all-products-spec-row">
                      <span>Двигатель:</span>
                      <span>{selectedCar.engine}</span>
                    </div>
                    <div className="all-products-spec-row">
                      <span>Мощность:</span>
                      <span>{selectedCar.power} л.с.</span>
                    </div>
                    <div className="all-products-spec-row">
                      <span>Трансмиссия:</span>
                      <span>{selectedCar.transmission}</span>
                    </div>
                    <div className="all-products-spec-row">
                      <span>Тип кузова:</span>
                      <span>{selectedCar.bodyType}</span>
                    </div>
                    <div className="all-products-spec-row">
                      <span>Топливо:</span>
                      <span>{selectedCar.fuelType}</span>
                    </div>
                    <div className="all-products-spec-row">
                      <span>Год выпуска:</span>
                      <span>{selectedCar.year}</span>
                    </div>
                    <div className="all-products-spec-row">
                      <span>Пробег:</span>
                      <span>{selectedCar.mileage.toLocaleString('ru-RU')} км</span>
                    </div>
                    <div className="all-products-spec-row">
                      <span>Цвет:</span>
                      <span>{selectedCar.color}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="all-products-car-details-right">
                <div className="all-products-car-price-detailed">
                  <h3>Цена: {formatPrice(selectedCar.price)}</h3>
                  {selectedCar.badges.includes('sale') && (
                    <div className="all-products-discount-info">
                      <span className="all-products-discount-amount">
                        Специальная цена!
                      </span>
                    </div>
                  )}
                </div>
                
                <div className="all-products-car-description">
                  <p>{selectedCar.description}</p>
                </div>
                
                <div className="all-products-car-features">
                  <h4>Комплектация</h4>
                  <ul>
                    {selectedCar.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="all-products-car-actions-detailed">
                  <button 
                    className="all-products-action-btn-primary"
                    onClick={() => {
                      handleAddToCart(selectedCar);
                      closeCarDetails();
                    }}
                  >
                    В корзину
                  </button>
                  <button className="all-products-action-btn-secondary">
                    Забронировать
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

export default AllProductsPage;