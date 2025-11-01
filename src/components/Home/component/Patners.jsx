import React, { useState } from 'react';
import './../styles/Patners.css';
import { FaStar, FaStarHalfAlt, FaRegStar, FaQuoteLeft, FaFilter, FaSort, FaChevronLeft, FaChevronRight, FaPlus, FaEye } from 'react-icons/fa';

export default function ReviewsAndRatings() {
  const [sortBy, setSortBy] = useState('date');
  const [filterBy, setFilterBy] = useState('all');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({
    name: '',
    rating: 5,
    text: '',
    source: 'google',
    avatar: null,
    avatarPreview: null
  });
  const [userReviews, setUserReviews] = useState([]);


  // Form handling functions
  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (newReview.name.trim() && newReview.text.trim()) {
      const review = {
        id: Date.now(),
        name: newReview.name.trim(),
        avatar: newReview.avatarPreview || '👤',
        date: new Date().toISOString().split('T')[0],
        rating: newReview.rating,
        text: newReview.text.trim(),
        source: newReview.source,
        isNew: true
      };
      
      setUserReviews(prev => [review, ...prev]);
      setNewReview({ name: '', rating: 5, text: '', source: 'google', avatar: null, avatarPreview: null });
      setShowReviewForm(false);
    }
  };

  const handleInputChange = (field, value) => {
    setNewReview(prev => ({ ...prev, [field]: value }));
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setNewReview(prev => ({
          ...prev,
          avatar: file,
          avatarPreview: event.target.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removeAvatar = () => {
    setNewReview(prev => ({
      ...prev,
      avatar: null,
      avatarPreview: null
    }));
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % Math.ceil(filteredReviews.length / 3));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + Math.ceil(filteredReviews.length / 3)) % Math.ceil(filteredReviews.length / 3));
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={i} className="star filled" />);
    }
    
    if (hasHalfStar) {
      stars.push(<FaStarHalfAlt key="half" className="star half" />);
    }
    
    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<FaRegStar key={`empty-${i}`} className="star empty" />);
    }
    
    return stars;
  };

  const platforms = [
    {
      name: 'Яндекс Карты',
      logo: 'https://yastatic.net/s3/home/logos/share/share-logo-ru.png',
      logoAlt: 'Yandex Maps Logo',
      rating: 4.5,
      reviewCount: 127,
      color: '#ffcc00'
    },
    {
      name: 'Google Maps',
      logo: 'https://developers.google.com/static/maps/images/maps-icon.svg',
      logoAlt: 'Google Maps Logo',
      rating: 4.6,
      reviewCount: 89,
      color: '#4285f4'
    },
    {
      name: '2ГИС',
      logo: 'https://2gis.ru/img/2gis-logo.svg',
      logoAlt: '2GIS Logo',
      rating: 4.1,
      reviewCount: 156,
      color: '#00b956'
    }
  ];

  const staticReviews = [
    {
      id: 1,
      name: 'Сергей Васильев',
      avatar: '👨‍💼',
      date: '2024-11-15',
      rating: 5,
      source: 'yandex',
      text: 'Покупался в салоне ABC AUTO, всем советую! Хорошее обслуживание, быстро и удобно, транспарентно, никакого давления. Брал машину в Trade-In, чистая цена без скрытых платежей.'
    },
    {
      id: 2,
      name: 'Анна Петрова',
      avatar: '👩‍💻',
      date: '2024-11-12',
      rating: 4.5,
      source: 'google',
      text: 'Отличный сервис, подобрали нужную комплектацию, оформили кредит быстро и без лишних вопросов. Рекомендую друзьям и знакомым!'
    },
    {
      id: 3,
      name: 'Дмитрий',
      avatar: '👨‍🔧',
      date: '2024-11-10',
      rating: 4,
      source: '2gis',
      text: 'Понравился прозрачный процесс покупки. Вежливые менеджеры и хорошие условия по трейд-ину. Машина выдана в день обращения.'
    },
    {
      id: 4,
      name: 'Мария Смирнова',
      avatar: '👩‍🎨',
      date: '2024-11-08',
      rating: 5,
      source: 'yandex',
      text: 'Превосходный автосалон! Профессиональные консультанты помогли выбрать идеальный автомобиль. Процесс оформления прошел без проблем.'
    },
    {
      id: 5,
      name: 'Алексей ',
      avatar: '👨‍🏫',
      date: '2024-11-05',
      rating: 4.5,
      source: 'google',
      text: 'Отличное соотношение цены и качества. Менеджеры очень внимательные, помогли с выбором и оформлением документов.'
    }
  ];

  // Combine static reviews with user reviews
  const allReviews = [...userReviews, ...staticReviews];

  // Calculate statistics
  const totalReviews = allReviews.length;
  const averageRating = totalReviews > 0 ? allReviews.reduce((sum, review) => sum + review.rating, 0) / totalReviews : 0;

  // Filter and sort reviews
  const filteredReviews = allReviews.filter(review => {
    if (filterBy === 'all') return true;
    return review.source === filterBy;
  }).sort((a, b) => {
    if (sortBy === 'date') {
      return new Date(b.date) - new Date(a.date);
    } else if (sortBy === 'rating') {
      return b.rating - a.rating;
    }
    return 0;
  });

  const getSourceName = (source) => {
    const sourceMap = {
      'yandex': 'Яндекс Карты',
      'google': 'Google Maps',
      '2gis': '2ГИС'
    };
    return sourceMap[source] || source;
  };

  return (
    <div className="reviews-section">
      {/* Header */}
      <div className="reviews-header">
        <div className="header-content">
          <h2 className="reviews-title">Отзывы и рейтинги</h2>
          <div className="overall-rating">
            <div className="rating-stars">
              {renderStars(averageRating)}
            </div>
            <span className="rating-number">{averageRating.toFixed(1)}</span>
            <span className="reviews-count">({totalReviews} отзывов)</span>
          </div>
        </div>
        
        {/* Controls */}
        <div className="reviews-controls">
          <div className="filter-sort">
            <div className="filter-group">
              <FaFilter className="control-icon" />
              <select 
                value={filterBy} 
                onChange={(e) => setFilterBy(e.target.value)}
                className="filter-select"
              >
                <option value="all">Все источники</option>
                <option value="yandex">Яндекс Карты</option>
                <option value="google">Google Maps</option>
                <option value="2gis">2ГИС</option>
              </select>
            </div>
            
            <div className="sort-group">
              <FaSort className="control-icon" />
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className="sort-select"
              >
                <option value="date">По дате</option>
                <option value="rating">По рейтингу</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Platform Cards */}
      <div className="platforms-section">
        <h3 className="platforms-title">Нас оценивают на популярных платформах</h3>
        <div className="platforms-grid">
          {platforms.map((platform, index) => (
            <div key={index} className="platform-card" style={{'--accent-color': platform.color}}>
              <div className="platform-header">
                <div className="platform-logo">
                  <img 
                    src={platform.logo} 
                    alt={platform.logoAlt}
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'block';
                    }}
                  />
                  <div className="logo-fallback" style={{display: 'none'}}>
                    {platform.name === 'Яндекс Карты' ? '🗺️' : 
                     platform.name === 'Google Maps' ? '🌍' : '📍'}
                  </div>
                </div>
                <h3 className="platform-name">{platform.name}</h3>
              </div>
              <div className="platform-rating">
                <div className="rating-stars">
                  {renderStars(platform.rating)}
                </div>
                <span className="rating-number">{platform.rating}</span>
              </div>
              <div className="platform-reviews">
                {platform.reviewCount} отзывов
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews Slider */}
      <div className="reviews-slider-section">
        <div className="slider-header">
          <h3 className="slider-title">Что говорят наши клиенты</h3>
          <div className="slider-nav">
            <button className="nav-btn prev" onClick={prevSlide}>
              <FaChevronLeft />
            </button>
            <button className="nav-btn next" onClick={nextSlide}>
              <FaChevronRight />
            </button>
          </div>
        </div>
        
        <div className="reviews-slider">
          <div 
            className="reviews-track" 
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {Array.from({ length: Math.ceil(filteredReviews.length / 3) }).map((_, slideIndex) => (
              <div key={slideIndex} className="reviews-slide">
                {filteredReviews
                  .slice(slideIndex * 3, slideIndex * 3 + 3)
                  .map((review) => (
                    <div key={review.id} className={`review-card ${review.isNew ? 'new-review' : ''}`}>
                      <div className="review-header">
                        <div className="reviewer-info">
                          <div className="reviewer-avatar">
                            {typeof review.avatar === 'string' && review.avatar.startsWith('data:') ? (
                              <img src={review.avatar} alt="User avatar" />
                            ) : (
                              review.avatar
                            )}
                          </div>
                          <div className="reviewer-details">
                            <h4 className="reviewer-name">{review.name}</h4>
                            <div className="review-meta">
                              <span className="review-date">{review.date}</span>
                              <span className="review-source">{getSourceName(review.source)}</span>
                            </div>
                          </div>
                        </div>
                        <div className="review-rating">
                          {renderStars(review.rating)}
                        </div>
                      </div>
                      
                      <div className="review-content">
                        <FaQuoteLeft className="quote-icon" />
                        <p className="review-text">{review.text}</p>
                      </div>
                    </div>
                  ))
                }
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="reviews-actions">
        <button 
          className="action-btn primary"
          onClick={() => setShowReviewForm(true)}
        >
          <FaPlus className="btn-icon" />
          Оставить отзыв
        </button>
        <button className="action-btn secondary">
          <FaEye className="btn-icon" />
          Показать больше
        </button>
      </div>

      {/* Review Form Modal */}
      {showReviewForm && (
        <div className="review-form-modal">
          <div className="review-form-content">
            <div className="form-header">
              <h3>Оставить отзыв</h3>
              <button 
                className="close-form"
                onClick={() => setShowReviewForm(false)}
              >
                ×
              </button>
            </div>
            
            <form onSubmit={handleSubmitReview}>
              <div className="form-group">
                <label>Ваше имя *</label>
                <input
                  type="text"
                  value={newReview.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="Введите ваше имя"
                  required
                />
              </div>

              <div className="form-group">
                <label>Фото профиля</label>
                <div className="avatar-upload">
                  <div className="avatar-preview">
                    {newReview.avatarPreview ? (
                      <img src={newReview.avatarPreview} alt="Avatar preview" />
                    ) : (
                      <div className="avatar-placeholder">👤</div>
                    )}
                  </div>
                  <div className="upload-controls">
                    <input
                      type="file"
                      id="avatar-upload"
                      accept="image/*"
                      onChange={handleAvatarUpload}
                      style={{ display: 'none' }}
                    />
                    <label htmlFor="avatar-upload" className="upload-btn">
                      📷 Выбрать фото
                    </label>
                    {newReview.avatarPreview && (
                      <button
                        type="button"
                        onClick={removeAvatar}
                        className="remove-btn"
                      >
                        🗑️ Удалить
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label>Рейтинг *</label>
                <div className="rating-input">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button
                      key={star}
                      type="button"
                      className={`star-btn ${star <= newReview.rating ? 'active' : ''}`}
                      onClick={() => handleInputChange('rating', star)}
                    >
                      <FaStar />
                    </button>
                  ))}
                  <span className="rating-text">({newReview.rating} из 5)</span>
                </div>
              </div>

              <div className="form-group">
                <label>Источник</label>
                <select
                  value={newReview.source}
                  onChange={(e) => handleInputChange('source', e.target.value)}
                >
                  <option value="google">Google Maps</option>
                  <option value="yandex">Яндекс Карты</option>
                  <option value="2gis">2ГИС</option>
                </select>
              </div>

              <div className="form-group">
                <label>Ваш отзыв *</label>
                <textarea
                  value={newReview.text}
                  onChange={(e) => handleInputChange('text', e.target.value)}
                  placeholder="Поделитесь своим опытом..."
                  rows="4"
                  required
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="submit-btn">
                  Отправить отзыв
                </button>
                <button 
                  type="button" 
                  className="cancel-btn"
                  onClick={() => setShowReviewForm(false)}
                >
                  Отмена
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
