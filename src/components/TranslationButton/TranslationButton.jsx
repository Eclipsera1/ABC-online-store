import React, { useState, useRef, useEffect } from 'react';
import { FaGlobe, FaChevronDown } from 'react-icons/fa';
import useTranslation from '../../hooks/useTranslation';
import './TranslationButton.css';

const TranslationButton = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const { currentLanguage, languages, isTranslating, translatePage } = useTranslation();
  const dropdownRef = useRef(null);

  const currentLang = languages.find(lang => lang.code === currentLanguage);

  const handleLanguageChange = async (langCode) => {
    if (langCode !== currentLanguage) {
      await translatePage(langCode);
    }
    setIsDropdownOpen(false);
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  // Закрытие dropdown при клике вне компонента
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="translation-button" ref={dropdownRef}>
      <button 
        className={`translate-btn ${isTranslating ? 'translating' : ''}`}
        onClick={toggleDropdown}
        disabled={isTranslating}
        title="Выберите язык"
      >
        <FaGlobe className="globe-icon" />
        <span className="current-lang">
          <span className="flag">{currentLang?.flag}</span>
          <span className="lang-code">{currentLang?.code.toUpperCase()}</span>
        </span>
        <FaChevronDown className={`chevron ${isDropdownOpen ? 'open' : ''}`} />
        {isTranslating && <div className="loading-spinner"></div>}
      </button>

      {isDropdownOpen && (
        <div className="language-dropdown">
          <div className="dropdown-header">
            <FaGlobe />
            <span>Выберите язык</span>
          </div>
          <div className="language-list">
            {languages.map((language) => (
              <button
                key={language.code}
                className={`language-option ${currentLanguage === language.code ? 'active' : ''}`}
                onClick={() => handleLanguageChange(language.code)}
                disabled={isTranslating}
              >
                <span className="flag">{language.flag}</span>
                <span className="lang-name">{language.name}</span>
                <span className="lang-code">{language.code.toUpperCase()}</span>
                {currentLanguage === language.code && (
                  <span className="checkmark">✓</span>
                )}
              </button>
            ))}
          </div>
          <div className="dropdown-footer">
            <small>Перевод выполняется Google Translate</small>
          </div>
        </div>
      )}
    </div>
  );
};

export default TranslationButton;
