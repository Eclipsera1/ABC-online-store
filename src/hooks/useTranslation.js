import { useState, useEffect } from 'react';

const useTranslation = () => {
  const [currentLanguage, setCurrentLanguage] = useState('ru');
  const [isTranslating, setIsTranslating] = useState(false);

  const languages = [
    { code: 'ru', name: 'Русский', flag: '🇷🇺' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'it', name: 'Italiano', flag: '🇮🇹' },
    { code: 'zh', name: '中文', flag: '🇨🇳' },
    { code: 'ja', name: '日本語', flag: '🇯🇵' },
    { code: 'ko', name: '한국어', flag: '🇰🇷' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦' }
  ];

  // Функция для перевода текста
  const translateText = async (text, targetLang) => {
    if (!text || targetLang === 'ru') return text;
    
    try {
      // Используем Google Translate API через публичный endpoint
      const response = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=ru&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`);
      const data = await response.json();
      
      if (data && data[0] && data[0][0] && data[0][0][0]) {
        return data[0][0][0];
      }
      return text;
    } catch (error) {
      console.error('Translation error:', error);
      return text;
    }
  };

  // Функция для перевода всей страницы
  const translatePage = async (targetLang) => {
    if (targetLang === currentLanguage) return;
    
    setIsTranslating(true);
    
    try {
      const textNodes = [];
      const walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT,
        {
          acceptNode: function(node) {
            // Пропускаем скрипты, стили и пустые узлы
            if (node.parentNode.tagName === 'SCRIPT' || 
                node.parentNode.tagName === 'STYLE' ||
                !node.textContent.trim()) {
              return NodeFilter.FILTER_REJECT;
            }
            return NodeFilter.FILTER_ACCEPT;
          }
        }
      );

      let node;
      while (node = walker.nextNode()) {
        if (node.textContent.trim().length > 0) {
          textNodes.push(node);
        }
      }

      // Переводим текст по частям
      const batchSize = 10;
      for (let i = 0; i < textNodes.length; i += batchSize) {
        const batch = textNodes.slice(i, i + batchSize);
        const promises = batch.map(async (textNode) => {
          const originalText = textNode.textContent.trim();
          if (originalText) {
            const translatedText = await translateText(originalText, targetLang);
            textNode.textContent = translatedText;
          }
        });
        
        await Promise.all(promises);
        
        // Небольшая задержка между батчами
        if (i + batchSize < textNodes.length) {
          await new Promise(resolve => setTimeout(resolve, 100));
        }
      }

      // Переводим placeholder'ы в input'ах
      const inputs = document.querySelectorAll('input[placeholder], textarea[placeholder]');
      for (const input of inputs) {
        if (input.placeholder) {
          const translatedPlaceholder = await translateText(input.placeholder, targetLang);
          input.placeholder = translatedPlaceholder;
        }
      }

      // Переводим alt атрибуты изображений
      const images = document.querySelectorAll('img[alt]');
      for (const img of images) {
        if (img.alt) {
          const translatedAlt = await translateText(img.alt, targetLang);
          img.alt = translatedAlt;
        }
      }

      // Переводим title атрибуты
      const elementsWithTitle = document.querySelectorAll('[title]');
      for (const element of elementsWithTitle) {
        if (element.title) {
          const translatedTitle = await translateText(element.title, targetLang);
          element.title = translatedTitle;
        }
      }

      setCurrentLanguage(targetLang);
      localStorage.setItem('selectedLanguage', targetLang);
      
    } catch (error) {
      console.error('Page translation error:', error);
    } finally {
      setIsTranslating(false);
    }
  };

  // Загружаем сохраненный язык при инициализации
  useEffect(() => {
    const savedLanguage = localStorage.getItem('selectedLanguage');
    if (savedLanguage && savedLanguage !== 'ru') {
      setCurrentLanguage(savedLanguage);
      // Автоматически переводим страницу при загрузке
      setTimeout(() => translatePage(savedLanguage), 1000);
    }
  }, []);

  return {
    currentLanguage,
    languages,
    isTranslating,
    translatePage,
    translateText
  };
};

export default useTranslation;
