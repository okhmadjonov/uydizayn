import { useState } from "react";
import { 
  FaPhoneAlt, FaWhatsapp, FaTelegramPlane, FaPlay, FaCheckCircle, 
  FaChevronRight, FaRulerCombined, FaBed, FaLayerGroup 
} from "react-icons/fa";
import styles from "./Home.module.scss";

// Import images
import heroImg from "@/assets/images/hero_house.png";
import card1Img from "@/assets/images/house_card_1.png";
import card2Img from "@/assets/images/house_card_2.png";
import consultantImg from "@/assets/images/consultant.png";

// Mock data for houses
const popularHouses = [
  {
    id: 1,
    title: "Проект одноэтажного каркасного дома 8х10м",
    size: "80 м²",
    beds: "3 спальни",
    floors: "1 этаж",
    price: "359 000 ₽",
    oldPrice: "420 000 ₽",
    image: card1Img
  },
  {
    id: 2,
    title: "Проект двухэтажного дома с террасой 9х9м",
    size: "142 м²",
    beds: "4 спальни",
    floors: "2 этажа",
    price: "512 000 ₽",
    oldPrice: "600 000 ₽",
    image: card2Img
  },
  {
    id: 3,
    title: "Проект уютного дома с панорамными окнами",
    size: "95 м²",
    beds: "2 спальни",
    floors: "1 этаж",
    price: "410 000 ₽",
    oldPrice: "480 000 ₽",
    image: heroImg
  },
  {
    id: 4,
    title: "Скандинавский каркасный дом 6х8м",
    size: "72 м²",
    beds: "2 спальни",
    floors: "1.5 этажа",
    price: "299 000 ₽",
    oldPrice: "350 000 ₽",
    image: card1Img
  },
  {
    id: 5,
    title: "Проект каркасного коттеджа с гаражом",
    size: "185 м²",
    beds: "5 спален",
    floors: "2 этажа",
    price: "720 000 ₽",
    oldPrice: "850 000 ₽",
    image: card2Img
  }
];

const newHouses = [
  {
    id: 6,
    title: "Новый проект хай-тек дома 10х12м",
    size: "120 м²",
    beds: "3 спальни",
    floors: "1 этаж",
    price: "489 000 ₽",
    oldPrice: "560 000 ₽",
    image: heroImg
  },
  {
    id: 7,
    title: "Проект Барнхауса с антресолью 7х9м",
    size: "88 м²",
    beds: "2 спальни",
    floors: "1.5 этажа",
    price: "385 000 ₽",
    oldPrice: "450 000 ₽",
    image: card1Img
  },
  {
    id: 8,
    title: "Мини-дом для дачи с верандой 5х6м",
    size: "30 м²",
    beds: "1 спальня",
    floors: "1 этаж",
    price: "180 000 ₽",
    oldPrice: "210 000 ₽",
    image: card2Img
  },
  {
    id: 9,
    title: "Проект просторного дуплекса 12х14м",
    size: "240 м²",
    beds: "6 спален",
    floors: "2 этажа",
    price: "980 000 ₽",
    oldPrice: "1 150 000 ₽",
    image: heroImg
  },
  {
    id: 10,
    title: "Энергоэффективный каркасный дом 9х11м",
    size: "148 м²",
    beds: "4 спальни",
    floors: "2 этажа",
    price: "560 000 ₽",
    oldPrice: "640 000 ₽",
    image: card1Img
  }
];

const Home = () => {
  const [activeTab, setActiveTab] = useState<"popular" | "new">("popular");
  const [formData, setFormData] = useState({ name: "", phone: "", email: "" });
  const [socialPref, setSocialPref] = useState<"telegram" | "whatsapp" | "phone">("telegram");
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("Пожалуйста, заполните Имя и Телефон");
      return;
    }
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", phone: "", email: "" });
    }, 4000);
  };

  return (
    <div className={styles.homeContainer}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <a href="#" className={styles.logoSection}>
            <div className={styles.logoIcon}>СЖ</div>
            <div className={styles.logoText}>
              <span className={styles.brandName}>СТРОЙ И ЖИВИ</span>
              <span className={styles.brandTagline}>Проекты каркасных домов</span>
            </div>
          </a>

          <nav className={styles.nav}>
            <a href="#projects" className={styles.active}>Проекты</a>
            <a href="#features">Выгода</a>
            <a href="#about">О компании</a>
            <a href="#consultation">Консультация</a>
            <a href="#contacts">Контакты</a>
          </nav>

          <div className={styles.contactBlock}>
            <div className={styles.phoneInfo}>
              <a href="tel:+78005553535" className={styles.phoneNum}>8 (800) 555-35-35</a>
              <span className={styles.workHours}>Звонок по РФ бесплатный</span>
            </div>
            
            <div className={styles.socials}>
              <a href="https://t.me" target="_blank" rel="noreferrer" title="Telegram">
                <FaTelegramPlane />
              </a>
              <a href="https://wa.me" target="_blank" rel="noreferrer" title="WhatsApp">
                <FaWhatsapp />
              </a>
            </div>

            <button className={styles.ctaBtn}>Заказать звонок</button>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className={styles.hero} style={{ backgroundImage: `url(${heroImg})` }}>
        <div className={styles.heroContainer}>
          <div className={styles.heroBadge}>Хит продаж</div>
          <h1 className={styles.heroTitle}>Проект каркасного одноэтажного дома "ФОКСТРОТ" 10х12м</h1>
          <div className={styles.heroPrice}>359 000 ₽ / проект</div>
          
          <div className={styles.heroSpecs}>
            <div className={styles.specItem}>
              <span className={styles.specValue}>120 м²</span>
              <span className={styles.specLabel}>Общая площадь</span>
            </div>
            <div className={styles.specItem}>
              <span className={styles.specValue}>10 х 12 м</span>
              <span className={styles.specLabel}>Габариты</span>
            </div>
            <div className={styles.specItem}>
              <span className={styles.specValue}>3 комнаты</span>
              <span className={styles.specLabel}>Количество комнат</span>
            </div>
            <div className={styles.specItem}>
              <span className={styles.specValue}>1 этаж</span>
              <span className={styles.specLabel}>Этажность</span>
            </div>
          </div>
        </div>
      </section>

      {/* Category Quick Cards */}
      <section className={styles.categories}>
        <div className={styles.categoryGrid}>
          <div className={styles.catCard}>
            <span className={styles.catName}>Одноэтажные дома</span>
            <span className={styles.catArrow}><FaChevronRight /></span>
          </div>
          <div className={styles.catCard}>
            <span className={styles.catName}>Двухэтажные дома</span>
            <span className={styles.catArrow}><FaChevronRight /></span>
          </div>
          <div className={styles.catCard}>
            <span className={styles.catName}>Дома с террасой</span>
            <span className={styles.catArrow}><FaChevronRight /></span>
          </div>
          <div className={styles.catCard}>
            <span className={styles.catName}>Дома с гаражом</span>
            <span className={styles.catArrow}><FaChevronRight /></span>
          </div>
          <div className={styles.catCard}>
            <span className={styles.catName}>Бани и беседки</span>
            <span className={styles.catArrow}><FaChevronRight /></span>
          </div>
        </div>
      </section>

      {/* Value proposition features */}
      <section className={styles.section} id="features">
        <div className={styles.container}>
          <h2 className={styles.secTitle}>Готовый проект дома это выгодно и удобно</h2>
          
          <div className={styles.featuresGrid}>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}><FaCheckCircle /></div>
              <h3 className={styles.featureHeading}>Экономия до 30%</h3>
              <p className={styles.featureDesc}>Точный расчет материалов предотвращает переплату и лишние остатки на стройплощадке.</p>
            </div>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}><FaCheckCircle /></div>
              <h3 className={styles.featureHeading}>Быстрый старт</h3>
              <p className={styles.featureDesc}>Вся техническая документация готова к передаче строительной бригаде прямо сейчас.</p>
            </div>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}><FaCheckCircle /></div>
              <h3 className={styles.featureHeading}>Проверенные решения</h3>
              <p className={styles.featureDesc}>Каждый узел спроектирован с учетом снеговых и ветровых нагрузок вашего региона.</p>
            </div>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}><FaCheckCircle /></div>
              <h3 className={styles.featureHeading}>Легкий контроль</h3>
              <p className={styles.featureDesc}>Вы сможете легко контролировать каждый этап работы строителей по рабочей документации.</p>
            </div>
          </div>
        </div>
      </section>

      {/* House Projects Tabs */}
      <section className={`${styles.section} ${styles.grayBg}`} id="projects">
        <div className={styles.container}>
          <h2 className={styles.secTitle}>
            {activeTab === "popular" ? "Самые популярные проекты домов" : "Новые проекты домов"}
          </h2>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginBottom: '30px' }}>
            <button 
              className={styles.ctaBtn} 
              style={{ background: activeTab === "popular" ? "#15803d" : "#94a3b8" }}
              onClick={() => setActiveTab("popular")}
            >
              Популярные
            </button>
            <button 
              className={styles.ctaBtn} 
              style={{ background: activeTab === "new" ? "#15803d" : "#94a3b8" }}
              onClick={() => setActiveTab("new")}
            >
              Новые поступления
            </button>
          </div>

          <div className={styles.productList}>
            <div className={styles.productGrid}>
              {(activeTab === "popular" ? popularHouses : newHouses).map((house) => (
                <div className={styles.productCard} key={house.id}>
                  <div className={styles.cardImgWrapper}>
                    <img src={house.image} alt={house.title} />
                    <span className={styles.cardBadge}>Акция</span>
                  </div>
                  <div className={styles.cardBody}>
                    <h3 className={styles.cardTitle}>{house.title}</h3>
                    
                    <div className={styles.cardInfo}>
                      <span><FaRulerCombined /> {house.size}</span>
                      <span><FaBed /> {house.beds}</span>
                      <span><FaLayerGroup /> {house.floors}</span>
                    </div>

                    <div className={styles.priceBlock}>
                      <span className={styles.currentPrice}>{house.price}</span>
                      <span className={styles.oldPrice}>{house.oldPrice}</span>
                    </div>

                    <button className={styles.cardBtn} onClick={() => alert(`Запрос на ${house.title} отправлен!`)}>
                      Заказать проект
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.centerBtn}>
            <button className={styles.bigBtn} onClick={() => alert("Все проекты загружаются...")}>
              ПОКАЗАТЬ ВСЕ ПРОЕКТЫ
            </button>
          </div>
        </div>
      </section>

      {/* Why Buy from Professionals */}
      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.secTitle}>Почему нужно покупать проект дома у профессионалов</h2>
          
          <div className={styles.benefitsGrid}>
            <div className={styles.benefitCard}>
              <div className={styles.numBadge}>1</div>
              <div className={styles.benefitContent}>
                <h3 className={styles.benefitHeading}>Надежность конструктива</h3>
                <p className={styles.benefitText}>Все несущие стены и фермы перекрытия рассчитаны на прогиб и разрушение профессиональными инженерами.</p>
              </div>
            </div>
            
            <div className={styles.benefitCard}>
              <div className={styles.numBadge}>2</div>
              <div className={styles.benefitContent}>
                <h3 className={styles.benefitHeading}>Учет всех коммуникаций</h3>
                <p className={styles.benefitText}>В проекте заложены все выводы труб водопровода, канализации и отверстия под вентиляционные шахты.</p>
              </div>
            </div>

            <div className={styles.benefitCard}>
              <div className={styles.numBadge}>3</div>
              <div className={styles.benefitContent}>
                <h3 className={styles.benefitHeading}>Спецификация материалов</h3>
                <p className={styles.benefitText}>Вы получаете точные объемы досок, утеплителя, пленок и крепежа с артикулами и спецификациями.</p>
              </div>
            </div>

            <div className={styles.benefitCard}>
              <div className={styles.numBadge}>4</div>
              <div className={styles.benefitContent}>
                <h3 className={styles.benefitHeading}>Юридическая чистота</h3>
                <p className={styles.benefitText}>Наши проекты подходят для согласования строительства и получения ипотеки в банке.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Company */}
      <section className={`${styles.section} ${styles.grayBg}`} id="about">
        <div className={styles.container}>
          <h2 className={styles.secTitle}>О компании Строй и Живи</h2>
          
          <div className={styles.aboutLayout}>
            <div className={styles.aboutText}>
              <p className={styles.pText}>
                «Строй и Живи» — это ведущее проектно-строительное бюро, специализирующееся на проектировании и строительстве качественных, теплых и долговечных каркасных домов для круглогодичного проживания.
              </p>
              <p className={styles.pText}>
                За 10 лет работы мы создали более 1500 уникальных проектов и помогли сотням семей обрести дом своей мечты. Наша цель — сделать загородное жилье доступным, надежным и экологичным.
              </p>
              <div className={styles.aboutIconList}>
                <div className={styles.aboutIconItem}><FaCheckCircle /> 10+ лет на рынке</div>
                <div className={styles.aboutIconItem}><FaCheckCircle /> 1500+ проектов</div>
                <div className={styles.aboutIconItem}><FaCheckCircle /> Контроль по ГОСТ</div>
                <div className={styles.aboutIconItem}><FaCheckCircle /> Собственное производство</div>
              </div>
            </div>

            <div className={styles.aboutVisual} style={{ backgroundImage: `url(${heroImg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
              <div className={styles.videoOverlay}>
                <button className={styles.playBtn} onClick={() => alert("Воспроизведение презентационного ролика...")}>
                  <FaPlay style={{ marginLeft: "4px" }} />
                </button>
                <span className={styles.playText}>Смотреть презентацию</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form / Lead Capture */}
      <section className={styles.leadBlock} style={{ backgroundImage: `url(${heroImg})` }} id="consultation">
        <div className={styles.leadContainer}>
          <div className={styles.consultantBox}>
            <img src={consultantImg} alt="Алексей" className={styles.consultantImg} />
            <h3 className={styles.consultantName}>Алексей Соколов</h3>
            <span className={styles.consultantRole}>Главный технический консультант</span>
          </div>

          <div className={styles.formBox}>
            <h3 className={styles.formTitle}>Запросить подробности по проектам и услугам</h3>
            
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '30px 10px', color: '#4ade80', fontWeight: 'bold' }}>
                <FaCheckCircle size={40} style={{ marginBottom: '10px' }} />
                <p>Спасибо! Заявка успешно отправлена. Алексей свяжется с вами в течение 15 минут.</p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit}>
                <div className={styles.formGrid}>
                  <input 
                    type="text" 
                    name="name" 
                    placeholder="Ваше имя *" 
                    value={formData.name} 
                    onChange={handleInputChange} 
                    required 
                  />
                  <input 
                    type="tel" 
                    name="phone" 
                    placeholder="Номер телефона *" 
                    value={formData.phone} 
                    onChange={handleInputChange} 
                    required 
                  />
                </div>
                
                <div className={styles.formGrid} style={{ gridTemplateColumns: '1fr', marginBottom: '15px' }}>
                  <input 
                    type="email" 
                    name="email" 
                    placeholder="Электронная почта (необязательно)" 
                    value={formData.email} 
                    onChange={handleInputChange} 
                  />
                </div>

                <div style={{ marginBottom: '15px' }}>
                  <p style={{ fontSize: '12px', marginBottom: '8px', color: '#cbd5e1' }}>Где удобнее получить ответ?</p>
                  <div className={styles.socialChoice}>
                    <button 
                      type="button" 
                      className={`${styles.socBtn} ${socialPref === "telegram" ? styles.activeTelegram : ""}`}
                      onClick={() => setSocialPref("telegram")}
                    >
                      <FaTelegramPlane /> Telegram
                    </button>
                    <button 
                      type="button" 
                      className={`${styles.socBtn} ${socialPref === "whatsapp" ? styles.activeViber : ""}`}
                      onClick={() => setSocialPref("whatsapp")}
                    >
                      <FaWhatsapp /> WhatsApp
                    </button>
                    <button 
                      type="button" 
                      className={`${styles.socBtn} ${socialPref === "phone" ? styles.activeTelegram : ""}`}
                      onClick={() => setSocialPref("phone")}
                    >
                      <FaPhoneAlt /> Звонок
                    </button>
                  </div>
                </div>

                <button type="submit" className={styles.formSubmitBtn}>
                  ОТПРАВИТЬ ЗАЯВКУ
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Showcase Grid of built projects */}
      <section className={styles.gallerySection}>
        <div className={styles.container}>
          <h2 className={styles.secTitle}>Дома, построенные по проектам Строй и Живи</h2>
          
          <div className={styles.galleryGrid}>
            <div className={styles.galleryItem}><img src={card1Img} alt="Построенный дом" /></div>
            <div className={styles.galleryItem}><img src={card2Img} alt="Построенный дом" /></div>
            <div className={styles.galleryItem}><img src={heroImg} alt="Построенный дом" /></div>
            <div className={styles.galleryItem}><img src={card1Img} alt="Построенный дом" /></div>
            <div className={styles.galleryItem}><img src={card2Img} alt="Построенный дом" /></div>
            <div className={styles.galleryItem}><img src={heroImg} alt="Построенный дом" /></div>
            <div className={styles.galleryItem}><img src={card1Img} alt="Построенный дом" /></div>
            <div className={styles.galleryItem}><img src={card2Img} alt="Построенный дом" /></div>
            <div className={styles.galleryItem}><img src={heroImg} alt="Построенный дом" /></div>
            <div className={styles.galleryItem}><img src={card1Img} alt="Построенный дом" /></div>
          </div>
        </div>
      </section>

      {/* Articles Info */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.articlesLayout}>
            <h2 className={styles.secTitle} style={{ marginBottom: '20px' }}>Проекты каркасных домов</h2>
            <p className={styles.pItem}>
              Строительство каркасного дома под ключ требует качественного проекта. Готовый проект — это гарантия надежности вашего будущего жилья, исключающая риск ошибок строительной бригады.
            </p>
            
            <h3 className={styles.listHeader}>Что входит в готовый проект каркасного дома?</h3>
            <ul>
              <li>Архитектурный раздел (АР) — чертежи фасадов, планы этажей, разрезы, ведомость окон и дверей.</li>
              <li>Конструктивный раздел (КР) — схемы сборки каркаса стен, стропильной системы, спецификации материалов.</li>
              <li>Инженерный раздел (ИР) — разводка отопления, водоснабжения, электроснабжения.</li>
            </ul>

            <p className={styles.pItem}>
              Выбирая наши проекты, вы доверяете профессионалам с многолетним стажем работы в деревянном домостроении.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <div className={styles.ctaBanner}>
        <div className={styles.ctaLayout}>
          <span className={styles.ctaTitle}>Хотите научиться проектировать дома самостоятельно?</span>
          <button className={styles.ctaBtnOutline} onClick={() => alert("Вы переходите на форму регистрации курса обучения...")}>
            Участвовать в обучении
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className={styles.footer} id="contacts">
        <div className={styles.footerGrid}>
          <div className={styles.footerCol}>
            <h4 className={styles.colTitle}>Разделы</h4>
            <ul>
              <li><a href="#projects">Каталог проектов</a></li>
              <li><a href="#features">Почему готовый проект</a></li>
              <li><a href="#about">О нашей компании</a></li>
              <li><a href="#consultation">Бесплатная консультация</a></li>
            </ul>
          </div>

          <div className={styles.footerCol}>
            <h4 className={styles.colTitle}>Проекты</h4>
            <ul>
              <li><a href="#">Одноэтажные дома</a></li>
              <li><a href="#">Двухэтажные дома</a></li>
              <li><a href="#">Дома с мансардой</a></li>
              <li><a href="#">Бани и беседки</a></li>
            </ul>
          </div>

          <div className={styles.footerCol}>
            <h4 className={styles.colTitle}>Контакты</h4>
            <ul>
              <li><span style={{ fontSize: '13px', color: '#94a3b8' }}>г. Москва, ул. Строителей, д. 25</span></li>
              <li><a href="mailto:info@stroyjivi.ru">info@stroyjivi.ru</a></li>
              <li><a href="tel:+78005553535">8 (800) 555-35-35</a></li>
            </ul>
          </div>

          <div className={styles.footerCol}>
            <h4 className={styles.colTitle}>Мы в соцсетях</h4>
            <div className={styles.socIcons}>
              <a href="https://telegram.org" target="_blank" rel="noreferrer"><FaTelegramPlane /></a>
              <a href="https://whatsapp.com" target="_blank" rel="noreferrer"><FaWhatsapp /></a>
            </div>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <span>© 2026 Строй и Живи. Все права защищены.</span>
          <span>Разработано в соответствии с современными стандартами</span>
        </div>
      </footer>
    </div>
  );
};

export default Home;
