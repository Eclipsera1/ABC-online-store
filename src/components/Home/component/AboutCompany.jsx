import React, { useRef, useState } from 'react';
import './../styles/AboutCompany.css';

export default function AboutCompany() {
  const blogScrollerRef = useRef(null);
  const [activeTag, setActiveTag] = useState('Автоновости');

  const scrollBlogBy = (delta) => {
    const node = blogScrollerRef.current;
    if (!node) return;
    node.scrollBy({ left: delta, behavior: 'smooth' });
  };

  const blogItems = [
    // Автоновости (3 карточки)
    {
      id: 0,
      title: 'Тест Toyota Camry – надежный семейный седан',
      date: '20 ноября',
      tag: 'Автоновости',
      description: 'Подробный обзор нового Toyota Camry с анализом комфорта и безопасности',
      image: 'toyota-camry'
    },
    {
      id: 1,
      title: 'Honda Civic – компактный и экономичный',
      date: '12 ноября',
      tag: 'Автоновости',
      description: 'Почему Honda Civic остается лучшим выбором для города',
      image: 'honda-civic'
    },
    {
      id: 2,
      title: 'Volkswagen Polo – идеальный первый автомобиль',
      date: '5 ноября',
      tag: 'Автоновости',
      description: 'Обзор компактного хэтчбека для молодых водителей',
      image: 'vw-polo'
    },
    
    // Трейд-ин (8 карточек)
    {
      id: 3,
      title: 'BMW X5 – спортивный кроссовер премиум-класса',
      date: '18 ноября',
      tag: 'Трейд‑ин',
      description: 'Тест-драйв BMW X5 и сравнение с конкурентами в классе люкс',
      image: 'bmw-x5'
    },
    {
      id: 4,
      title: 'Subaru Forester – покоритель бездорожья',
      date: '10 ноября',
      tag: 'Трейд‑ин',
      description: 'Тестируем проходимость и надежность Subaru Forester',
      image: 'subaru-forester'
    },
    {
      id: 5,
      title: 'Nissan Qashqai – городской кроссовер',
      date: '2 ноября',
      tag: 'Трейд‑ин',
      description: 'Практичный выбор для семьи и повседневных поездок',
      image: 'nissan-qashqai'
    },
    {
      id: 6,
      title: 'Ford Focus – современный семейный хэтчбек',
      date: '28 октября',
      tag: 'Трейд‑ин',
      description: 'Обзор обновленного Ford Focus с новыми технологиями безопасности',
      image: 'ford-focus'
    },
    {
      id: 7,
      title: 'Kia Rio – экономичность и комфорт',
      date: '25 октября',
      tag: 'Трейд‑ин',
      description: 'Почему Kia Rio стал лидером продаж в своем классе',
      image: 'kia-rio'
    },
    {
      id: 8,
      title: 'Hyundai Solaris – надежность по доступной цене',
      date: '22 октября',
      tag: 'Трейд‑ин',
      description: 'Обзор обновленного Hyundai Solaris с улучшенным салоном',
      image: 'hyundai-solaris'
    },
    {
      id: 9,
      title: 'Volvo XC60 – скандинавская безопасность',
      date: '18 октября',
      tag: 'Трейд‑ин',
      description: 'Как Volvo XC60 стал эталоном безопасности среди кроссоверов',
      image: 'volvo-xc60'
    },
    {
      id: 10,
      title: 'Mazda CX-5 – сочетание стиля и технологий',
      date: '15 октября',
      tag: 'Трейд‑ин',
      description: 'Почему Mazda CX-5 полюбился автолюбителям по всему миру',
      image: 'mazda-cx5'
    },
    
    // Лизинг (6 карточек)
    {
      id: 11,
      title: 'Mercedes-Benz S-Class – эталон роскоши',
      date: '15 ноября',
      tag: 'Лизинг',
      description: 'Обзор флагманского седана Mercedes с новейшими технологиями',
      image: 'mercedes-s'
    },
    {
      id: 12,
      title: 'Lexus RX – гибридные технологии будущего',
      date: '8 ноября',
      tag: 'Лизинг',
      description: 'Экологичный кроссовер с премиальным комфортом',
      image: 'lexus-rx'
    },
    {
      id: 13,
      title: 'Skoda Octavia – практичность и качество',
      date: '30 октября',
      tag: 'Лизинг',
      description: 'Почему Skoda Octavia – лучший выбор для бизнеса',
      image: 'skoda-octavia'
    },
    {
      id: 14,
      title: 'Chevrolet Cruze – американский стиль',
      date: '26 октября',
      tag: 'Лизинг',
      description: 'Обзор обновленного Chevrolet Cruze с улучшенной экономичностью',
      image: 'chevrolet-cruze'
    },
    {
      id: 15,
      title: 'Renault Duster – доступный кроссовер',
      date: '20 октября',
      tag: 'Лизинг',
      description: 'Как Renault Duster завоевал российские дороги',
      image: 'renault-duster'
    },
    {
      id: 16,
      title: 'Haval F7 – китайское качество нового уровня',
      date: '12 октября',
      tag: 'Лизинг',
      description: 'Обзор современного китайского кроссовера с премиальными опциями',
      image: 'haval-f7'
    }
  ];

  const visibleItems = blogItems.filter((b) => (activeTag === 'Все' ? true : b.tag === activeTag));

  return (
    <section className="about-company-section">
      {/* О компании */}
      <div className="about-header">
        <h3 className="about-title">О компании</h3>
        <p className="about-lead">
          Мы располагаем огромной торговой площадкой более 5000 квадратных метров, у нас в наличии не менее 200
          автомобилей как отечественного, так и иностранного производства. В штате автосалона «Альтера» работают
          настоящие профессионалы, которые знают особенности каждого конкретного автомобиля.
        </p>
        <iframe className='about-video'
        width="800"
        height="450"
        src="https://www.youtube.com/embed/dQw4w9WgXcQ" // тут ссылка на YouTube
        title="Презентация"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
      </div>

      {/* Блог */}
      <div className="blog-header">
        <h3 className="about-title">Блог</h3>
      </div>

      <div className="blog-carousel-wrapper">
        {visibleItems.length > 3 && (
          <div className="blog-nav">
            <button className="nav-btn" onClick={() => scrollBlogBy(-360)}>&lt;</button>
            <button className="nav-btn" onClick={() => scrollBlogBy(360)}>&gt;</button>
          </div>
        )}
        <div className="blog-carousel" ref={blogScrollerRef}>
          {visibleItems.slice(0, 8).map((item) => (
            <article key={item.id} className="blog-card">
              <div className="blog-thumb" />
              <div className="blog-meta">{item.date}</div>
              <div className="blog-title">{item.title}</div>
              <div className="blog-sub">{item.description}</div>
            </article>
          ))}
        </div>
      </div>

      <div className="blog-tags">
        {['Автоновости', 'Трейд‑ин', 'Лизинг', 'Все'].map((tag) => (
          <button
            key={tag}
            className={`tag-btn ${activeTag === tag ? 'active' : ''}`}
            onClick={() => setActiveTag(tag)}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Об автосалоне */}
      <div className="salon-about">
        <h3 className="about-title">Об автосалоне ABC</h3>
        <p className="salon-text">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse pulvinar auctor risus a vulputate.
          Sed eu maximus velit. Mauris et velit bibendum, lacinia nibh non, gravida nisi. Maecenas et sollicitudin dolor,
          eget interdum velit. Vivamus iaculis libero sollicitudin, maximus magna non, venenatis ligula. Nam egestas est
          odio eleifend, viverra nibh volutpat, accumsan risus. Integer vestibulum eros velit, at volutpat sapien varius
          vel. Vivamus interdum orci erat, sed porta lectus sagittis non. Pellentesque volutpat dictum aliquet. Integer
          nec lectus metus. Vivamus ante lorem, rhoncus non porttitor nec, efficitur venenatis lacus. Proin a posuere
          risus. Proin tincidunt, dui id luctus faucibus, nibh lacus iaculis lacus, id malesuada leo dolor eget nibh.
        </p>
      </div>
    </section>
  );
}

