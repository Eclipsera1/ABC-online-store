import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FaSearch, 
  FaFilter, 
  FaStar, 
  FaThumbsUp, 
  FaThumbsDown, 
  FaFlag, 
  FaChevronDown,
  FaChevronUp,
  FaUpload,
  FaUser,
  FaCalendarAlt,
  FaSort
} from 'react-icons/fa';
import Breadcrumbs from '../components/Breadcrumbs/Breadcrumbs';
import './ReviewsPage.css';

const ReviewsPage = () => {
  const navigate = useNavigate();

  // Sample reviews data
  const [allReviews] = useState([
    {
      id: 1,
      name: 'Александр Петров',
      email: 'alex@example.com',
      avatar: '/avatars/user1.jpg',
      rating: 5,
      date: '2024-08-25',
      text: 'Отличный автосалон! Купил BMW X5, очень доволен обслуживанием. Менеджеры профессиональные, помогли с выбором и оформлением документов. Рекомендую!',
      helpful: 15,
      reported: false,
      photos: ['/reviews/photo1.jpg']
    },
    {
      id: 2,
      name: 'Мария Иванова',
      email: 'maria@example.com',
      avatar: '/avatars/user2.jpg',
      rating: 4,
      date: '2024-08-20',
      text: 'Отличный автосалон! Купил BMW X5, очень доволен обслуживанием. Менеджеры профессиональные, помогли с выбором и оформлением документов. Рекомендую!Отличный автосалон! Купил BMW X5, очень доволен обслуживанием. Менеджеры профессиональные, помогли с выбором и оформлением документов. Рекомендую!',
      helpful: 8,
      reported: false,
      photos: []
    },
    {
      id: 3,
      name: 'Дмитрий Сидоров',
      email: 'dmitry@example.com',
      avatar: '/avatars/user3.jpg',
      rating: 4,
      date: '2024-08-18',
      text: 'Отличный автосалон! Купил BMW X5, очень доволен обслуживанием. Менеджеры профессиональные, помогли с выбором и оформлением документов. Рекомендую!Отличный автосалон! Купил BMW X5, очень доволен обслуживанием. Менеджеры профессиональные, помогли с выбором и оформлением документов. Рекомендую!',
      helpful: 3,
      reported: false,
      photos: []
    },
    {
      id: 4,
      name: 'Елена Козлова',
      email: 'elena@example.com',
      avatar: '/avatars/user4.jpg',
      rating: 5,
      date: '2024-08-15',
      text: 'Превосходный сервис! Купила Audi A4, все прошло быстро и без проблем. Особенно понравилось, что предложили тест-драйв и подробно рассказали о всех функциях автомобиля.',
      helpful: 22,
      reported: false,
      photos: ['/reviews/photo2.jpg', '/reviews/photo3.jpg']
    },
    {
      id: 5,
      name: 'Игорь Волков',
      email: 'igor@example.com',
      avatar: '/avatars/user5.jpg',
      rating: 4,
      date: '2024-08-10',
      text: 'Отличный автосалон! Купил BMW X5, очень доволен обслуживанием. Менеджеры профессиональные, помогли с выбором и оформлением документов. Рекомендую!Отличный автосалон! Купил BMW X5, очень доволен обслуживанием. Менеджеры профессиональные, помогли с выбором и оформлением документов. Рекомендую!',
      helpful: 5,
      reported: false,
      photos: []
    },
    {
      id: 6,
      name: 'Анна Смирнова',
      email: 'anna@example.com',
      avatar: '/avatars/user6.jpg',
      rating: 4,
      date: '2024-08-05',
      text: 'Отличный автосалон! Купил BMW X5, очень доволен обслуживанием. Менеджеры профессиональные, помогли с выбором и оформлением документов. Рекомендую!Отличный автосалон! Купил BMW X5, очень доволен обслуживанием. Менеджеры профессиональные, помогли с выбором и оформлением документов. Рекомендую!',
      helpful: 12,
      reported: false,
      photos: []
    },
    {
      id: 7,
      name: 'Сергей Михайлов',
      email: 'sergey@example.com',
      avatar: '/avatars/user7.jpg',
      rating: 5,
      date: '2024-08-01',
      text: 'Великолепный сервис! Приобрел Mercedes-Benz C-Class. Персонал очень внимательный, все объяснили подробно. Автомобиль в отличном состоянии.',
      helpful: 18,
      reported: false,
      photos: []
    },
    {
      id: 8,
      name: 'Татьяна Николаева',
      email: 'tatiana@example.com',
      avatar: '/avatars/user8.jpg',
      rating: 4,
      date: '2024-07-28',
      text: 'Хороший автосалон, купила Volkswagen Tiguan. Менеджер помог с выбором, предложил несколько вариантов. Оформление прошло быстро.',
      helpful: 9,
      reported: false,
      photos: []
    },
    {
      id: 9,
      name: 'Владимир Кузнецов',
      email: 'vladimir@example.com',
      avatar: '/avatars/user9.jpg',
      rating: 5,
      date: '2024-07-25',
      text: 'Отличное место для покупки автомобиля! Взял Skoda Octavia, все прошло на высшем уровне. Рекомендую всем друзьям и знакомым.',
      helpful: 14,
      reported: false,
      photos: ['/reviews/photo4.jpg']
    },
    {
      id: 10,
      name: 'Ольга Федорова',
      email: 'olga@example.com',
      avatar: '/avatars/user10.jpg',
      rating: 4,
      date: '2024-07-20',
      text: 'Профессиональный подход к клиентам. Купила Kia Sportage, консультант рассказал все особенности модели. Довольна покупкой.',
      helpful: 7,
      reported: false,
      photos: []
    },
    {
      id: 11,
      name: 'Андрей Соколов',
      email: 'andrey@example.com',
      avatar: '/avatars/user11.jpg',
      rating: 5,
      date: '2024-07-15',
      text: 'Превосходный автосалон! Приобрел Hyundai Tucson, очень доволен качеством обслуживания. Все четко, быстро и профессионально.',
      helpful: 11,
      reported: false,
      photos: []
    },
    {
      id: 12,
      name: 'Наталья Морозова',
      email: 'natalia@example.com',
      avatar: '/avatars/user12.jpg',
      rating: 4,
      date: '2024-07-10',
      text: 'Хороший выбор автомобилей, адекватные цены. Купила Toyota RAV4, менеджер помог с оформлением кредита. Спасибо за сервис!',
      helpful: 6,
      reported: false,
      photos: []
    }
  ]);

  // States
  const [filteredReviews, setFilteredReviews] = useState(allReviews);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRating, setSelectedRating] = useState('');
  const [sortBy, setSortBy] = useState('date-desc');
  const [showFilters, setShowFilters] = useState(false);
  const [expandedReviews, setExpandedReviews] = useState(new Set());
  const [reviewsData, setReviewsData] = useState(allReviews);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  
  // Pagination
  const [isExpanded, setIsExpanded] = useState(false);
  const defaultItemsCount = 6;
  const expandedItemsCount = 18;

  // Form states
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rating: 5,
    text: '',
    photos: []
  });
  const [formErrors, setFormErrors] = useState({});

  // Statistics
  const calculateStats = () => {
    const total = reviewsData.length;
    const avgRating = reviewsData.reduce((sum, review) => sum + review.rating, 0) / total;
    const ratingCounts = [1, 2, 3, 4, 5].map(rating => 
      reviewsData.filter(review => review.rating === rating).length
    );
    
    return {
      total,
      avgRating: avgRating.toFixed(1),
      ratingCounts
    };
  };

  const stats = calculateStats();

  // Filter and sort reviews
  useEffect(() => {
    let filtered = reviewsData.filter(review => {
      const matchesSearch = review.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           review.text.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesRating = selectedRating === '' || review.rating === parseInt(selectedRating);
      
      return matchesSearch && matchesRating;
    });

    // Sort reviews
    switch (sortBy) {
      case 'date-desc':
        filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
        break;
      case 'date-asc':
        filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
        break;
      case 'rating-desc':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'rating-asc':
        filtered.sort((a, b) => a.rating - b.rating);
        break;
      case 'helpful':
        filtered.sort((a, b) => b.helpful - a.helpful);
        break;
      default:
        break;
    }

    setFilteredReviews(filtered);
  }, [reviewsData, searchTerm, selectedRating, sortBy]);

  // Get current reviews to display
  const currentItemsCount = isExpanded ? expandedItemsCount : defaultItemsCount;
  const currentReviews = filteredReviews.slice(0, currentItemsCount);
  const hasMoreReviews = filteredReviews.length > defaultItemsCount;

  // Handlers
  const toggleExpanded = (reviewId) => {
    const newExpanded = new Set(expandedReviews);
    if (newExpanded.has(reviewId)) {
      newExpanded.delete(reviewId);
    } else {
      newExpanded.add(reviewId);
    }
    setExpandedReviews(newExpanded);
  };

  const handleToggleReviews = () => {
    setIsExpanded(!isExpanded);
  };

  const handleLike = (reviewId) => {
    setReviewsData(prevReviews => 
      prevReviews.map(review => 
        review.id === reviewId 
          ? { ...review, helpful: review.helpful + 1 }
          : review
      )
    );
  };

  const handleReport = (reviewId) => {
    // In real app, this would make an API call
    console.log('Reported review:', reviewId);
  };

  const showToastNotification = (message) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 4000);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Имя обязательно';
    if (!formData.email.trim()) errors.email = 'Email обязателен';
    if (!formData.text.trim()) errors.text = 'Текст отзыва обязателен';
    if (formData.text.length < 10) errors.text = 'Отзыв должен содержать минимум 10 символов';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    // Create new review
    const newReview = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      avatar: '/avatars/user-new.jpg',
      rating: formData.rating,
      date: new Date().toISOString().split('T')[0],
      text: formData.text,
      helpful: 0,
      reported: false,
      photos: formData.photos.map(photo => URL.createObjectURL(photo))
    };

    // Add new review to the beginning of the list
    setReviewsData(prevReviews => [newReview, ...prevReviews]);
    
    // Show success notification
    showToastNotification('Спасибо за ваш отзыв! Он успешно добавлен.');
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      rating: 5,
      text: '',
      photos: []
    });
    setFormErrors({});
    setShowForm(false);
    document.body.classList.remove('modal-open');
    window.dispatchEvent(new Event('modalClose'));
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    setFormData(prev => ({
      ...prev,
      photos: [...prev.photos, ...files]
    }));
  };

  const removePhoto = (index) => {
    setFormData(prev => ({
      ...prev,
      photos: prev.photos.filter((_, i) => i !== index)
    }));
  };

  const renderStars = (rating, interactive = false, onRate = null) => {
    return (
      <div className="reviews-stars">
        {[1, 2, 3, 4, 5].map(star => (
          <FaStar
            key={star}
            className={`reviews-star ${star <= rating ? 'filled' : ''} ${interactive ? 'interactive' : ''}`}
            onClick={interactive ? () => onRate(star) : undefined}
          />
        ))}
      </div>
    );
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const truncateText = (text, maxLength = 200) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <div className="reviews-page">
      <Breadcrumbs/>
      
      <div className="reviews-container">
        {/* Hero Section */}
        <div className="reviews-hero-section">
          <h1>Отзывы наших клиентов</h1>
          <p>Читайте мнения реальных покупателей и оставьте свой отзыв</p>
        </div>

        {/* Statistics */}
        <div className="reviews-stats">
          <div className="reviews-stats-overview">
            <div className="reviews-avg-rating">
              <span className="reviews-rating-number">{stats.avgRating}</span>
              {renderStars(Math.round(stats.avgRating))}
              <span className="reviews-total-reviews">на основе {stats.total} отзывов</span>
            </div>
          </div>
          
          <div className="reviews-rating-breakdown">
            {[5, 4, 3, 2, 1].map(rating => {
              const count = stats.ratingCounts[rating - 1];
              const percentage = (count / stats.total) * 100;
              
              return (
                <div key={rating} className="reviews-rating-bar">
                  <span className="reviews-rating-label">{rating} ★</span>
                  <div className="reviews-progress-bar">
                    <div 
                      className="reviews-progress-fill" 
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                  <span className="reviews-rating-count">{count}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Controls */}
        <div className="reviews-controls">
          <div className="reviews-search-bar">
            <FaSearch className="reviews-search-icon" />
            <input
              type="text"
              placeholder="Поиск по имени или тексту отзыва..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="reviews-controls-right">
            <button 
              className={`reviews-filter-toggle ${showFilters ? 'active' : ''}`}
              onClick={() => setShowFilters(!showFilters)}
            >
              <FaFilter /> Фильтры
            </button>
            
            <select 
              className="reviews-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="date-desc">Сначала новые</option>
              <option value="date-asc">Сначала старые</option>
              <option value="rating-desc">Высокий рейтинг</option>
              <option value="rating-asc">Низкий рейтинг</option>
              <option value="helpful">По полезности</option>
            </select>

            <button 
              className="reviews-add-review-btn"
              onClick={() => {
                setShowForm(true);
                document.body.classList.add('modal-open');
                window.dispatchEvent(new Event('modalOpen'));
              }}
            >
              Оставить отзыв
            </button>
          </div>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="reviews-filters-panel">
            <div className="reviews-filter-group">
              <label>Фильтр по рейтингу:</label>
              <select 
                value={selectedRating}
                onChange={(e) => setSelectedRating(e.target.value)}
              >
                <option value="">Все рейтинги</option>
                <option value="5">5 звезд</option>
                <option value="4">4 звезды</option>
                <option value="3">3 звезды</option>
                <option value="2">2 звезды</option>
                <option value="1">1 звезда</option>
              </select>
            </div>
          </div>
        )}

        {/* Reviews List */}
        <div className="reviews-list">
          {currentReviews.map(review => {
            const isExpanded = expandedReviews.has(review.id);
            const shouldTruncate = review.text.length > 200;
            
            return (
              <div key={review.id} className="reviews-card">
                <div className="reviews-header">
                  <div className="reviews-reviewer-info">
                    <div className="reviews-avatar">
                      <FaUser />
                    </div>
                    <div className="reviews-reviewer-details">
                      <h4 className="reviews-reviewer-name">{review.name}</h4>
                      <div className="reviews-meta">
                        <FaCalendarAlt className="reviews-meta-icon" />
                        <span className="reviews-date">{formatDate(review.date)}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="reviews-rating">
                    {renderStars(review.rating)}
                  </div>
                </div>

                <div className="reviews-content">
                  <p className="reviews-text">
                    {isExpanded || !shouldTruncate 
                      ? review.text 
                      : truncateText(review.text)
                    }
                  </p>
                  
                  {shouldTruncate && (
                    <button 
                      className="reviews-expand-btn"
                      onClick={() => toggleExpanded(review.id)}
                    >
                      {isExpanded ? (
                        <>Свернуть <FaChevronUp /></>
                      ) : (
                        <>Подробнее <FaChevronDown /></>
                      )}
                    </button>
                  )}

                  {review.photos.length > 0 && (
                    <div className="reviews-photos">
                      {review.photos.map((photo, index) => (
                        <img key={index} src={photo} alt={`Фото ${index + 1}`} />
                      ))}
                    </div>
                  )}
                </div>

                <div className="reviews-actions">
                  <button 
                    className="reviews-action-btn helpful"
                    onClick={() => handleLike(review.id)}
                  >
                    <FaThumbsUp /> Полезно ({review.helpful})
                  </button>
                  
                  <button 
                    className="reviews-action-btn report"
                    onClick={() => handleReport(review.id)}
                  >
                    <FaFlag /> Пожаловаться
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Load More */}
        {hasMoreReviews && (
          <div className="reviews-load-more">
            <button 
              className="reviews-load-more-btn" 
              onClick={handleToggleReviews}
            >
              {isExpanded ? 'Свернуть' : 'Показать ещё'}
            </button>
          </div>
        )}

        {/* Review Form Modal */}
        {showForm && (
          <div className="reviews-modal-overlay" onClick={() => {
            setShowForm(false);
            document.body.classList.remove('modal-open');
            window.dispatchEvent(new Event('modalClose'));
          }}>
            <div className="reviews-modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="reviews-modal-header">
                <h3>Оставить отзыв</h3>
                <button 
                  className="reviews-close-btn"
                  onClick={() => {
                    setShowForm(false);
                    document.body.classList.remove('modal-open');
                    window.dispatchEvent(new Event('modalClose'));
                  }}
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleFormSubmit} className="reviews-form">
                <div className="reviews-form-group">
                  <label>Имя *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className={formErrors.name ? 'error' : ''}
                  />
                  {formErrors.name && <span className="reviews-error-text">{formErrors.name}</span>}
                </div>

                <div className="reviews-form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    className={formErrors.email ? 'error' : ''}
                  />
                  {formErrors.email && <span className="reviews-error-text">{formErrors.email}</span>}
                </div>

                <div className="reviews-form-group">
                  <label>Оценка *</label>
                  <div className="reviews-rating-input">
                    {renderStars(formData.rating, true, (rating) => 
                      setFormData(prev => ({ ...prev, rating }))
                    )}
                  </div>
                </div>

                <div className="reviews-form-group">
                  <label>Отзыв *</label>
                  <textarea
                    value={formData.text}
                    onChange={(e) => setFormData(prev => ({ ...prev, text: e.target.value }))}
                    placeholder="Поделитесь своим опытом..."
                    rows={5}
                    className={formErrors.text ? 'error' : ''}
                  />
                  {formErrors.text && <span className="reviews-error-text">{formErrors.text}</span>}
                </div>

                <div className="reviews-form-group">
                  <label>Фотографии</label>
                  <div className="reviews-file-upload">
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleFileUpload}
                      id="photo-upload"
                      style={{ display: 'none' }}
                    />
                    <label htmlFor="photo-upload" className="reviews-upload-btn">
                      <FaUpload /> Загрузить фото
                    </label>
                  </div>
                  
                  {formData.photos.length > 0 && (
                    <div className="reviews-uploaded-photos">
                      {formData.photos.map((photo, index) => (
                        <div key={index} className="reviews-photo-preview">
                          <span>{photo.name}</span>
                          <button 
                            type="button"
                            onClick={() => removePhoto(index)}
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="reviews-form-actions">
                  <button type="button" onClick={() => {
                    setShowForm(false);
                    document.body.classList.remove('modal-open');
                    window.dispatchEvent(new Event('modalClose'));
                  }}>
                    Отмена
                  </button>
                  <button type="submit" className="reviews-submit-btn">
                    Отправить отзыв
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>

      {/* Custom Footer */}
      

      {showToast && (
        <div className="reviews-toast-notification">
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};

export default ReviewsPage;
