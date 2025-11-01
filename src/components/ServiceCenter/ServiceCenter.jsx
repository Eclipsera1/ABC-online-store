import React, { useState } from 'react';
import { 
  FaWrench, 
  FaOilCan, 
  FaCog, 
  FaBolt, 
  FaCar, 
  FaTools,
  FaCheckCircle,
  FaAward,
  FaShieldAlt,
  FaClock,
  FaChevronDown,
  FaChevronUp,
  FaTimes,
  FaWhatsapp,
  FaTelegram
} from 'react-icons/fa';
import Breadcrumbs from '../Breadcrumbs/Breadcrumbs';
import './ServiceCenter.css';

const ServiceCenter = () => {
  const [activeAccordion, setActiveAccordion] = useState(null);
  const [showConsultationModal, setShowConsultationModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    carBrand: '',
    message: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);
  const [showCarBrandDropdown, setShowCarBrandDropdown] = useState(false);
  const [filteredCarBrands, setFilteredCarBrands] = useState([]);

  const carBrands = [
    'Toyota', 'Honda', 'BMW', 'Mercedes-Benz', 'Audi', 'Volkswagen', 'Ford', 'Chevrolet',
    'Nissan', 'Hyundai', 'Kia', 'Mazda', 'Subaru', 'Lexus', 'Infiniti', 'Acura',
    'Volvo', 'Jaguar', 'Land Rover', 'Porsche', 'Ferrari', 'Lamborghini', 'Bentley',
    'Rolls-Royce', 'Maserati', 'Alfa Romeo', 'Fiat', 'Peugeot', 'Renault', 'Citroën',
    'Skoda', 'SEAT', 'Opel', 'Mitsubishi', 'Suzuki', 'Isuzu', 'Daihatsu', 'Saab',
    'Mini', 'Smart', 'Tesla', 'Genesis', 'Cadillac', 'Lincoln', 'Buick', 'GMC',
    'Jeep', 'Chrysler', 'Dodge', 'Ram', 'Lada', 'UAZ', 'GAZ', 'Chery', 'Geely',
    'BYD', 'Great Wall', 'Haval', 'Changan', 'JAC', 'Lifan', 'Dongfeng'
  ];

  const services = [
    {
      icon: <FaWrench />,
      title: 'Диагностика авто',
      description: 'Компьютерная диагностика всех систем автомобиля с использованием современного оборудования'
    },
    {
      icon: <FaCog />,
      title: 'Ремонт двигателя и коробки',
      description: 'Профессиональный ремонт двигателей и трансмиссий любой сложности'
    },
    {
      icon: <FaOilCan />,
      title: 'Замена масла и жидкостей',
      description: 'Замена моторного масла, тормозной жидкости, антифриза и других технических жидкостей'
    },
    {
      icon: <FaBolt />,
      title: 'Электрика и электроника',
      description: 'Диагностика и ремонт электрических систем, установка дополнительного оборудования'
    },
    {
      icon: <FaCar />,
      title: 'Шиномонтаж и балансировка',
      description: 'Профессиональный шиномонтаж, балансировка колес, ремонт шин'
    },
    {
      icon: <FaTools />,
      title: 'Тюнинг и дополнительное оборудование',
      description: 'Установка дополнительного оборудования, тюнинг автомобилей'
    }
  ];

  const advantages = [
    {
      icon: <FaClock />,
      title: '10 лет опыта',
      description: 'Многолетний опыт работы с автомобилями всех марок'
    },
    {
      icon: <FaCheckCircle />,
      title: 'Оригинальные запчасти',
      description: 'Используем только качественные и оригинальные запчасти'
    },
    {
      icon: <FaShieldAlt />,
      title: 'Гарантия на работу',
      description: 'Предоставляем гарантию на все виды выполненных работ'
    },
    {
      icon: <FaAward />,
      title: 'Современное оборудование',
      description: 'Работаем на самом современном диагностическом оборудовании'
    },
    {
      icon: <FaTools />,
      title: 'Квалифицированные мастера',
      description: 'Команда сертифицированных специалистов с многолетним опытом'
    },
    {
      icon: <FaCar />,
      title: 'Быстрое обслуживание',
      description: 'Оперативное выполнение работ без потери качества'
    }
  ];

  const faqData = [
    {
      question: 'Сколько времени занимает ремонт?',
      answer: 'Время ремонта зависит от сложности работ. Простые операции (замена масла, диагностика) выполняются в течение 1-2 часов. Сложный ремонт может занять от нескольких дней до недели.'
    },
    {
      question: 'Какие запчасти вы используете?',
      answer: 'Мы используем только оригинальные запчасти или качественные аналоги от проверенных производителей. Все запчасти имеют гарантию качества.'
    },
    {
      question: 'Предоставляете ли вы гарантию на работы?',
      answer: 'Да, мы предоставляем гарантию на все виды выполненных работ. Срок гарантии зависит от типа работ и составляет от 3 месяцев до 1 года.'
    },
    {
      question: 'Можно ли записаться на определенное время?',
      answer: 'Конечно! Вы можете записаться на удобное для вас время по телефону или через форму на сайте. Это поможет избежать очередей.'
    },
    {
      question: 'Работаете ли вы с автомобилями всех марок?',
      answer: 'Да, наши мастера имеют опыт работы с автомобилями всех популярных марок и моделей. У нас есть необходимое оборудование для диагностики любых авто.'
    }
  ];

  const galleryPlaceholders = [
    { title: 'Диагностическое оборудование', description: 'Современные сканеры и стенды' },
    { title: 'Рабочие места мастеров', description: 'Оборудованные боксы для ремонта' },
    { title: 'Склад запчастей', description: 'Большой ассортимент оригинальных деталей' },
    { title: 'Зона приемки', description: 'Комфортная зона для клиентов' },
    { title: 'Подъемники и оборудование', description: 'Профессиональные подъемники' },
    { title: 'Зона тест-драйва', description: 'Площадка для проверки автомобилей' }
  ];

  const toggleAccordion = (index) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });

    // Handle car brand autocomplete
    if (name === 'carBrand') {
      if (value.length > 0) {
        const filtered = carBrands.filter(brand => 
          brand.toLowerCase().includes(value.toLowerCase())
        );
        setFilteredCarBrands(filtered);
        setShowCarBrandDropdown(true);
      } else {
        setShowCarBrandDropdown(false);
        setFilteredCarBrands([]);
      }
    }
  };

  const handleCarBrandSelect = (brand) => {
    setFormData({
      ...formData,
      carBrand: brand
    });
    setShowCarBrandDropdown(false);
    setFilteredCarBrands([]);
  };

  const handleCarBrandFocus = () => {
    if (formData.carBrand.length > 0) {
      const filtered = carBrands.filter(brand => 
        brand.toLowerCase().includes(formData.carBrand.toLowerCase())
      );
      setFilteredCarBrands(filtered);
      setShowCarBrandDropdown(true);
    } else {
      setFilteredCarBrands(carBrands.slice(0, 10)); // Show first 10 brands
      setShowCarBrandDropdown(true);
    }
  };

  const handleCarBrandBlur = () => {
    // Delay hiding dropdown to allow clicking on options
    setTimeout(() => {
      setShowCarBrandDropdown(false);
    }, 200);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('Пожалуйста, заполните обязательные поля');
      return;
    }
    
    setShowSuccess(true);
    setTimeout(() => {
      setShowConsultationModal(false);
      setShowSuccess(false);
      setFormData({ name: '', phone: '', email: '', carBrand: '', message: '' });
      window.dispatchEvent(new Event('modalClose'));
    }, 3000);
  };

  const handleWhatsApp = () => {
    const message = `Здравствуйте! Хочу получить консультацию по техцентру ABC AUTO`;
    window.open(`https://wa.me/996708259139?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleTelegram = () => {
    const message = `Здравствуйте! Хочу получить консультацию по техцентру ABC AUTO`;
    window.open(`https://t.me/silent_abc?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="service-center-page">
      {/* Breadcrumbs */}
      <Breadcrumbs />

      {/* Hero Section */}
      <section className="service-center-hero">
        <div className="service-center-container">
          <h1 className="service-center-title">Техцентр ABC AUTO</h1>
          <p className="service-center-slogan">Ваш автомобиль в надёжных руках</p>
          <div className="service-center-description">
            <p>
              Наш техцентр ABC AUTO работает уже более 10 лет, предоставляя качественные услуги 
              по обслуживанию и ремонту автомобилей всех марок. Мы гордимся нашей командой 
              высококвалифицированных мастеров, которые постоянно повышают свою квалификацию 
              и следят за новейшими технологиями в автомобильной индустрии.
            </p>
            <p>
              В нашем распоряжении современное диагностическое оборудование и инструменты, 
              которые позволяют нам выполнять работы любой сложности быстро и качественно. 
              Мы используем только оригинальные запчасти и предоставляем гарантию на все 
              виды выполненных работ.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="service-center-services">
        <div className="service-center-container">
          <h2 className="service-center-section-title">Наши услуги</h2>
          <div className="service-center-services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-center-service-card">
                <div className="service-center-service-icon">
                  {service.icon}
                </div>
                <h3 className="service-center-service-title">{service.title}</h3>
                <p className="service-center-service-description">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="service-center-advantages">
        <div className="service-center-container">
          <h2 className="service-center-section-title">Наши преимущества</h2>
          <div className="service-center-advantages-grid">
            {advantages.map((advantage, index) => (
              <div key={index} className="service-center-advantage-card">
                <div className="service-center-advantage-icon">
                  {advantage.icon}
                </div>
                <h3 className="service-center-advantage-title">{advantage.title}</h3>
                <p className="service-center-advantage-description">{advantage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="service-center-gallery">
        <div className="service-center-container">
          <h2 className="service-center-section-title">Наша мастерская</h2>
          <div className="service-center-gallery-grid">
            {galleryPlaceholders.map((placeholder, index) => (
              <div key={index} className="service-center-gallery-item">
                <div className="service-center-gallery-placeholder">
                  <div className="service-center-placeholder-icon">
                    <FaTools />
                  </div>
                  <h3 className="service-center-placeholder-title">{placeholder.title}</h3>
                  <p className="service-center-placeholder-description">{placeholder.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation CTA */}
      <section className="service-center-cta">
        <div className="service-center-container">
          <h2>Нужна консультация?</h2>
          <p>Свяжитесь с нами для получения подробной информации о наших услугах</p>
          <button 
            className="service-center-consultation-btn"
            onClick={() => {
              setShowConsultationModal(true);
              window.dispatchEvent(new Event('modalOpen'));
            }}
          >
            Получить консультацию
          </button>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="service-center-faq">
        <div className="service-center-container">
          <h2 className="service-center-section-title">Часто задаваемые вопросы</h2>
          <div className="service-center-faq-list">
            {faqData.map((faq, index) => (
              <div key={index} className="service-center-faq-item">
                <div 
                  className="service-center-faq-question"
                  onClick={() => toggleAccordion(index)}
                >
                  <h3>{faq.question}</h3>
                  {activeAccordion === index ? <FaChevronUp /> : <FaChevronDown />}
                </div>
                {activeAccordion === index && (
                  <div className="service-center-faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Consultation Modal */}
      {showConsultationModal && (
        <div className="service-center-modal-overlay">
          <div className="service-center-modal">
            <div className="service-center-modal-header">
              <h3>Получить консультацию</h3>
              <button 
                className="service-center-modal-close"
                onClick={() => {
                  setShowConsultationModal(false);
                  window.dispatchEvent(new Event('modalClose'));
                }}
              >
                <FaTimes />
              </button>
            </div>
            
            {showSuccess ? (
              <div className="service-center-success-message">
                <FaCheckCircle className="service-center-success-icon" />
                <h3>Спасибо за обращение!</h3>
                <p>Мы свяжемся с вами в ближайшее время</p>
              </div>
            ) : (
              <>
                <p className="service-center-consultation-subtitle">Заполните форму и мы свяжемся с вами в ближайшее время</p>
                
                <form className="service-center-modal-form" onSubmit={handleSubmit}>
                  <div className="service-center-form-group">
                    <input
                      type="text"
                      name="name"
                      placeholder="Ваше имя *"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="service-center-form-group">
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Телефон *"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="service-center-form-group">
                    <input
                      type="email"
                      name="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="service-center-form-group service-center-car-brand-group">
                    <input
                      type="text"
                      name="carBrand"
                      placeholder="Марка автомобиля"
                      value={formData.carBrand}
                      onChange={handleInputChange}
                      onFocus={handleCarBrandFocus}
                      onBlur={handleCarBrandBlur}
                      autoComplete="off"
                    />
                    {showCarBrandDropdown && filteredCarBrands.length > 0 && (
                      <div className="service-center-car-brand-dropdown">
                        {filteredCarBrands.slice(0, 8).map((brand, index) => (
                          <div
                            key={index}
                            className="service-center-car-brand-option"
                            onClick={() => handleCarBrandSelect(brand)}
                          >
                            {brand}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="service-center-form-group">
                    <textarea
                      name="message"
                      placeholder="Опишите проблему или интересующую услугу..."
                      value={formData.message}
                      onChange={handleInputChange}
                      rows="4"
                    ></textarea>
                  </div>
                  <button type="submit" className="service-center-submit-btn">
                    Отправить заявку
                  </button>
                </form>
                
                <div className="service-center-modal-divider">
                  <span>или</span>
                </div>
                
                <div className="service-center-quick-consultation">
                  <h3>Быстрая консультация в мессенджере</h3>
                  <div className="service-center-messenger-buttons">
                    <button className="service-center-messenger-btn service-center-whatsapp-btn" onClick={handleWhatsApp}>
                      <FaWhatsapp />
                      WhatsApp
                    </button>
                    <button className="service-center-messenger-btn service-center-telegram-btn" onClick={handleTelegram}>
                      <FaTelegram />
                      Telegram
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ServiceCenter;
