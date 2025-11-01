import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FaShieldAlt, 
  FaCar, 
  FaHandshake, 
  FaTag, 
  FaChevronLeft, 
  FaChevronRight,
  FaCreditCard,
  FaExchangeAlt,
  FaWrench,
  FaStar,
  FaTimes,
  FaWhatsapp,
  FaTelegram,
  FaPhone,
  FaEnvelope,
  FaUser,
  FaComment
} from 'react-icons/fa';
import Breadcrumbs from '../components/Breadcrumbs/Breadcrumbs';
import './AboutUsPage.css';

const AboutUsPage = () => {
  const navigate = useNavigate();
  const [isHistoryExpanded, setIsHistoryExpanded] = useState(false);
  const [currentGalleryIndex, setCurrentGalleryIndex] = useState(0);
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [consultationForm, setConsultationForm] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const advantages = [
    {
      icon: <FaHandshake />,
      title: "Доверие клиентов",
      description: "Более 70% наших клиентов возвращаются к нам снова"
    },
    {
      icon: <FaCar />,
      title: "Большой выбор",
      description: "200+ автомобилей с пробегом и новых в наличии"
    },
    {
      icon: <FaTag />,
      title: "Честные цены",
      description: "Прозрачное ценообразование без скрытых платежей"
    },
    {
      icon: <FaShieldAlt />,
      title: "Гарантия качества",
      description: "Полная проверка и гарантия на все автомобили"
    }
  ];

  const statistics = [
    { number: "10", label: "лет на рынке", suffix: "" },
    { number: "5000", label: "довольных клиентов", suffix: "+" },
    { number: "200", label: "авто в наличии", suffix: "+" },
    { number: "70", label: "повторных покупок", suffix: "%" }
  ];

  const services = [
    {
      icon: <FaHandshake />,
      title: "Удобство покупки",
      description: "Полное сопровождение от выбора до получения ключей"
    },
    {
      icon: <FaExchangeAlt />,
      title: "Trade-in",
      description: "Обмен вашего автомобиля с доплатой на новый"
    },
    {
      icon: <FaCreditCard />,
      title: "Кредитование",
      description: "Выгодные условия кредита от банков-партнеров"
    },
    {
      icon: <FaWrench />,
      title: "Собственный техцентр",
      description: "Профессиональное обслуживание и ремонт"
    }
  ];

  const reviews = [
    {
      id: 1,
      name: "Александр Петров",
      rating: 5,
      date: "15 декабря 2024",
      text: "Отличный сервис! Помогли выбрать идеальный автомобиль для семьи. Все честно и прозрачно, никаких скрытых платежей.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Мария Иванова",
      rating: 5,
      date: "8 декабря 2024",
      text: "Покупала здесь уже второй автомобиль. Команда профессиональная, всегда идут навстречу. Рекомендую всем друзьям!",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Дмитрий Козлов",
      rating: 5,
      date: "2 декабря 2024",
      text: "Быстро и качественно оформили trade-in. Старую машину оценили справедливо, новую получил в отличном состоянии.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
    }
  ];

  const teamMembers = [
    { name: "Амир", position: "Генеральный директор", avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop&crop=face" },
    { name: "Каниет", position: "Менеджер по продажам", avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=200&fit=crop&crop=face" },
    { name: "Эмир", position: "Специалист по кредитованию", avatar: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=200&h=200&fit=crop&crop=face" },
    { name: "Ариет", position: "Менеджер по продажам", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=face" },
    { name: "Рамис", position: "Автомеханик", avatar: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=200&h=200&fit=crop&crop=face" },
    { name: "Марат", position: "Оценщик автомобилей", avatar: "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=200&h=200&fit=crop&crop=face" },
    { name: "Аислам", position: "Менеджер по сервису", avatar: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=200&fit=crop&crop=face" },
    { name: "Арсен", position: "Консультант", avatar: "https://images.unsplash.com/photo-1566492031773-4f4e44671d66?w=200&h=200&fit=crop&crop=face" },
    { name: "Кутман", position: "Специалист по trade-in", avatar: "https://images.unsplash.com/photo-1578774204375-8f78ab65e99b?w=200&h=200&fit=crop&crop=face" }
  ];

  const galleryImages = Array(12).fill(null);

  const toggleHistory = () => {
    setIsHistoryExpanded(!isHistoryExpanded);
  };

  const nextGalleryImage = () => {
    setCurrentGalleryIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevGalleryImage = () => {
    setCurrentGalleryIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, index) => (
      <FaStar key={index} className={index < rating ? 'about-us-star-filled' : 'about-us-star-empty'} />
    ));
  };

  const handleConsultationFormChange = (e) => {
    const { name, value } = e.target;
    setConsultationForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleConsultationSubmit = (e) => {
    e.preventDefault();
    
    // Validate required phone field
    if (!consultationForm.phone.trim()) {
      alert('Пожалуйста, укажите номер телефона');
      return;
    }

    // Here you would normally send data to your backend/CRM
    console.log('Consultation form data:', consultationForm);
    
    // Show success message
    setShowSuccessMessage(true);
    
    // Reset form
    setConsultationForm({
      name: '',
      phone: '',
      email: '',
      message: ''
    });

    // Hide success message after 3 seconds
    setTimeout(() => {
      setShowSuccessMessage(false);
      setIsConsultationModalOpen(false);
      window.dispatchEvent(new Event('modalClose'));
    }, 3000);
  };

  const openWhatsApp = () => {
    const message = encodeURIComponent('Здравствуйте! Хочу получить консультацию по выбору авто в ABC AUTO');
    const phoneNumber = '996708259139'; // Replace with actual WhatsApp number
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  const openTelegram = () => {
    const message = encodeURIComponent('Здравствуйте! Хочу получить консультацию по выбору авто в ABC AUTO');
    window.open(`https://t.me/silent_abc?text=${message}`, '_blank');
  };

  const shortHistory = "Компания ABC AUTO была основана 10 лет назад с одной простой идеей — сделать покупку автомобиля удобной, честной и доступной для каждого. Начав с небольшой площадки и нескольких машин, мы постепенно выросли в надежного партнера для тысяч автолюбителей.";

  const fullHistory = "Компания ABC AUTO была основана 10 лет назад с одной простой идеей — сделать покупку автомобиля удобной, честной и доступной для каждого. Начав с небольшой площадки и нескольких машин, мы постепенно выросли в надежного партнера для тысяч автолюбителей. Сегодня наш автопарк насчитывает десятки марок и сотни моделей — от доступных городских авто до премиальных внедорожников. За годы работы мы выстроили крепкие отношения с клиентами, основанные на доверии и прозрачности. Мы гордимся тем, что более 70% покупателей возвращаются к нам снова или рекомендуют нас друзьям и близким. Наша команда профессионалов сопровождает клиента на каждом этапе: от подбора автомобиля и оформления сделки до сервисного обслуживания в собственном техцентре. ABC AUTO — это не просто компания, это место, где каждый находит машину своей мечты.";

  return (
    <div className="about-us-page">
      <Breadcrumbs />
      
      <div className="about-us-container">
        {/* Hero Section */}
        <section className="about-us-hero">
          <h1>О компании ABC AUTO</h1>
          <p className="about-us-slogan">10 лет помогаем людям находить идеальный автомобиль</p>
        </section>

        {/* Company History */}
        <section className="about-us-history">
          <h2>История компании</h2>
          <div className="about-us-history-content">
            <p>{isHistoryExpanded ? fullHistory : shortHistory}</p>
            <button 
              className="about-us-read-more-btn"
              onClick={toggleHistory}
            >
              {isHistoryExpanded ? 'Скрыть' : 'Подробнее'}
            </button>
          </div>
        </section>

        {/* Advantages */}
        <section className="about-us-advantages">
          <h2>Наши преимущества</h2>
          <div className="about-us-advantages-grid">
            {advantages.map((advantage, index) => (
              <div key={index} className="about-us-advantage-card">
                <div className="about-us-advantage-icon">
                  {advantage.icon}
                </div>
                <h3>{advantage.title}</h3>
                <p>{advantage.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Statistics */}
        <section className="about-us-statistics">
          <h2>Цифры и факты</h2>
          <div className="about-us-statistics-grid">
            {statistics.map((stat, index) => (
              <div key={index} className="about-us-stat-card">
                <div className="about-us-stat-number">
                  {stat.number}{stat.suffix}
                </div>
                <div className="about-us-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Photo Gallery */}
        <section className="about-us-gallery">
          <h2>Наша галерея</h2>
          <div className="about-us-gallery-container">
            <button className="about-us-gallery-arrow about-us-gallery-arrow-left" onClick={prevGalleryImage}>
              <FaChevronLeft />
            </button>
            <div className="about-us-gallery-track">
              {galleryImages.map((_, index) => {
                // Show 5 photos at a time, calculate which photos to display
                const startIndex = currentGalleryIndex;
                const endIndex = (startIndex + 5) % galleryImages.length;
                let isVisible = false;
                
                if (startIndex <= endIndex) {
                  isVisible = index >= startIndex && index < startIndex + 5;
                } else {
                  isVisible = index >= startIndex || index < endIndex;
                }
                
                return (
                  <div 
                    key={index} 
                    className={`about-us-gallery-item ${isVisible ? 'visible' : 'hidden'} ${index === currentGalleryIndex ? 'active' : ''}`}
                    style={{ display: isVisible ? 'flex' : 'none' }}
                  >
                    <div className="about-us-gallery-placeholder">
                      Фото {index + 1}
                    </div>
                  </div>
                );
              })}
            </div>
            <button className="about-us-gallery-arrow about-us-gallery-arrow-right" onClick={nextGalleryImage}>
              <FaChevronRight />
            </button>
          </div>
          <div className="about-us-gallery-indicators">
            {galleryImages.map((_, index) => (
              <button
                key={index}
                className={`about-us-gallery-indicator ${index === currentGalleryIndex ? 'active' : ''}`}
                onClick={() => setCurrentGalleryIndex(index)}
              />
            ))}
          </div>
        </section>

        {/* Video Block */}
        <section className="about-us-video">
          <h2>Видео о компании</h2>
          <div className="about-us-video-container">
            {!showVideo ? (
              <div className="about-us-video-overlay" onClick={() => setShowVideo(true)}>
                <div className="about-us-video-play-button">
                  <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                    <circle cx="40" cy="40" r="40" fill="rgba(255, 255, 255, 0.9)" />
                    <path d="M32 24L56 40L32 56V24Z" fill="#2c3e50" />
                  </svg>
                </div>
                <div className="about-us-video-title">Презентация компании ABC AUTO</div>
              </div>
            ) : (
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0"
                title="Презентация компании ABC AUTO"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ borderRadius: '20px' }}
              />
            )}
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="about-us-services">
          <h2>Почему выбирают нас</h2>
          <div className="about-us-services-grid">
            {services.map((service, index) => (
              <div key={index} className="about-us-service-card">
                <div className="about-us-service-icon">
                  {service.icon}
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Customer Reviews */}
        <section className="about-us-reviews">
          <h2>Отзывы клиентов</h2>
          <div className="about-us-reviews-grid">
            {reviews.map((review) => (
              <div key={review.id} className="about-us-review-card">
                <div className="about-us-review-header">
                  <div className="about-us-review-avatar-container">
                    <img src={review.avatar} alt={review.name} className="about-us-review-avatar" />
                  </div>
                  <div className="about-us-review-info">
                    <h4>{review.name}</h4>
                    <div className="about-us-review-rating">
                      {renderStars(review.rating)}
                    </div>
                    <span className="about-us-review-date">{review.date}</span>
                  </div>
                </div>
                <p className="about-us-review-text">{review.text}</p>
              </div>
            ))}
          </div>
          <div className="about-us-reviews-cta">
            <button 
              className="about-us-more-reviews-btn"
              onClick={() => navigate('/reviews')}
            >
              Посмотреть еще отзывы
            </button>
          </div>
        </section>

        {/* Team Section */}
        <section className="about-us-team">
          <h2>Наша команда</h2>
          <div className="about-us-team-grid">
            {teamMembers.map((member, index) => (
              <div key={index} className="about-us-team-card">
                <img src={member.avatar} alt={member.name} className="about-us-team-avatar" />
                <h3>{member.name}</h3>
                <p>{member.position}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="about-us-cta">
          <div className="about-us-cta-content">
            <h2>Готовы найти свой идеальный автомобиль?</h2>
            <p>Посмотрите наш каталог или получите персональную консультацию</p>
            <div className="about-us-cta-buttons">
              <button 
                className="about-us-cta-btn about-us-cta-btn-primary"
                onClick={() => navigate('/products')}
              >
                Посмотреть автомобили
              </button>
              <button 
                className="about-us-cta-btn about-us-cta-btn-secondary"
                onClick={() => {
                  setIsConsultationModalOpen(true);
                  window.dispatchEvent(new Event('modalOpen'));
                }}
              >
                Получить консультацию
              </button>
            </div>
          </div>
        </section>

        {/* Consultation Modal */}
        {isConsultationModalOpen && (
          <div className="about-us-consultation-modal">
            <div className="about-us-consultation-modal-content">
              <button 
                className="about-us-consultation-modal-close"
                onClick={() => {
                  setIsConsultationModalOpen(false);
                  window.dispatchEvent(new Event('modalClose'));
                }}
              >
                <FaTimes />
              </button>
              
              <h2>Получить консультацию</h2>
              <p className="about-us-consultation-subtitle">Заполните форму и мы свяжемся с вами в ближайшее время</p>
              
              {!showSuccessMessage ? (
                <>
                  <form onSubmit={handleConsultationSubmit} className="about-us-consultation-form">
                    <div className="about-us-form-group">
                      <label htmlFor="name">
                        <FaUser className="about-us-form-icon" />
                        Имя
                      </label>
                      <input 
                        type="text" 
                        id="name"
                        name="name" 
                        value={consultationForm.name} 
                        onChange={handleConsultationFormChange}
                        placeholder="Введите ваше имя"
                      />
                    </div>
                    
                    <div className="about-us-form-group">
                      <label htmlFor="phone">
                        <FaPhone className="about-us-form-icon" />
                        Телефон *
                      </label>
                      <input 
                        type="tel" 
                        id="phone"
                        name="phone" 
                        value={consultationForm.phone} 
                        onChange={handleConsultationFormChange}
                        placeholder="+7 (___) ___-__-__"
                        required
                      />
                    </div>
                    
                    <div className="about-us-form-group">
                      <label htmlFor="email">
                        <FaEnvelope className="about-us-form-icon" />
                        Email
                      </label>
                      <input 
                        type="email" 
                        id="email"
                        name="email" 
                        value={consultationForm.email} 
                        onChange={handleConsultationFormChange}
                        placeholder="example@mail.com"
                      />
                    </div>
                    
                    <div className="about-us-form-group">
                      <label htmlFor="message">
                        <FaComment className="about-us-form-icon" />
                        Сообщение
                      </label>
                      <textarea 
                        id="message"
                        name="message" 
                        value={consultationForm.message} 
                        onChange={handleConsultationFormChange}
                        placeholder="Расскажите, какой автомобиль вас интересует..."
                        rows="4"
                      />
                    </div>
                    
                    <button type="submit" className="about-us-submit-btn">
                      Отправить заявку
                    </button>
                  </form>
                  
                  <div className="about-us-consultation-divider">
                    <span>или</span>
                  </div>
                  
                  <div className="about-us-quick-consultation">
                    <h3>Быстрая консультация в мессенджере</h3>
                    <div className="about-us-messenger-buttons">
                      <button 
                        className="about-us-messenger-btn about-us-whatsapp-btn"
                        onClick={openWhatsApp}
                      >
                        <FaWhatsapp />
                        WhatsApp
                      </button>
                      <button 
                        className="about-us-messenger-btn about-us-telegram-btn"
                        onClick={openTelegram}
                      >
                        <FaTelegram />
                        Telegram
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="about-us-success-content">
                  <div className="about-us-success-icon">✓</div>
                  <h3>Спасибо за обращение!</h3>
                  <p>Мы свяжемся с вами в ближайшее время</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AboutUsPage;
