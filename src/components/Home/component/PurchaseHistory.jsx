import React, { useState } from 'react';
import { FaShoppingBag, FaTimes, FaCalendarAlt, FaCar, FaDollarSign } from 'react-icons/fa';
import './../styles/PurchaseHistory.css';

export default function PurchaseHistory() {
  const [isOpen, setIsOpen] = useState(false);
  const [purchases] = useState([
    {
      id: 1,
      car: 'Toyota Camry',
      date: '2024-01-15',
      price: '2,500,000 ₽',
      status: 'completed',
      image: 'https://via.placeholder.com/60x40/007bff/ffffff?text=Toyota'
    },
    {
      id: 2,
      car: 'Honda Civic',
      date: '2023-12-20',
      price: '1,800,000 ₽',
      status: 'completed',
      image: 'https://via.placeholder.com/60x40/28a745/ffffff?text=Honda'
    },
    {
      id: 3,
      car: 'BMW X5',
      date: '2023-11-10',
      price: '4,200,000 ₽',
      status: 'completed',
      image: 'https://via.placeholder.com/60x40/6f42c1/ffffff?text=BMW'
    }
  ]);

  const toggleHistory = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="purchase-history-container">
      <div className="icon-item history-icon" onClick={toggleHistory}>
        <FaShoppingBag className="utility-icon" />
      </div>

      {isOpen && (
        <div className="purchase-history-dropdown">
          <div className="purchase-history-overlay" onClick={toggleHistory}></div>
          <div className="purchase-history-content">
            <div className="history-header">
              <h3>История покупок</h3>
              <button className="close-history" onClick={toggleHistory}>
                <FaTimes />
              </button>
            </div>
            
            <div className="history-content">
              {purchases.length > 0 ? (
                <div className="purchases-grid">
                  {purchases.map((purchase) => (
                    <div key={purchase.id} className="purchase-card">
                      <div className="purchase-image">
                        <img src={purchase.image} alt={purchase.car} />
                      </div>
                      <div className="purchase-details">
                        <div className="purchase-car">{purchase.car}</div>
                        <div className="purchase-info">
                          <span className="purchase-date">
                            <FaCalendarAlt /> {new Date(purchase.date).toLocaleDateString('ru-RU')}
                          </span>
                          <span className="purchase-price">
                            <FaDollarSign /> {purchase.price}
                          </span>
                        </div>
                      </div>
                      <div className={`purchase-status ${purchase.status}`}>
                        {purchase.status === 'completed' ? 'Завершена' : 'В процессе'}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-history">
                  <FaCar className="empty-icon" />
                  <p>История покупок пуста</p>
                  <span>Здесь будут отображаться ваши покупки</span>
                </div>
              )}
            </div>
            
            <div className="history-footer">
              <button className="view-all-purchases">
                Посмотреть все покупки
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
