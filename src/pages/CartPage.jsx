import React, { useState, useEffect } from 'react';
import { FaTrash, FaPlus, FaMinus, FaArrowLeft, FaShoppingCart } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs/Breadcrumbs';
import './CartPage.css';

export default function CartPage() {
  const [cart, setCart] = useState([]);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [orderForm, setOrderForm] = useState({
    name: '',
    phone: '',
    email: '',
    carModel: '',
    paymentMethod: 'cash',
    wishes: '',
    agreeToTerms: false
  });
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const navigate = useNavigate();

  // Загружаем корзину из localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  // Обновление количества товара
  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    
    const updatedCart = cart.map(item => 
      item.id === itemId ? { ...item, quantity: newQuantity } : item
    );
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  // Удаление из корзины
  const removeFromCart = (itemId) => {
    const updatedCart = cart.filter(item => item.id !== itemId);
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  // Очистить корзину
  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('cart');
  };

  // Подсчет общей стоимости
  const getTotalPrice = () => {
    return cart.reduce((total, item) => {
      // Проверяем, является ли цена числом или строкой
      let price = 0;
      if (typeof item.price === 'number') {
        price = item.price;
      } else if (typeof item.price === 'string') {
        price = parseFloat(item.price.replace(/[^\d]/g, '')) || 0;
      }
      return total + (price * item.quantity);
    }, 0);
  };

  // Функции для модального окна заказа
  const openOrderModal = () => {
    setShowOrderModal(true);
    window.dispatchEvent(new Event('modalOpen'));
    
    // Автоматически заполняем модели автомобилей из корзины
    const carModels = cart.map(item => item.name).join(', ');
    setOrderForm(prev => ({ ...prev, carModel: carModels }));
  };

  const closeOrderModal = () => {
    setShowOrderModal(false);
    window.dispatchEvent(new Event('modalClose'));
  };

  const handleFormChange = (field, value) => {
    setOrderForm(prev => ({ ...prev, [field]: value }));
  };

  const formatPhoneNumber = (value) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 3) return `+996 (${numbers}`;
    if (numbers.length <= 6) return `+996 (${numbers.slice(0, 3)}) ${numbers.slice(3)}`;
    if (numbers.length <= 8) return `+996 (${numbers.slice(0, 3)}) ${numbers.slice(3, 6)}-${numbers.slice(6)}`;
    return `+996 (${numbers.slice(0, 3)}) ${numbers.slice(3, 6)}-${numbers.slice(6, 8)}-${numbers.slice(8, 10)}`;
  };

  const handlePhoneChange = (e) => {
    const formatted = formatPhoneNumber(e.target.value);
    handleFormChange('phone', formatted);
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    
    if (!orderForm.name.trim()) {
      alert('Пожалуйста, введите ваше имя');
      return;
    }
    
    if (!orderForm.phone.trim() || orderForm.phone.length < 19) {
      alert('Пожалуйста, введите корректный номер телефона');
      return;
    }
    
    if (!orderForm.agreeToTerms) {
      alert('Необходимо согласие на обработку персональных данных');
      return;
    }
    
    // Показываем сообщение об успехе
    setShowSuccessMessage(true);
    
    // Закрываем модальное окно через 3 секунды
    setTimeout(() => {
      setShowSuccessMessage(false);
      closeOrderModal();
      // Очищаем форму
      setOrderForm({
        name: '',
        phone: '',
        email: '',
        carModel: '',
        paymentMethod: 'cash',
        wishes: '',
        agreeToTerms: false
      });
    }, 3000);
  };

  const openWhatsApp = () => {
    const message = `Здравствуйте! Хочу оформить заказ на автомобиль(и): ${orderForm.carModel}. Мои контакты: ${orderForm.name}, ${orderForm.phone}`;
    const url = `https://wa.me/996708259139?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const openTelegram = () => {
    const message = `Здравствуйте! Хочу оформить заказ на автомобиль(и): ${orderForm.carModel}. Мои контакты: ${orderForm.name}, ${orderForm.phone}`;
    const url = `https://t.me/silent_abc`;
    window.open(url, '_blank');
  };

  return (
    <div className="cart-page">
      {/* Breadcrumbs */}
      <Breadcrumbs />

      <div className="cart-container">
        <div className="cart-header">

          <h1 className="cart-title">
            <FaShoppingCart className="title-icon" />
            Корзина {cart.length}
          </h1>
          {cart.length > 0 && (
            <button className="clear-all-btn" onClick={clearCart}>
              <FaTrash />
              Очистить корзину
            </button>
          )}
        </div>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <FaShoppingCart className="empty-icon" />
            <h2>Ваша корзина пуста</h2>
            <p>Добавьте товары в корзину, чтобы оформить заказ</p>
            <button className="browse-button" onClick={() => navigate('/products')}>
              Перейти к покупкам
            </button>
          </div>
        ) : (
          <div className="cart-content">
            <div className="cart-items">
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="item-image">
                    <img 
                      src={item.image || '/logo512.png'} 
                      alt={item.name}
                      onError={(e) => { e.currentTarget.src = '/logo512.png'; }}
                    />
                  </div>
                  <div className="item-details">
                    <h3 className="item-name">{item.name}</h3>
                    <p className="item-description">{item.description || 'Описание товара'}</p>
                    <div className="item-meta">
                      <span className="item-brand">{item.brand}</span>
                      <span className="item-year">{item.year || '2024'}</span>
                    </div>
                  </div>
                  <div className="item-price">{item.price}</div>
                  <div className="item-controls">
                    <div className="item-quantity">
                      <button 
                        className="quantity-btn"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        <FaMinus />
                      </button>
                      <span className="quantity-value">{item.quantity}</span>
                      <button 
                        className="quantity-btn"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <FaPlus />
                      </button>
                    </div>
                    <button 
                      className="remove-item"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="cart-summary">
              <div className="summary-card">
                <h3>Итого к оплате</h3>
                <div className="summary-details">
                  <div className="summary-row">
                    <span>Товары ({cart.length}):</span>
                    <span>{getTotalPrice().toLocaleString()} ₽</span>
                  </div>
                  <div className="summary-row">
                    <span>Доставка:</span>
                    <span>Бесплатно</span>
                  </div>
                  <div className="summary-total">
                    <span>Итого:</span>
                    <span>{getTotalPrice().toLocaleString()} ₽</span>
                  </div>
                </div>
                <button className="checkout-btn" onClick={openOrderModal}>
                  Оформить заказ
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Модальное окно оформления заказа */}
      {showOrderModal && (
        <div className="cart-order-modal" onClick={closeOrderModal}>
          <div className="cart-order-modal-content" onClick={(e) => e.stopPropagation()}>
            {!showSuccessMessage ? (
              <>
                <div className="cart-order-modal-header">
                  <h2>Оформление заказа</h2>
                  <button className="cart-close-modal" onClick={closeOrderModal}>✕</button>
                </div>
                
                <p className="cart-order-subtitle">Заполните форму, и наш менеджер свяжется с вами для подтверждения</p>
                
                <form onSubmit={handleSubmitOrder} className="cart-order-form">
                  <div className="cart-form-group">
                    <label>Имя *</label>
                    <input
                      type="text"
                      value={orderForm.name}
                      onChange={(e) => handleFormChange('name', e.target.value)}
                      placeholder="Введите ваше имя"
                      required
                    />
                  </div>
                  
                  <div className="cart-form-group">
                    <label>Телефон *</label>
                    <input
                      type="tel"
                      value={orderForm.phone}
                      onChange={handlePhoneChange}
                      placeholder="+996 (___) ___-__-__"
                      maxLength="19"
                      required
                    />
                  </div>
                  
                  <div className="cart-form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      value={orderForm.email}
                      onChange={(e) => handleFormChange('email', e.target.value)}
                      placeholder="example@mail.com"
                    />
                  </div>
                  
                  <div className="cart-form-group">
                    <label>Модель автомобиля</label>
                    <input
                      type="text"
                      value={orderForm.carModel}
                      onChange={(e) => handleFormChange('carModel', e.target.value)}
                      placeholder="Выберите модель"
                      readOnly
                    />
                  </div>
                  
                  <div className="cart-form-group">
                    <label>Способ оплаты</label>
                    <div className="cart-payment-options">
                      <label className="cart-radio-option">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="cash"
                          checked={orderForm.paymentMethod === 'cash'}
                          onChange={(e) => handleFormChange('paymentMethod', e.target.value)}
                        />
                        <span>Наличными</span>
                      </label>
                      <label className="cart-radio-option">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="installment"
                          checked={orderForm.paymentMethod === 'installment'}
                          onChange={(e) => handleFormChange('paymentMethod', e.target.value)}
                        />
                        <span>Рассрочка</span>
                      </label>
                      <label className="cart-radio-option">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="credit"
                          checked={orderForm.paymentMethod === 'credit'}
                          onChange={(e) => handleFormChange('paymentMethod', e.target.value)}
                        />
                        <span>Автокредит</span>
                      </label>
                    </div>
                  </div>
                  
                  <div className="cart-form-group">
                    <label>Дополнительные пожелания</label>
                    <textarea
                      value={orderForm.wishes}
                      onChange={(e) => handleFormChange('wishes', e.target.value)}
                      placeholder="Укажите ваши пожелания..."
                      rows="3"
                    />
                  </div>
                  
                  <div className="cart-form-group cart-checkbox-group">
                    <label className="cart-checkbox-label">
                      <input
                        type="checkbox"
                        checked={orderForm.agreeToTerms}
                        onChange={(e) => handleFormChange('agreeToTerms', e.target.checked)}
                        required
                      />
                      <span>Я согласен на обработку персональных данных</span>
                    </label>
                  </div>
                  
                  <button type="submit" className="cart-submit-order-btn">
                    Оформить заказ 🚗
                  </button>
                </form>
                
                <div className="cart-contact-options">
                  <p>Или свяжитесь с нами напрямую:</p>
                  <div className="cart-contact-buttons">
                    <button className="cart-whatsapp-btn" onClick={openWhatsApp}>
                      <span className="cart-whatsapp-icon">📱</span>
                      WhatsApp
                    </button>
                    <button className="cart-telegram-btn" onClick={openTelegram}>
                      <span className="cart-telegram-icon">✈️</span>
                      Telegram
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="cart-success-message">
                <div className="cart-success-icon">✅</div>
                <h3>Спасибо! Ваша заявка принята</h3>
                <p>Мы свяжемся с вами в течение 10 минут</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
