import React, { useState } from 'react';
import { FaCar, FaCreditCard, FaPhone, FaWhatsapp, FaMapMarkerAlt, FaClock, FaFacebookF, FaInstagram, FaTelegramPlane, FaChevronUp, FaMoneyBillWave, FaUsers, FaGraduationCap, FaUserMd, FaExchangeAlt, FaPercentage } from 'react-icons/fa';
import './../styles/Footer.css';

export default function Footer() {
  const [selectedCity, setSelectedCity] = useState('Бишкек');

  const brands = [
    ['Audi', 'BMW', 'Chery', 'Chevrolet', 'Citroen', 'Datsun', 'Fiat', 'Ford'],
    ['Geely', 'Haval', 'Honda', 'Hyundai', 'Infiniti', 'Kia', 'Lada', 'Lexus'],
    ['Mazda', 'Mercedes‑Benz', 'Mitsubishi', 'Nissan', 'Opel', 'Peugeot', 'Renault', 'Skoda'],
    ['Subaru', 'Suzuki', 'Toyota', 'Volkswagen', 'Volvo', 'Exeed', 'OMODA', 'JAECOO']
  ];

  const creditOptions = [
    { name: 'Экспресс‑кредит', icon: FaMoneyBillWave },
    { name: 'Семейный автомобиль', icon: FaUsers },
    { name: 'Первый автомобиль', icon: FaGraduationCap },
    { name: 'Работникам медицины', icon: FaUserMd },
    { name: 'Рассрочка', icon: FaPercentage },
    { name: 'Trade‑in', icon: FaExchangeAlt }
  ];

  const cities = ['Бишкек', 'Ош', 'Джалал-Абад', 'Каракол'];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const openWhatsApp = () => {
    window.open('https://wa.me/996708259139', '_blank');
  };

  const openMap = () => {
    window.open('https://maps.google.com/?q=ABC+AUTO+Бишкек', '_blank');
  };

  const handleCallBack = () => {
    // Здесь можно добавить логику для обратного звонка
    alert('Мы свяжемся с вами в течение 5 минут!');
  };

  return (
    <footer className="modern-footer">
      {/* Scroll to top button */}
      <button className="scroll-to-top" onClick={scrollToTop} aria-label="Наверх">
        <FaChevronUp />
      </button>

      {/* Interactive Map Section */}
      <div className="footer-map-section">
        <div className="map-container">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2924.5474739!2d74.5877!3d42.8746!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x389eb7dc42c84c1b%3A0x492c4b5b0b5b5b5b!2sTurusbekova%20109%2F1%2C%20Bishkek%2C%20Kyrgyzstan!5e0!3m2!1sen!2skg!4v1640995200000!5m2!1sen!2skg"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="ABC AUTO Location"
          ></iframe>
          
          {/* Map overlay card */}
          <div className="map-overlay-card">
            <h4 className="map-card-title">
              <FaMapMarkerAlt className="map-card-icon" />
              ABC AUTO
            </h4>
            <div className="map-card-content">
              <div className="map-card-item">
                <FaMapMarkerAlt className="map-item-icon" />
                <span>ул. Турусбекова 109/1, Бишкек</span>
              </div>
              <div className="map-card-item">
                <FaPhone className="map-item-icon" />
                <a href="tel:+996708259139">+996 708 259 139</a>
              </div>
              <div className="map-card-item">
                <FaClock className="map-item-icon" />
                <span>Пн-Вс: 9:00 - 20:00</span>
              </div>
              <div className="map-card-actions">
                <button onClick={openMap} className="map-directions-btn">
                  <FaMapMarkerAlt />
                  Маршрут
                </button>
                <button onClick={openWhatsApp} className="map-whatsapp-btn">
                  <FaWhatsapp />
                  Связаться
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-container">
        {/* Main Footer Content */}
        <div className="footer-main">
          {/* Каталог авто */}
          <div className="footer-section">
            <h4 className="footer-title">
              <FaCar className="footer-icon" />
              Каталог авто
            </h4>
            <div className="brands-grid">
              {brands.map((column, columnIndex) => (
                <div key={columnIndex} className="brand-column">
                  {column.map((brand, index) => (
                    <a key={index} href={`/catalog/${brand.toLowerCase()}`} className="brand-link">
                      {brand}
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Кредит и рассрочка */}
          <div className="footer-section">
            <h4 className="footer-title">
              <FaCreditCard className="footer-icon" />
              Кредит и рассрочка
            </h4>
            <ul className="credit-list">
              {creditOptions.map((option, index) => {
                const IconComponent = option.icon;
                return (
                  <li key={index} className="credit-item">
                    <IconComponent className="credit-icon" />
                    <a href={`/credit/${option.name.toLowerCase().replace(/\s+/g, '-')}`} className="credit-link">
                      {option.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Контакты */}
          <div className="footer-section">
            <h4 className="footer-title">
              <FaPhone className="footer-icon" />
              Контакты
            </h4>
            
            {/* City selector */}
            <div className="city-selector">
              <label htmlFor="city-select">Выберите город:</label>
              <select 
                id="city-select"
                value={selectedCity} 
                onChange={(e) => setSelectedCity(e.target.value)}
                className="city-select"
              >
                {cities.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>

            <address className="contact-info">
              <div className="contact-item">
                <FaMapMarkerAlt className="contact-icon" />
                <span>ул. Турусбекова 109/1, Бишкек</span>
                <button onClick={openMap} className="map-link">Показать на карте</button>
              </div>
              
              <div className="contact-item">
                <FaPhone className="contact-icon" />
                <a href="tel:+996708259139">+996 708 259 139</a>
              </div>
              
              <div className="contact-item">
                <FaClock className="contact-icon" />
                <span>Пн-Вс: 9:00 - 20:00</span>
              </div>
            </address>

            <div className="contact-actions">
              <button onClick={openWhatsApp} className="whatsapp-btn">
                <FaWhatsapp />
                WhatsApp
              </button>
              <button onClick={handleCallBack} className="callback-btn">
                <FaPhone />
                Обратный звонок
              </button>
            </div>
          </div>

          {/* Социальные сети */}
          <div className="footer-section">
            <h4 className="footer-title">Мы в соцсетях</h4>
            <div className="social-links">
              <a href="https://facebook.com/abcauto" target="_blank" rel="noopener noreferrer" className="social-link facebook">
                <FaFacebookF />
              </a>
              <a href="https://instagram.com/abcauto" target="_blank" rel="noopener noreferrer" className="social-link instagram">
                <FaInstagram />
              </a>
              <a href="https://t.me/silent_abc" target="_blank" rel="noopener noreferrer" className="social-link telegram">
                <FaTelegramPlane />
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-legal">
            <p>&copy; 2024 ABC AUTO. Все права защищены.</p>
            <p>Лицензия на осуществление деятельности по продаже автомобилей №12345</p>
            <div className="legal-links">
              <a href="/privacy">Политика конфиденциальности</a>
              <a href="/terms">Пользовательское соглашение</a>
              <a href="/licenses">Лицензии и сертификаты</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
 
