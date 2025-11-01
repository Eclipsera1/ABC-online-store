import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaChevronRight, FaHome } from 'react-icons/fa';
import { useBreadcrumbs } from '../../contexts/BreadcrumbsContext';
import './Breadcrumbs.css';

const Breadcrumbs = ({ className = '' }) => {
  const { breadcrumbs } = useBreadcrumbs();
  const location = useLocation();

  if (breadcrumbs.length <= 1) {
    return null; // Don't show breadcrumbs if only on home page
  }

  return (
    <nav className={`breadcrumbs ${className}`} aria-label="Breadcrumb">
      <ol className="breadcrumbs-list">
        {breadcrumbs.map((crumb, index) => {
          const isLast = index === breadcrumbs.length - 1;
          const isCurrent = crumb.path === location.pathname;
          
          return (
            <li key={crumb.path} className="breadcrumbs-item">
              {index === 0 && <FaHome className="breadcrumbs-home-icon" />}
              
              {!isLast ? (
                <Link 
                  to={crumb.path} 
                  className="breadcrumbs-link"
                  aria-label={`Перейти к ${crumb.name}`}
                >
                  {crumb.name}
                </Link>
              ) : (
                <span 
                  className={`breadcrumbs-current ${isCurrent ? 'active' : ''}`}
                  aria-current="page"
                >
                  {crumb.name}
                </span>
              )}
              
              {!isLast && (
                <FaChevronRight className="breadcrumbs-separator" aria-hidden="true" />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
