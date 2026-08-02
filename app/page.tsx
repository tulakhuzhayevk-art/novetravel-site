"use client";

import { useEffect, useState } from "react";

type Lang = "ru" | "en";
type CityKey = "guangzhou" | "shanghai" | "shenzhen" | "beijing" | "hongkong" | "yiwu";

const CONTACTS = {
  phoneDisplay: "+86 186 1319 9757",
  whatsapp: "https://wa.me/8618613199757",
  telegram: "https://t.me/Alijan_Guangzhou",
  telegramDisplay: "@Alijan_Guangzhou",
  wechat: "+86 186 1319 9757",
  email: "info@novatravelchina.com",
};

const heroImages = ["/hero/1.jpg", "/hero/2.jpg", "/hero/3.jpg", "/hero/4.jpg"];

const clientImages = [
  "/clients/clients1.jpg",
  "/clients/clients2.jpg",
  "/clients/clients5.jpg",
  "/clients/clients6.jpg",
];

const toshibaImages = [
  "/clients/clients7.jpg",
  "/clients/clients8.jpg",
  "/clients/clients9.jpg",
  "/clients/clients10.jpg",
  "/clients/clients11.jpg",
  "/clients/clients12.jpg",
];

const cityImageMap: Record<CityKey, string> = {
  guangzhou: "/cities/guangzhou.jpg",
  shanghai: "/cities/shanghai.jpg",
  shenzhen: "/cities/shenzhen.jpg",
  beijing: "/cities/beijing.jpg",
  hongkong: "/cities/hongkong.jpg",
  yiwu: "/cities/yiwu.jpg",
};

const content = {
  ru: {
    brandSub: "Ваш DMC-партнёр в Китае",
    nav: {
      services: "Услуги",
      why: "Почему мы",
      presence: "Города и кейсы",
      contact: "Контакты",
      cta: "Связаться",
    },
    hero: {
      badge: "ПРЕМИУМ СЕРВИС ПО КИТАЮ",
      title1: "Nova Travel —",
      title2: "ваш DMC-партнёр в Китае",
      description:
        "Групповые туры, бизнес-поездки, MICE, выставки и VIP-маршруты с локальной командой, быстрым ответом и премиальной организацией.",
      primary: "Связаться",
      secondary: "Услуги",
      whoTitle: "Кто мы",
      whoText: "Локальный DMC-партнёр в Китае",
      whatTitle: "Что мы делаем",
      whatText: "Групповые туры, бизнес-поездки, MICE, выставки и VIP-маршруты",
      forWhomTitle: "Для кого",
      forWhomText: "Для групп, бизнеса и частных VIP-клиентов",
      stats: [
        { title: "Локально", text: "Команда в Китае" },
        { title: "Быстро", text: "Быстрый ответ" },
        { title: "Поддержка", text: "Русскоязычная поддержка" },
      ],
      floating: "Китай без хаоса.",
    },
    clients: {
      badge: "REAL CLIENTS",
      title: "Реальные клиенты. Реальный опыт.",
      description:
        "Показываем не стоковые картинки, а реальные моменты сопровождения, встреч и поездок. Это усиливает доверие сильнее любых обещаний.",
      mainTitle: "Настоящие поездки и реальные клиенты",
      mainText:
        "Живые кадры, которые показывают, что Nova Travel — это не концепт, а реальная работа в Китае.",
      card1: "Доверие через реальные кадры",
      card2: "Премиальный сервис в реальной жизни",
      lightboxHint: "Нажмите на фото, чтобы открыть",
    },
    trust: {
      badge: "TRUST & EXPERIENCE",
      title: "Более 2 лет на рынке и 100+ довольных клиентов",
      description:
        "Доверие строится через реальные поездки, сопровождение на месте, сильный сервис и практический опыт работы в Китае.",
      metrics: [
        { value: "2+", label: "года на рынке" },
        { value: "100+", label: "довольных клиентов" },
        { value: "6", label: "ключевых городов в Китае" },
        { value: "24/7", label: "быстрая коммуникация" },
      ],
      casesTitle: "Что получают клиенты",
      cases: [
        "Групповые туры по Китаю",
        "Бизнес-поездки и MICE",
        "Выставки и trade shows",
        "VIP и tailor-made маршруты",
      ],
      reviewsTitle: "Что говорят клиенты",
      reviews: [
        {
          quote:
            "Организация была чёткой, спокойной и профессиональной. Всё прошло без хаоса и задержек.",
          author: "Client feedback",
        },
        {
          quote:
            "Очень сильная локальная поддержка в Китае. Быстро решают вопросы и действительно держат всё под контролем.",
          author: "Business traveler",
        },
        {
          quote:
            "Чувствуется опыт, надёжность и внимание к деталям. Это не просто тур, а сервис высокого уровня.",
          author: "VIP client",
        },
      ],
    },
    services: {
      badge: "УСЛУГИ",
      title: "Что мы делаем",
      description:
        "Мы организуем поездки и сервис в Китае для групп, бизнеса и частных клиентов, сохраняя высокий уровень координации и качества.",
      items: [
        {
          title: "Групповые туры",
          description:
            "Продуманные групповые поездки по Китаю с маршрутом, логистикой и сопровождением.",
        },
        {
          title: "Бизнес-поездки / MICE",
          description:
            "Корпоративные поездки, делегации, incentive-программы, бизнес-задачи и события под ключ.",
        },
        {
          title: "Выставки и Trade Shows",
          description:
            "Сопровождение на выставках, expo-мероприятиях, встречах и деловом нетворкинге.",
        },
        {
          title: "VIP и индивидуальные маршруты",
          description:
            "Премиальные поездки, concierge-сервис, отели, трансферы и персональный маршрут под запрос.",
        },
      ],
    },
    why: {
      badge: "WHY NOVA TRAVEL",
      title: "Почему клиенты выбирают Nova Travel",
      description:
        "Мы не просто организуем поездку. Мы выступаем локальным партнёром в Китае, который держит процесс под контролем и быстро решает задачи на месте.",
      items: [
        "Русскоязычная поддержка",
        "Быстрый ответ",
        "Локальная экспертиза",
        "Полный сервис под ключ",
        "Гибкие решения под запрос",
        "Надёжное сопровождение на месте",
      ],
    },
    presence: {
      badge: "PRESENCE IN CHINA",
      title: "Города, опыт и форматы, с которыми мы работаем",
      description:
        "Работаем в ключевых точках Китая и сопровождаем группы, бизнес-клиентов, VIP-запросы и выставочные поездки.",
      citiesTitle: "Города",
      yearsTitle: "Опыт",
      yearsText:
        "Более 2 лет на рынке и практический опыт работы с реальными клиентами и бизнес-запросами в Китае.",
      casesTitle: "Форматы работы",
      cases: [
        "Бизнес-делегации",
        "Групповые заезды",
        "VIP-клиенты",
        "Выставки и мероприятия",
        "Индивидуальные маршруты",
        "Локальная координация на месте",
      ],
      cityInfo: {
        guangzhou: {
          name: "Guangzhou",
          tagline: "Торговый и выставочный центр юга Китая",
          text:
            "Один из самых сильных городов для business travel, sourcing и посещения выставок. Удобен для поездок на фабрики, переговоров и деловых встреч.",
          bullets: ["Canton Fair", "Фабрики и sourcing", "Бизнес-встречи", "Быстрая логистика"],
        },
        shanghai: {
          name: "Shanghai",
          tagline: "Премиальный международный бизнес-хаб",
          text:
            "Подходит для корпоративных поездок, премиальных маршрутов, крупных мероприятий и работы с международными партнёрами.",
            bullets: ["Корпоративные поездки", "Премиальные отели", "Мероприятия и MICE", "Международный бизнес-уровень"],
        },
        shenzhen: {
          name: "Shenzhen",
          tagline: "Технологии, электроника и инновации",
          text:
            "Лучший выбор для клиентов, которым интересны electronics sourcing, tech-компании, производство и быстрый современный ритм.",
            bullets: ["Электроника", "Тех-фабрики", "Инновационные хабы", "Быстрые бизнес-поездки"],
        },
        beijing: {
          name: "Beijing",
          tagline: "Столица для статуса, политики и крупных встреч",
          text:
            "Подходит для официальных встреч, делегаций, статусных маршрутов и клиентов, которым важен уровень и представительность.",
            bullets: ["Официальные встречи", "Делегации", "Государственные и бизнес-контакты", "Статусные маршруты"],
        },
        hongkong: {
          name: "Hong Kong",
          tagline: "Финансы, международный сервис и премиум-уровень",
          text:
            "Сильная точка для VIP-клиентов, международных встреч, premium lifestyle и удобной логистики с global feel.",
            bullets: ["Финансовый центр", "VIP-клиенты", "Премиальный сервис", "Международный комфорт"],
        },
        yiwu: {
          name: "Yiwu",
          tagline: "Практичный город для закупщиков и опта",
          text:
            "Один из самых полезных городов для buyers, оптовых закупок, поиска товаров и работы с большими ассортиментами.",
            bullets: ["Оптовые рынки", "Закупщики", "Поиск товаров", "Практичные закупки"],
        },
      },
      miniStats: [
        { value: "2+", label: "года опыта" },
        { value: "100+", label: "клиентов" },
        { value: "CN", label: "фокус на Китае" },
      ],
    },
    contact: {
      badge: "CONTACT US",
      title: "Готовы обсудить ваш запрос по Китаю",
      description:
        "Напишите нам удобным способом, и мы подберём формат поездки или сервиса под вашу задачу.",
      primary: "Получить консультацию",
      secondary: "Написать в WhatsApp",
      finalTitle: "Готовы поехать в Китай?",
      finalText:
        "Свяжитесь с нами, и мы подберём правильный формат: group tours, business travel, exhibitions или VIP-маршрут.",
    },
    footer: {
      description:
        "Nova Travel — ваш DMC-партнёр в Китае. Групповые туры, бизнес-поездки, MICE, выставки и VIP-маршруты.",
      rights: "© 2026 Nova Travel. All rights reserved.",
      built: "Сделано для уверенной работы в Китае.",
    },
  },
  en: {
    brandSub: "Your DMC Partner in China",
    nav: {
      services: "Services",
      why: "Why Us",
      presence: "Cities & Cases",
      contact: "Contacts",
      cta: "Contact Us",
    },
    hero: {
      badge: "PREMIUM CHINA SERVICE",
      title1: "Nova Travel —",
      title2: "your DMC partner in China",
      description:
        "Group tours, business travel, MICE, exhibitions and VIP routes with a local team, fast response and premium execution.",
      primary: "Contact Us",
      secondary: "Services",
      whoTitle: "Who we are",
      whoText: "A local DMC partner in China",
      whatTitle: "What we do",
      whatText: "Group Tours, Business Travel, MICE, Exhibitions, VIP",
      forWhomTitle: "Who it is for",
      forWhomText: "For groups, business clients and private VIP clients",
      stats: [
        { title: "Local", text: "Team in China" },
        { title: "Fast", text: "Fast response" },
        { title: "Support", text: "Russian-speaking support" },
      ],
      floating: "China without chaos.",
    },
    clients: {
      badge: "REAL CLIENTS",
      title: "Real Clients. Real Experience.",
      description:
        "These are not stock visuals. They are real travel, support and client moments that build trust and show Nova Travel as a real company in China.",
      mainTitle: "Real trips and real clients",
      mainText:
        "Authentic moments that show Nova Travel as a real business, not just a beautiful website.",
      card1: "Trust through real moments",
      card2: "Premium service in real life",
      lightboxHint: "Click any photo to open",
    },
    trust: {
      badge: "TRUST & EXPERIENCE",
      title: "More than 2 years in the market and 100+ happy clients",
      description:
        "Trust is built through real execution: actual trips, on-site support, premium service and real experience in China.",
      metrics: [
        { value: "2+", label: "years in the market" },
        { value: "100+", label: "happy clients" },
        { value: "6", label: "key cities in China" },
        { value: "24/7", label: "fast communication" },
      ],
      casesTitle: "What clients get",
      cases: [
        "Group tours across China",
        "Business travel and MICE",
        "Exhibitions and trade shows",
        "VIP and tailor-made routes",
      ],
      reviewsTitle: "What clients say",
      reviews: [
        {
          quote:
            "The organization was structured, calm and professional. Everything felt under control.",
          author: "Client feedback",
        },
        {
          quote:
            "Very strong local support in China. Fast response and real problem solving on-site.",
          author: "Business traveler",
        },
        {
          quote:
            "You can feel the experience, reliability and attention to detail. This is premium service.",
          author: "VIP client",
        },
      ],
    },
    services: {
      badge: "SERVICES",
      title: "What We Do",
      description:
        "We organize travel and destination services in China for groups, businesses and private clients with strong coordination and premium execution.",
      items: [
        {
          title: "Group Tours",
          description:
            "Well-organized group travel programs across China with route planning, logistics and support.",
        },
        {
          title: "Business Travel / MICE",
          description:
            "Corporate trips, delegations, incentive programs, events and business arrangements handled turnkey.",
        },
        {
          title: "Exhibitions & Trade Shows",
          description:
            "Support for expos, trade fairs, business meetings and networking activities in China.",
        },
        {
          title: "VIP & Tailor-made",
          description:
            "Premium travel, concierge service, hotels, transfers and private routes built around the client’s request.",
        },
      ],
    },
    why: {
      badge: "WHY NOVA TRAVEL",
      title: "Why clients choose Nova Travel",
      description:
        "We do not just organize a trip. We act as your local partner in China who keeps the process under control and solves issues on the ground.",
      items: [
        "Russian-speaking support",
        "Fast response",
        "Local expertise",
        "Full-service handling",
        "Flexible custom solutions",
        "Reliable on-site coordination",
      ],
    },
    presence: {
      badge: "PRESENCE IN CHINA",
      title: "Cities, experience and formats we work with",
      description:
        "We operate in key locations across China and support groups, business clients, VIP requests and exhibition travel.",
      citiesTitle: "Cities",
      yearsTitle: "Experience",
      yearsText:
        "More than 2 years in the market with real client work and on-the-ground support in China.",
      casesTitle: "Working formats",
      cases: [
        "Business delegations",
        "Group arrivals",
        "VIP clients",
        "Exhibitions and events",
        "Tailor-made routes",
        "On-site local coordination",
      ],
      cityInfo: {
        guangzhou: {
          name: "Guangzhou",
          tagline: "Trade fairs and sourcing powerhouse",
          text:
            "One of the strongest cities for business travel, sourcing and exhibitions. Ideal for factory visits, negotiations and practical business trips.",
          bullets: ["Canton Fair", "Factory visits", "Business meetings", "Fast logistics"],
        },
        shanghai: {
          name: "Shanghai",
          tagline: "Premium international business hub",
          text:
            "A strong fit for corporate trips, premium routes, international meetings and high-level event formats.",
          bullets: ["Corporate trips", "Premium hotels", "Events & MICE", "Global business vibe"],
        },
        shenzhen: {
          name: "Shenzhen",
          tagline: "Technology, electronics and innovation",
          text:
            "Best for clients interested in electronics sourcing, tech factories, innovation hubs and a fast modern business environment.",
          bullets: ["Electronics", "Tech factories", "Innovation hubs", "Fast business trips"],
        },
        beijing: {
          name: "Beijing",
          tagline: "Capital city for status and official meetings",
          text:
            "Well suited for delegations, official meetings, status-driven routes and clients who value representation and structure.",
          bullets: ["Official meetings", "Delegations", "Government & business", "Status routes"],
        },
        hongkong: {
          name: "Hong Kong",
          tagline: "Finance, international comfort and premium level",
          text:
            "A strong location for VIP clients, international meetings, premium hospitality and smooth global-style logistics.",
          bullets: ["Finance hub", "VIP clients", "Luxury hospitality", "International comfort"],
        },
        yiwu: {
          name: "Yiwu",
          tagline: "Practical city for buyers and wholesale",
          text:
            "One of the most useful cities for buyers, wholesale sourcing, product search and working with very large assortments.",
          bullets: ["Wholesale markets", "Buyers", "Product search", "Practical sourcing"],
        },
      },
      miniStats: [
        { value: "2+", label: "years of experience" },
        { value: "100+", label: "clients" },
        { value: "CN", label: "China focus" },
      ],
    },
    contact: {
      badge: "CONTACT US",
      title: "Ready to discuss your China request",
      description:
        "Reach out through the most convenient channel, and we will suggest the right format for your trip or service request.",
      primary: "Request Consultation",
      secondary: "Chat on WhatsApp",
      finalTitle: "Ready to visit China?",
      finalText:
        "Contact us and we will suggest the right format for your request: group tours, business travel, exhibitions or a VIP route.",
    },
    footer: {
      description:
        "Nova Travel — your DMC partner in China. Group tours, business travel, MICE, exhibitions and VIP routes.",
      rights: "© 2026 Nova Travel. All rights reserved.",
      built: "Built for confident work in China.",
    },
  },
} as const;

function WhatsappIcon() {
  return (
    <svg viewBox="0 0 32 32" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M19.11 17.21c-.27-.13-1.58-.78-1.82-.87-.24-.09-.42-.13-.6.14-.18.27-.69.87-.84 1.05-.16.18-.31.2-.58.07-.27-.13-1.13-.42-2.16-1.35-.8-.71-1.35-1.58-1.51-1.85-.16-.27-.02-.42.11-.55.12-.12.27-.31.4-.47.13-.16.18-.27.27-.45.09-.18.04-.34-.02-.47-.07-.13-.6-1.45-.82-1.99-.22-.53-.45-.46-.6-.47h-.51c-.18 0-.47.07-.71.34-.24.27-.93.91-.93 2.22 0 1.31.95 2.58 1.09 2.76.13.18 1.87 2.85 4.53 4 .63.27 1.12.43 1.5.55.63.2 1.2.17 1.65.1.5-.07 1.58-.65 1.8-1.28.22-.63.22-1.16.16-1.28-.07-.12-.24-.2-.51-.33zM16.02 3.2C9.03 3.2 3.36 8.87 3.36 15.86c0 2.46.71 4.75 1.93 6.68L4 28.8l6.45-1.69a12.6 12.6 0 0 0 5.57 1.33c6.99 0 12.66-5.67 12.66-12.66S23.01 3.2 16.02 3.2zm0 22.98c-1.9 0-3.67-.51-5.19-1.4l-.37-.22-3.83 1 1.02-3.74-.24-.38a10.43 10.43 0 0 1-1.61-5.58c0-5.78 4.7-10.48 10.48-10.48s10.48 4.7 10.48 10.48-4.7 10.48-10.48 10.48z" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M21.4 4.6 18.2 19c-.24 1.02-.87 1.27-1.76.79l-4.87-3.59-2.35 2.26c-.26.26-.48.48-.98.48l.35-4.96 9.03-8.16c.39-.35-.09-.54-.6-.19l-11.17 7.03-4.81-1.5c-1.05-.33-1.07-1.05.22-1.55L19.9 2.8c.89-.33 1.67.2 1.49 1.8Z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M3 5h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 2v.2l9 6.3 9-6.3V7H3Zm18 10V9.7l-8.43 5.9a1 1 0 0 1-1.14 0L3 9.7V17h18Z" />
    </svg>
  );
}

function WechatIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M8.5 4C4.36 4 1 6.69 1 10c0 1.89 1.1 3.58 2.82 4.68L3 18l3.4-1.7c.36.05.72.08 1.1.08 4.14 0 7.5-2.69 7.5-6S12.64 4 8.5 4Zm-2 4.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2Zm4 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2Zm5.5 2c-3.31 0-6 2.18-6 4.88 0 1.44.77 2.76 2.06 3.68L12 22l2.61-1.3c.29.04.59.06.89.06 3.31 0 6-2.18 6-4.88S19.31 10.5 16 10.5Zm-1.75 4a.85.85 0 1 1 0 1.7.85.85 0 0 1 0-1.7Zm3.5 0a.85.85 0 1 1 0 1.7.85.85 0 0 1 0-1.7Z" />
    </svg>
  );
}

export default function Home() {
  const [lang, setLang] = useState<Lang>("ru");
  const [currentImage, setCurrentImage] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activeCity, setActiveCity] = useState<CityKey>("guangzhou");

  const t = content[lang];
  const cityData = t.presence.cityInfo[activeCity];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % clientImages.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? 0 : (prev - 1 + clientImages.length) % clientImages.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex]);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const nextImage = () =>
    setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % clientImages.length));
  const prevImage = () =>
    setLightboxIndex((prev) =>
      prev === null ? 0 : (prev - 1 + clientImages.length) % clientImages.length
    );

  return (
    <main className="min-h-screen bg-[#f5f1e8] text-[#111111]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-[rgba(245,241,232,0.82)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
          <div className="flex items-center gap-4">
            <img
              src="/novalogo.png"
              alt="Nova Travel"
              className="h-14 w-auto object-contain transition-transform duration-300 hover:scale-105 md:h-16"
            />
            <div className="hidden sm:block">
              <div className="text-[15px] font-semibold uppercase tracking-[0.28em] text-[#111111]">
                Nova Travel
              </div>
              <div className="text-xs text-[#111111]/55">{t.brandSub}</div>
            </div>
          </div>

          <nav className="hidden gap-8 text-sm text-black/70 lg:flex">
            <a href="#services" className="nav-link">{t.nav.services}</a>
            <a href="#why" className="nav-link">{t.nav.why}</a>
            <a href="#presence" className="nav-link">{t.nav.presence}</a>
            <a href="#contact" className="nav-link">{t.nav.contact}</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenu(true)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white text-lg lg:hidden"
              aria-label="Open menu"
            >
              ☰
            </button>

            <div className="rounded-full bg-white p-1 shadow-sm">
              <button
                onClick={() => setLang("ru")}
                className={`rounded-full px-3 py-1.5 text-sm ${lang === "ru" ? "bg-black text-white" : "text-black/50"}`}
              >
                RU
              </button>
              <button
                onClick={() => setLang("en")}
                className={`rounded-full px-3 py-1.5 text-sm ${lang === "en" ? "bg-black text-white" : "text-black/50"}`}
              >
                EN
              </button>
            </div>

            <a
              href={CONTACTS.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-full border border-[#c8aa63] px-4 py-2 text-sm transition hover:bg-[#c8aa63] hover:text-white md:inline-flex md:px-5"
            >
              {t.nav.cta}
            </a>
          </div>
        </div>
      </header>

      {mobileMenu && (
        <div className="fixed inset-0 z-[95] bg-black/50 backdrop-blur-sm lg:hidden">
          <div className="mobile-menu-panel absolute right-0 top-0 h-full w-[84%] max-w-[360px] bg-[#f5f1e8] p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="text-lg font-semibold">Nova Travel</div>
              <button
                onClick={() => setMobileMenu(false)}
                className="h-10 w-10 rounded-full border border-black/10 bg-white"
                aria-label="Close menu"
              >
                ✕
              </button>
            </div>

            <div className="mt-10 flex flex-col gap-5 text-lg">
              <a href="#services" onClick={() => setMobileMenu(false)}>{t.nav.services}</a>
              <a href="#why" onClick={() => setMobileMenu(false)}>{t.nav.why}</a>
              <a href="#presence" onClick={() => setMobileMenu(false)}>{t.nav.presence}</a>
              <a href="#contact" onClick={() => setMobileMenu(false)}>{t.nav.contact}</a>
            </div>

            <div className="mt-10 grid gap-3">
              <a href={CONTACTS.whatsapp} target="_blank" rel="noreferrer" className="flex items-center justify-center rounded-full bg-black px-5 py-4 text-white">
                WhatsApp
              </a>
              <a href={CONTACTS.telegram} target="_blank" rel="noreferrer" className="flex items-center justify-center rounded-full border border-black/10 bg-white px-5 py-4 text-black">
                Telegram
              </a>
            </div>
          </div>
        </div>
      )}

      <section className="relative overflow-hidden pt-28">
        <div className="absolute inset-0">
          {heroImages.map((image, index) => (
            <div
              key={image}
              className={`absolute inset-0 transition-all duration-[2200ms] ${
                currentImage === index ? "opacity-100 scale-100" : "opacity-0 scale-110"
              }`}
              style={{
                backgroundImage: `url('${image}')`,
                backgroundPosition: "center",
                backgroundSize: "cover",
              }}
            />
          ))}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(245,241,232,0.72)_4%,rgba(245,241,232,0.58)_36%,rgba(245,241,232,0.32)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(200,170,99,0.18),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(17,17,17,0.08),transparent_30%)]" />
          <div className="absolute inset-0 hero-shimmer opacity-45" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-12 md:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:pb-28">
          <div className="hero-copy">
            <div className="inline-flex rounded-full border border-black/10 bg-white/85 px-5 py-2 text-xs tracking-[0.35em] text-[#8f6e2d] shadow-sm">
              {t.hero.badge}
            </div>

            <h1 className="mt-7 text-5xl font-semibold leading-[0.92] tracking-[-0.06em] md:text-7xl xl:text-8xl">
              <span className="hero-title-line">{t.hero.title1}</span>
              <br />
              <span className="hero-title-line text-[#9c7a2f]">{t.hero.title2}</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-black/60">{t.hero.description}</p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a href={CONTACTS.whatsapp} target="_blank" rel="noreferrer" className="hero-btn-dark">
                {t.hero.primary}
              </a>
              <a href="#services" className="hero-btn-light">{t.hero.secondary}</a>
            </div>

            <div className="mt-8 flex items-center gap-3">
              {heroImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImage(index)}
                  aria-label={`Slide ${index + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    currentImage === index ? "w-12 bg-[#c8aa63]" : "w-2.5 bg-black/20 hover:bg-black/35"
                  }`}
                />
              ))}
            </div>

            <div className="mt-10 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
              {t.hero.stats.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[28px] border border-white/70 bg-white/74 p-6 shadow-[0_15px_45px_rgba(0,0,0,0.05)] backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(0,0,0,0.08)]"
                >
                  <div className="text-2xl font-semibold tracking-[-0.04em]">{item.title}</div>
                  <div className="mt-2 text-base text-black/50">{item.text}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative hero-card-wrap">
            <div className="absolute -left-10 top-8 h-36 w-36 rounded-full bg-[#c8aa63]/25 blur-3xl" />
            <div className="absolute -right-8 bottom-6 h-36 w-36 rounded-full bg-black/10 blur-3xl" />

            <div className="hero-card rounded-[38px] border border-white/70 bg-[rgba(255,255,255,0.52)] p-5 shadow-[0_30px_90px_rgba(0,0,0,0.12)] backdrop-blur-2xl">
              <div className="rounded-[32px] border border-black/6 bg-[linear-gradient(145deg,rgba(255,255,255,0.92),rgba(255,255,255,0.82),rgba(200,170,99,0.10))] p-8">
                <div className="mb-8 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs tracking-[0.35em] text-[#8f6e2d]">DMC PARTNER</div>
                    <div className="mt-3 text-3xl font-semibold tracking-[-0.04em]">Nova Travel</div>
                  </div>

                  <div className="rounded-full border border-black/10 bg-white/85 px-4 py-2 text-sm text-black/50">
                    China
                  </div>
                </div>

                <div className="space-y-5">
                  <div className="rounded-[30px] bg-white/85 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <div className="text-sm text-black/35">{t.hero.whoTitle}</div>
                    <div className="mt-3 text-xl font-medium">{t.hero.whoText}</div>
                  </div>

                  <div className="rounded-[30px] bg-white/85 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <div className="text-sm text-black/35">{t.hero.whatTitle}</div>
                    <div className="mt-3 text-xl font-medium">{t.hero.whatText}</div>
                  </div>

                  <div className="rounded-[30px] bg-white/85 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <div className="text-sm text-black/35">{t.hero.forWhomTitle}</div>
                    <div className="mt-3 text-xl font-medium">{t.hero.forWhomText}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 left-6 rounded-[24px] border border-white/70 bg-[rgba(255,255,255,0.92)] px-6 py-4 shadow-[0_18px_40px_rgba(0,0,0,0.08)] backdrop-blur-xl">
              <div className="text-xs tracking-[0.30em] text-black/40">NOVA TRAVEL</div>
              <div className="mt-1 text-base font-medium">{t.hero.floating}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-4 py-24 md:px-8">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(200,170,99,0.10),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(17,17,17,0.05),transparent_28%)]" />

        <div className="max-w-3xl">
          <div className="inline-flex rounded-full border border-black/10 bg-white/85 px-5 py-2 text-xs tracking-[0.35em] text-[#8f6e2d] shadow-sm">
            {t.clients.badge}
          </div>
          <h2 className="mt-5 text-4xl font-semibold leading-[0.98] tracking-[-0.06em] md:text-6xl">
            {t.clients.title}
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-black/60">{t.clients.description}</p>
          <div className="mt-4 text-sm text-black/40">{t.clients.lightboxHint}</div>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          <button
            type="button"
            onClick={() => openLightbox(0)}
            className="group relative overflow-hidden rounded-[34px] text-left lg:col-span-5 lg:row-span-2 min-h-[520px] border border-white/80 bg-white/70 shadow-[0_22px_60px_rgba(0,0,0,0.07)] backdrop-blur-xl"
          >
            <img src={clientImages[0]} alt="Nova Travel clients 1" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-7">
              <div className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] tracking-[0.24em] text-white/85 backdrop-blur-sm">
                NOVA TRAVEL
              </div>
              <div className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-white md:text-3xl">
                {t.clients.mainTitle}
              </div>
              <div className="mt-2 max-w-md text-sm leading-7 text-white/78">{t.clients.mainText}</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => openLightbox(1)}
            className="group relative overflow-hidden rounded-[28px] text-left lg:col-span-4 min-h-[250px] border border-white/80 bg-white/70 shadow-[0_18px_50px_rgba(0,0,0,0.06)] backdrop-blur-xl"
          >
            <img src={clientImages[1]} alt="Nova Travel clients 2" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
          </button>

          <button
            type="button"
            onClick={() => openLightbox(2)}
            className="group relative overflow-hidden rounded-[28px] text-left lg:col-span-3 lg:row-span-2 min-h-[520px] border border-white/80 bg-white/70 shadow-[0_18px_50px_rgba(0,0,0,0.06)] backdrop-blur-xl"
          >
            <img src={clientImages[2]} alt="Nova Travel clients 3" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
          </button>

          <button
            type="button"
            onClick={() => openLightbox(3)}
            className="group relative overflow-hidden rounded-[28px] text-left lg:col-span-4 min-h-[250px] border border-white/80 bg-white/70 shadow-[0_18px_50px_rgba(0,0,0,0.06)] backdrop-blur-xl"
          >
            <img src={clientImages[3]} alt="Nova Travel clients 4" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
          </button>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
  {clientImages.slice(2, 4).map((image, index) => (
    <button
      key={image}
      type="button"
      onClick={() => openLightbox(index + 2)}
      className="group relative min-h-[280px] overflow-hidden rounded-[28px] border border-white/80 bg-white/70 text-left shadow-[0_18px_50px_rgba(0,0,0,0.06)] backdrop-blur-xl transition duration-500 hover:-translate-y-1 hover:shadow-[0_28px_70px_rgba(0,0,0,0.10)]"
    >
      <img
        src={image}
        alt={`Nova Travel clients ${index + 3}`}
        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
    </button>
  ))}
</div>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-24 md:px-8">
  <div className="rounded-[42px] border border-white/80 bg-white/70 p-5 shadow-[0_30px_90px_rgba(0,0,0,0.06)] backdrop-blur-xl md:p-8">
    
    <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div>
        <div className="section-badge">
          TOSHIBA MANAGERS
        </div>

        <h2 className="mt-5 text-4xl font-semibold leading-[0.98] tracking-[-0.06em] md:text-6xl">
          {lang === "ru"
            ? "Менеджеры Toshiba"
            : "Toshiba Managers"}
        </h2>

        <p className="mt-5 max-w-2xl text-lg leading-8 text-black/60">
          {lang === "ru"
            ? "Реальные встречи и рабочие моменты с представителями Toshiba в Китае."
            : "Real meetings and business moments with Toshiba representatives in China."}
        </p>
      </div>

      <div className="rounded-full border border-black/10 bg-white px-5 py-3 text-sm text-black/50 shadow-sm">
        {lang === "ru"
          ? "Бизнес-встречи"
          : "Business meetings"}
      </div>
    </div>

    <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {toshibaImages.map((image, index) => (
        <button
          key={image}
          type="button"
          className="group relative overflow-hidden rounded-[32px] border border-white/80 bg-white shadow-[0_18px_50px_rgba(0,0,0,0.06)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_28px_80px_rgba(0,0,0,0.12)]"
        >
          <img
            src={image}
            alt={`Toshiba ${index + 1}`}
            className="h-[420px] w-full object-cover transition duration-700 group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

          <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs tracking-[0.22em] text-white backdrop-blur-md">
            NOVA TRAVEL
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-6 text-left">
            <div className="text-2xl font-semibold tracking-[-0.04em] text-white">
              {lang === "ru"
                ? "Менеджер Toshiba"
                : "Toshiba Manager"}
            </div>

            <div className="mt-2 text-sm leading-6 text-white/75">
              {lang === "ru"
                ? "Официальная бизнес-встреча в Китае"
                : "Official business meeting in China"}
            </div>
          </div>
        </button>
      ))}
    </div>
  </div>
</section>
      <section className="mx-auto max-w-7xl px-4 py-24 md:px-8">
        <div className="max-w-3xl">
          <div className="section-badge">{t.trust.badge}</div>
          <h2 className="section-title mt-5">{t.trust.title}</h2>
          <p className="section-text mt-5">{t.trust.description}</p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {t.trust.metrics.map((metric) => (
            <div key={metric.label} className="metric-card rounded-[30px] border border-white/80 bg-white/78 p-7 shadow-[0_18px_50px_rgba(0,0,0,0.05)] backdrop-blur-xl">
              <div className="text-5xl font-semibold tracking-[-0.06em] text-[#9c7a2f]">{metric.value}</div>
              <div className="mt-3 text-base text-black/58">{metric.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[34px] border border-white/80 bg-white/78 p-8 shadow-[0_18px_50px_rgba(0,0,0,0.05)] backdrop-blur-xl">
            <div className="text-sm tracking-[0.28em] text-[#8f6e2d]">{t.trust.casesTitle}</div>
            <div className="mt-6 grid gap-3">
              {t.trust.cases.map((item) => (
                <div key={item} className="rounded-[22px] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[34px] border border-white/80 bg-white/78 p-8 shadow-[0_18px_50px_rgba(0,0,0,0.05)] backdrop-blur-xl">
            <div className="text-sm tracking-[0.28em] text-[#8f6e2d]">{t.trust.reviewsTitle}</div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {t.trust.reviews.map((review) => (
                <div key={review.quote} className="testimonial-card rounded-[30px] border border-white/80 bg-[linear-gradient(145deg,#ffffff,#f8f4ea)] p-7 shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
                  <div className="text-4xl text-[#c8aa63]">“</div>
                  <div className="mt-3 text-base leading-8 text-black/75">{review.quote}</div>
                  <div className="mt-6 h-px w-full bg-black/10" />
                  <div className="mt-4 text-sm tracking-[0.22em] text-black/35">{review.author}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-4 py-24 md:px-8">
        <div className="max-w-3xl">
          <div className="section-badge">{t.services.badge}</div>
          <h2 className="section-title mt-5">{t.services.title}</h2>
          <p className="section-text mt-5">{t.services.description}</p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {t.services.items.map((item) => (
            <div key={item.title} className="service-card rounded-[32px] border border-white/80 bg-white/78 p-7 shadow-[0_18px_50px_rgba(0,0,0,0.05)] backdrop-blur-xl">
              <div className="inline-flex rounded-full border border-black/8 bg-white px-3 py-1 text-[11px] tracking-[0.24em] text-black/40">
                NOVA TRAVEL
              </div>
              <div className="mt-6 text-3xl font-semibold leading-tight tracking-[-0.04em]">{item.title}</div>
              <div className="mt-4 text-sm leading-7 text-black/58">{item.description}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="why" className="border-y border-black/5 bg-[rgba(255,255,255,0.36)]">
        <div className="mx-auto max-w-7xl px-4 py-24 md:px-8">
          <div className="max-w-3xl">
            <div className="section-badge">{t.why.badge}</div>
            <h2 className="section-title mt-5">{t.why.title}</h2>
            <p className="section-text mt-5">{t.why.description}</p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.why.items.map((item, index) => (
              <div key={item} className="rounded-[32px] border border-white/80 bg-white/78 p-7 shadow-[0_18px_50px_rgba(0,0,0,0.05)] backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:shadow-[0_25px_70px_rgba(0,0,0,0.08)]">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-[#c8aa63]/50 bg-[#f6edda] text-sm font-semibold text-[#8f6e2d]">
                  {index + 1}
                </div>
                <div className="text-2xl font-medium tracking-[-0.03em]">{item}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="presence" className="mx-auto max-w-7xl px-4 py-24 md:px-8">
        <div className="max-w-3xl">
          <div className="section-badge">{t.presence.badge}</div>
          <h2 className="section-title mt-5">{t.presence.title}</h2>
          <p className="section-text mt-5">{t.presence.description}</p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="rounded-[34px] border border-white/80 bg-white/78 p-8 shadow-[0_18px_50px_rgba(0,0,0,0.05)] backdrop-blur-xl">
            <div className="text-sm tracking-[0.28em] text-[#8f6e2d]">{t.presence.citiesTitle}</div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {(Object.keys(t.presence.cityInfo) as CityKey[]).map((city) => (
                <button
                  key={city}
                  onClick={() => setActiveCity(city)}
                  className={`rounded-[24px] px-5 py-5 text-left text-xl font-semibold shadow-sm transition duration-300 ${
                    activeCity === city
                      ? "bg-[#111111] text-white shadow-[0_18px_40px_rgba(17,17,17,0.18)]"
                      : "bg-white text-[#111111] hover:-translate-y-1 hover:shadow-lg"
                  }`}
                >
                  {t.presence.cityInfo[city].name}
                </button>
              ))}
            </div>

            <div className="mt-8 overflow-hidden rounded-[30px] border border-white/80 bg-white shadow-[0_18px_50px_rgba(0,0,0,0.05)]">
              <div className="grid lg:grid-cols-[1.08fr_0.92fr]">
                <div className="min-h-[340px]">
                  <img
                    src={cityImageMap[activeCity]}
                    alt={cityData.name}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-col justify-between p-6 md:p-8">
                  <div>
                    <div className="text-xs tracking-[0.28em] text-[#8f6e2d]">CITY INSIGHT</div>
                    <h3 className="mt-3 text-3xl font-semibold tracking-[-0.04em]">{cityData.name}</h3>
                    <div className="mt-2 text-base text-black/45">{cityData.tagline}</div>
                    <p className="mt-5 text-sm leading-7 text-black/62">{cityData.text}</p>
                  </div>

                  <div className="mt-6 grid gap-3">
                    {cityData.bullets.map((bullet) => (
                      <div
                        key={bullet}
                        className="rounded-[18px] border border-black/6 bg-[linear-gradient(145deg,#ffffff,#f7f2e8)] px-4 py-3 text-sm text-black/70"
                      >
                        {bullet}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {t.presence.miniStats.map((item) => (
                <div key={item.label} className="rounded-[24px] border border-black/5 bg-[linear-gradient(145deg,#ffffff,#f7f2e8)] p-5 shadow-sm">
                  <div className="text-3xl font-semibold tracking-[-0.05em] text-[#9c7a2f]">{item.value}</div>
                  <div className="mt-2 text-sm text-black/52">{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6">
            <div className="rounded-[34px] border border-white/80 bg-white/78 p-8 shadow-[0_18px_50px_rgba(0,0,0,0.05)] backdrop-blur-xl">
              <div className="text-sm tracking-[0.28em] text-[#8f6e2d]">{t.presence.yearsTitle}</div>
              <div className="mt-4 text-lg leading-8 text-black/62">{t.presence.yearsText}</div>
            </div>

            <div className="rounded-[34px] border border-white/80 bg-white/78 p-8 shadow-[0_18px_50px_rgba(0,0,0,0.05)] backdrop-blur-xl">
              <div className="text-sm tracking-[0.28em] text-[#8f6e2d]">{t.presence.casesTitle}</div>
              <div className="mt-5 grid gap-3">
                {t.presence.cases.map((item) => (
                  <div key={item} className="rounded-[22px] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="border-t border-black/5 bg-[rgba(255,255,255,0.36)]">
        <div className="mx-auto max-w-7xl px-4 py-24 md:px-8">
          <div className="max-w-3xl">
            <div className="section-badge">{t.contact.badge}</div>
            <h2 className="section-title mt-5">{t.contact.title}</h2>
            <p className="section-text mt-5">{t.contact.description}</p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
            <div className="rounded-[36px] border border-[#c8aa63]/35 bg-[linear-gradient(135deg,rgba(255,255,255,0.94),rgba(245,241,232,0.96))] p-8 shadow-[0_24px_70px_rgba(0,0,0,0.06)] sm:p-12">
              <div className="text-sm tracking-[0.28em] text-[#8f6e2d]">CONTACT US</div>
              <h3 className="mt-6 text-4xl font-semibold leading-[1.02] tracking-[-0.05em] md:text-6xl">
                {t.contact.finalTitle}
              </h3>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-black/62">{t.contact.finalText}</p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a href={CONTACTS.whatsapp} target="_blank" rel="noreferrer" className="hero-btn-dark">
                  {t.contact.primary}
                </a>
                <a href={CONTACTS.whatsapp} target="_blank" rel="noreferrer" className="hero-btn-light">
                  {t.contact.secondary}
                </a>
              </div>
            </div>

            <div className="grid gap-4">
              <a href={CONTACTS.whatsapp} target="_blank" rel="noreferrer" className="footer-link flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366]/12 text-[#25D366]">
                  <WhatsappIcon />
                </div>
                <div>
                  <div className="text-base font-medium">WhatsApp</div>
                  <div className="mt-1 text-sm text-black/50">{CONTACTS.phoneDisplay}</div>
                </div>
              </a>

              <a href={CONTACTS.telegram} target="_blank" rel="noreferrer" className="footer-link flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#229ED9]/12 text-[#229ED9]">
                  <TelegramIcon />
                </div>
                <div>
                  <div className="text-base font-medium">Telegram</div>
                  <div className="mt-1 text-sm text-black/50">{CONTACTS.telegramDisplay}</div>
                </div>
              </a>
              <div className="footer-link rounded-[28px] border border-white/80 bg-white/82 p-5 shadow-[0_18px_50px_rgba(0,0,0,0.05)] backdrop-blur-xl">
  <div className="flex items-start gap-4">
    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#07C160]/12 text-[#07C160]">
      <WechatIcon />
    </div>

    <div className="flex-1">
      <div className="text-base font-medium">WeChat</div>
      <div className="mt-1 text-sm text-black/50">{CONTACTS.wechat}</div>
      <div className="mt-2 text-sm text-black/45">
        {lang === "ru"
          ? "Сканируйте QR-код ниже"
          : "Scan QR code below"}
      </div>
    </div>
  </div>

  <div className="mt-5 rounded-[24px] border border-black/6 bg-white p-6">
    <img
      src="/contact/wechat-qr.jpg"
      alt="WeChat QR"
      className="mx-auto w-full max-w-[300px] rounded-[18px]"
    />
  </div>
</div>

              <a href={`mailto:${CONTACTS.email}`} className="footer-link flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-black/6 text-black/70">
                  <EmailIcon />
                </div>
                <div>
                  <div className="text-base font-medium">Email</div>
                  <div className="mt-1 text-sm text-black/50">{CONTACTS.email}</div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-black/5 bg-[rgba(255,255,255,0.42)] backdrop-blur-xl">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:px-8 lg:grid-cols-[1fr_auto]">
          <div>
            <div className="text-[15px] font-semibold uppercase tracking-[0.28em] text-[#111111]">
              Nova Travel
            </div>
            <div className="mt-3 max-w-xl text-sm leading-7 text-black/55">{t.footer.description}</div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <a href={CONTACTS.whatsapp} target="_blank" rel="noreferrer" className="footer-link">WhatsApp</a>
            <a href={CONTACTS.telegram} target="_blank" rel="noreferrer" className="footer-link">Telegram</a>
            <div className="footer-link">{CONTACTS.wechat}</div>
            <a href={`mailto:${CONTACTS.email}`} className="footer-link">{CONTACTS.email}</a>
          </div>
        </div>

        <div className="border-t border-black/5">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-xs text-black/35 sm:flex-row sm:items-center sm:justify-between md:px-8">
            <div>{t.footer.rights}</div>
            <div>{t.footer.built}</div>
          </div>
        </div>
      </footer>

      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm" onClick={closeLightbox}>
          <div className="absolute inset-0 flex items-center justify-center p-4 md:p-8">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                closeLightbox();
              }}
              className="absolute right-4 top-4 rounded-full bg-white/10 px-4 py-2 text-white backdrop-blur md:right-8 md:top-8"
            >
              ✕
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 px-4 py-3 text-2xl text-white backdrop-blur md:left-8"
            >
              ‹
            </button>

            <img
              src={clientImages[lightboxIndex]}
              alt={`Client ${lightboxIndex + 1}`}
              className="max-h-[88vh] max-w-[92vw] rounded-[24px] object-contain shadow-[0_30px_80px_rgba(0,0,0,0.35)]"
              onClick={(e) => e.stopPropagation()}
            />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 px-4 py-3 text-2xl text-white backdrop-blur md:right-8"
            >
              ›
            </button>
          </div>
        </div>
      )}

      <a
        href={CONTACTS.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        className="whatsapp-float fixed bottom-5 right-5 z-[90]"
      >
        <span className="whatsapp-pulse"></span>
        <span className="whatsapp-inner">
          <WhatsappIcon />
        </span>
      </a>

      <style jsx global>{`
        html {
          scroll-behavior: smooth;
        }

        .nav-link {
          position: relative;
          transition: color 0.25s ease;
        }

        .nav-link:hover {
          color: #111111;
        }

        .nav-link::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -6px;
          width: 100%;
          height: 2px;
          transform: scaleX(0);
          transform-origin: center;
          transition: transform 0.25s ease;
          background: linear-gradient(90deg, #c8aa63, #111111);
        }

        .nav-link:hover::after {
          transform: scaleX(1);
        }

        .section-badge {
          display: inline-flex;
          border-radius: 999px;
          border: 1px solid rgba(0, 0, 0, 0.08);
          background: rgba(255, 255, 255, 0.85);
          padding: 0.7rem 1.1rem;
          font-size: 0.75rem;
          letter-spacing: 0.35em;
          color: #8f6e2d;
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.03);
        }

        .section-title {
          font-size: clamp(2.45rem, 5vw, 4.8rem);
          line-height: 0.98;
          letter-spacing: -0.06em;
          font-weight: 600;
        }

        .section-text {
          max-width: 56rem;
          font-size: 1.05rem;
          line-height: 2rem;
          color: rgba(17, 17, 17, 0.62);
        }

        .hero-copy {
          animation: fadeUp 0.9s ease forwards;
        }

        .hero-card-wrap {
          animation: fadeRight 1s ease forwards;
        }

        .hero-title-line {
          display: inline-block;
          animation: titleRise 1s cubic-bezier(0.18, 0.9, 0.2, 1) both;
        }

        .hero-title-line:last-child {
          animation-delay: 0.12s;
        }

        .hero-btn-dark,
        .hero-btn-light {
          position: relative;
          overflow: hidden;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 999px;
          padding: 0.95rem 1.8rem;
          font-size: 1rem;
          transition: transform 0.3s ease, box-shadow 0.3s ease, background 0.3s ease;
        }

        .hero-btn-dark {
          background: #111111;
          color: white;
          box-shadow: 0 18px 34px rgba(17, 17, 17, 0.18);
        }

        .hero-btn-dark:hover {
          transform: translateY(-6px);
          box-shadow: 0 26px 46px rgba(17, 17, 17, 0.24);
        }

        .hero-btn-light {
          background: rgba(255, 255, 255, 0.9);
          color: #111111;
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.05);
        }

        .hero-btn-light:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 38px rgba(0, 0, 0, 0.08);
        }

        .hero-card {
          animation: floatY 6s ease-in-out infinite;
        }

        .hero-shimmer {
          background-image: linear-gradient(
            90deg,
            transparent 0%,
            rgba(255, 255, 255, 0.24) 22%,
            transparent 45%
          );
          background-size: 220% 100%;
          animation: shimmer 10s linear infinite;
        }

        .service-card,
        .metric-card,
        .testimonial-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .service-card:hover,
        .metric-card:hover,
        .testimonial-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 28px 70px rgba(0, 0, 0, 0.08);
        }

        .footer-link {
          border-radius: 22px;
          border: 1px solid rgba(255, 255, 255, 0.9);
          background: rgba(255, 255, 255, 0.78);
          padding: 1rem 1.2rem;
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.04);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .footer-link:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 36px rgba(0, 0, 0, 0.06);
        }

        .whatsapp-float {
          transform: translateZ(0);
        }

        .whatsapp-inner {
          position: relative;
          z-index: 2;
          display: flex;
          height: 72px;
          width: 72px;
          align-items: center;
          justify-content: center;
          border-radius: 999px;
          background: linear-gradient(145deg, #2ee06d, #25d366);
          box-shadow:
            0 18px 40px rgba(37, 211, 102, 0.35),
            0 8px 20px rgba(0, 0, 0, 0.12),
            inset 0 1px 0 rgba(255, 255, 255, 0.35);
          border: 3px solid rgba(255, 255, 255, 0.92);
          transition: transform 0.28s ease, box-shadow 0.28s ease, filter 0.28s ease;
          animation: whatsappBreath 2.6s ease-in-out infinite;
          color: white;
        }

        .whatsapp-float:hover .whatsapp-inner {
          transform: scale(1.1);
          box-shadow:
            0 26px 60px rgba(37, 211, 102, 0.48),
            0 12px 28px rgba(0, 0, 0, 0.16),
            inset 0 1px 0 rgba(255, 255, 255, 0.45);
          filter: saturate(1.06);
        }

        .whatsapp-pulse {
          position: absolute;
          inset: 0;
          border-radius: 999px;
          background: rgba(37, 211, 102, 0.22);
          animation: whatsappPulse 2.4s ease-out infinite;
        }

        .mobile-menu-panel {
          animation: slideLeftMenu 0.28s ease forwards;
        }

        @media (max-width: 767px) {
          .section-text {
            font-size: 0.98rem;
            line-height: 1.8rem;
          }

          .hero-btn-dark,
          .hero-btn-light {
            width: 100%;
          }
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(28px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeRight {
          from {
            opacity: 0;
            transform: translateX(36px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes titleRise {
          from {
            opacity: 0;
            transform: translateY(44px);
            filter: blur(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0);
          }
        }

        @keyframes floatY {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-14px);
          }
        }

        @keyframes shimmer {
          0% {
            background-position: 120% 0;
          }
          100% {
            background-position: -120% 0;
          }
        }

        @keyframes whatsappBreath {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.04);
          }
        }

        @keyframes whatsappPulse {
          0% {
            transform: scale(0.92);
            opacity: 0.75;
          }
          70% {
            transform: scale(1.45);
            opacity: 0;
          }
          100% {
            transform: scale(1.45);
            opacity: 0;
          }
        }

        @keyframes slideLeftMenu {
          from {
            transform: translateX(100%);
            opacity: 0.6;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </main>
  );
}