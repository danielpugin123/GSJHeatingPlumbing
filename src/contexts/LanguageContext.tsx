import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'es' | 'fr' | 'ru' | 'pa' | 'pl' | 'ur' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    // Navigation
    home: 'Home',
    services: 'Services',
    about: 'About',
    testimonials: 'Testimonials',
    contact: 'Contact',
    admin: 'Admin',
    
    // Hero Section
    heroTitle: 'Professional Plumbing & Heating Services in London',
    heroSubtitle: 'Gas Safe registered engineers providing reliable plumbing and heating solutions across Greater London. 24/7 emergency service available.',
    getFreeQuote: 'Get Free Quote',
    callNow: 'Call Now',
    
    // Services
    servicesTitle: 'Our Services',
    servicesSubtitle: 'Professional plumbing and heating services for residential and commercial properties',
    boilerInstallation: 'Boiler Installation & Repair',
    boilerDescription: 'Professional boiler installation, repair, and maintenance services',
    emergencyPlumbing: 'Emergency Plumbing',
    emergencyDescription: '24/7 emergency plumbing services for urgent repairs',
    commercialGas: 'Commercial Gas Engineering',
    commercialDescription: 'Expert gas engineering services for businesses',
    heatingRadiators: 'Heating & Radiators',
    heatingDescription: 'Central heating installation and radiator services',
    gasSafetyCertificates: 'Gas Safety Certificates',
    learnMore: 'Learn More',
    allServices: 'All Services',
    
    // Why Choose Us
    whyChooseTitle: 'Why Choose GSJ Plumbing & Heating?',
    whyChooseSubtitle: 'Professional, reliable, and trusted by customers across London',
    gasSafeCertified: 'Gas Safe Certified',
    gasSafeDesc: 'All our engineers are Gas Safe registered',
    experienceTitle: '15+ Years Experience',
    experienceDesc: 'Extensive experience in plumbing and heating',
    emergencyCallouts: '24/7 Emergency Service',
    emergencyDesc: 'Available for emergency callouts anytime',
    fullyInsured: 'Fully Insured',
    insuredDesc: 'Comprehensive insurance for peace of mind',
    
    // Testimonials
    testimonialsTitle: 'What Our Customers Say',
    testimonialsSubtitle: 'Real reviews from satisfied customers across London',
    readMoreReviews: 'Read More Reviews',
    
    // Service Area
    serviceAreaTitle: 'Serving All of London',
    serviceAreaDesc: 'We provide professional plumbing and heating services across Greater London',
    centralLondon: 'Central London',
    northLondon: 'North London',
    southLondon: 'South London',
    eastLondon: 'East London',
    westLondon: 'West London',
    greaterLondon: 'Greater London',
    checkCoverage: 'Check Our Coverage',
    
    // Final CTA
    finalCtaTitle: 'Need Professional Plumbing or Heating Services?',
    finalCtaDesc: 'Contact GSJ Plumbing & Heating today for reliable, professional service across London',
    
    // Footer
    footerDescription: 'Professional plumbing and heating services across London by Gas Safe registered engineers.',
    quickLinks: 'Quick Links',
    ourServices: 'Our Services',
    contactInfo: 'Contact Info',
    locationLondon: 'Greater London, UK',
    followUs: 'Follow Us',
    allRightsReserved: 'All rights reserved.',
    footerTagline: 'Your trusted plumbing and heating experts',
    
    // Common
    gasSafeRegistered: 'Gas Safe Registered',
    emergencyService: '24/7 Emergency Service Available',
    requestQuote: 'Request Quote',
    fullyInsuredGuaranteed: 'Fully Insured & Guaranteed',
    yearsExperience: '15+ Years Experience'
  },
  es: {
    // Navigation
    home: 'Inicio',
    services: 'Servicios',
    about: 'Acerca de',
    testimonials: 'Testimonios',
    contact: 'Contacto',
    admin: 'Admin',
    
    // Hero Section
    heroTitle: 'Servicios Profesionales de Plomería y Calefacción en Londres',
    heroSubtitle: 'Ingenieros registrados Gas Safe que brindan soluciones confiables de plomería y calefacción en todo el Gran Londres. Servicio de emergencia 24/7 disponible.',
    getFreeQuote: 'Obtener Cotización Gratuita',
    callNow: 'Llamar Ahora',
    
    // Services
    servicesTitle: 'Nuestros Servicios',
    servicesSubtitle: 'Servicios profesionales de plomería y calefacción para propiedades residenciales y comerciales',
    boilerInstallation: 'Instalación y Reparación de Calderas',
    boilerDescription: 'Servicios profesionales de instalación, reparación y mantenimiento de calderas',
    emergencyPlumbing: 'Plomería de Emergencia',
    emergencyDescription: 'Servicios de plomería de emergencia 24/7 para reparaciones urgentes',
    commercialGas: 'Ingeniería de Gas Comercial',
    commercialDescription: 'Servicios expertos de ingeniería de gas para empresas',
    heatingRadiators: 'Calefacción y Radiadores',
    heatingDescription: 'Instalación de calefacción central y servicios de radiadores',
    gasSafetyCertificates: 'Certificados de Seguridad de Gas',
    learnMore: 'Saber Más',
    allServices: 'Todos los Servicios',
    
    // Why Choose Us
    whyChooseTitle: '¿Por Qué Elegir GSJ Plomería y Calefacción?',
    whyChooseSubtitle: 'Profesional, confiable y de confianza para clientes en todo Londres',
    gasSafeCertified: 'Certificado Gas Safe',
    gasSafeDesc: 'Todos nuestros ingenieros están registrados Gas Safe',
    experienceTitle: '15+ Años de Experiencia',
    experienceDesc: 'Amplia experiencia en plomería y calefacción',
    emergencyCallouts: 'Servicio de Emergencia 24/7',
    emergencyDesc: 'Disponible para llamadas de emergencia en cualquier momento',
    fullyInsured: 'Completamente Asegurado',
    insuredDesc: 'Seguro integral para tranquilidad',
    
    // Testimonials
    testimonialsTitle: 'Lo Que Dicen Nuestros Clientes',
    testimonialsSubtitle: 'Reseñas reales de clientes satisfechos en todo Londres',
    readMoreReviews: 'Leer Más Reseñas',
    
    // Service Area
    serviceAreaTitle: 'Sirviendo Todo Londres',
    serviceAreaDesc: 'Brindamos servicios profesionales de plomería y calefacción en todo el Gran Londres',
    centralLondon: 'Londres Central',
    northLondon: 'Norte de Londres',
    southLondon: 'Sur de Londres',
    eastLondon: 'Este de Londres',
    westLondon: 'Oeste de Londres',
    greaterLondon: 'Gran Londres',
    checkCoverage: 'Verificar Nuestra Cobertura',
    
    // Final CTA
    finalCtaTitle: '¿Necesita Servicios Profesionales de Plomería o Calefacción?',
    finalCtaDesc: 'Contacte a GSJ Plomería y Calefacción hoy para un servicio confiable y profesional en Londres',
    
    // Footer
    footerDescription: 'Servicios profesionales de plomería y calefacción en Londres por ingenieros registrados Gas Safe.',
    quickLinks: 'Enlaces Rápidos',
    ourServices: 'Nuestros Servicios',
    contactInfo: 'Información de Contacto',
    locationLondon: 'Gran Londres, Reino Unido',
    followUs: 'Síguenos',
    allRightsReserved: 'Todos los derechos reservados.',
    footerTagline: 'Sus expertos de confianza en plomería y calefacción',
    
    // Common
    gasSafeRegistered: 'Registrado Gas Safe',
    emergencyService: 'Servicio de Emergencia 24/7 Disponible',
    requestQuote: 'Solicitar Cotización',
    fullyInsuredGuaranteed: 'Completamente Asegurado y Garantizado',
    yearsExperience: '15+ Años de Experiencia'
  },
  fr: {
    // Navigation
    home: 'Accueil',
    services: 'Services',
    about: 'À Propos',
    testimonials: 'Témoignages',
    contact: 'Contact',
    admin: 'Admin',
    
    // Hero Section
    heroTitle: 'Services Professionnels de Plomberie et Chauffage à Londres',
    heroSubtitle: 'Ingénieurs agréés Gas Safe fournissant des solutions fiables de plomberie et chauffage dans tout le Grand Londres. Service d\'urgence 24/7 disponible.',
    getFreeQuote: 'Obtenir un Devis Gratuit',
    callNow: 'Appeler Maintenant',
    
    // Services
    servicesTitle: 'Nos Services',
    servicesSubtitle: 'Services professionnels de plomberie et chauffage pour propriétés résidentielles et commerciales',
    boilerInstallation: 'Installation et Réparation de Chaudières',
    boilerDescription: 'Services professionnels d\'installation, réparation et maintenance de chaudières',
    emergencyPlumbing: 'Plomberie d\'Urgence',
    emergencyDescription: 'Services de plomberie d\'urgence 24/7 pour réparations urgentes',
    commercialGas: 'Ingénierie Gaz Commerciale',
    commercialDescription: 'Services experts d\'ingénierie gaz pour entreprises',
    heatingRadiators: 'Chauffage et Radiateurs',
    heatingDescription: 'Installation de chauffage central et services de radiateurs',
    gasSafetyCertificates: 'Certificats de Sécurité Gaz',
    learnMore: 'En Savoir Plus',
    allServices: 'Tous les Services',
    
    // Why Choose Us
    whyChooseTitle: 'Pourquoi Choisir GSJ Plomberie et Chauffage?',
    whyChooseSubtitle: 'Professionnel, fiable et de confiance par les clients à travers Londres',
    gasSafeCertified: 'Certifié Gas Safe',
    gasSafeDesc: 'Tous nos ingénieurs sont agréés Gas Safe',
    experienceTitle: '15+ Années d\'Expérience',
    experienceDesc: 'Vaste expérience en plomberie et chauffage',
    emergencyCallouts: 'Service d\'Urgence 24/7',
    emergencyDesc: 'Disponible pour appels d\'urgence à tout moment',
    fullyInsured: 'Entièrement Assuré',
    insuredDesc: 'Assurance complète pour tranquillité d\'esprit',
    
    // Testimonials
    testimonialsTitle: 'Ce Que Disent Nos Clients',
    testimonialsSubtitle: 'Vrais avis de clients satisfaits à travers Londres',
    readMoreReviews: 'Lire Plus d\'Avis',
    
    // Service Area
    serviceAreaTitle: 'Desservant Tout Londres',
    serviceAreaDesc: 'Nous fournissons des services professionnels de plomberie et chauffage dans tout le Grand Londres',
    centralLondon: 'Londres Central',
    northLondon: 'Nord de Londres',
    southLondon: 'Sud de Londres',
    eastLondon: 'Est de Londres',
    westLondon: 'Ouest de Londres',
    greaterLondon: 'Grand Londres',
    checkCoverage: 'Vérifier Notre Couverture',
    
    // Final CTA
    finalCtaTitle: 'Besoin de Services Professionnels de Plomberie ou Chauffage?',
    finalCtaDesc: 'Contactez GSJ Plomberie et Chauffage aujourd\'hui pour un service fiable et professionnel à Londres',
    
    // Footer
    footerDescription: 'Services professionnels de plomberie et chauffage à Londres par des ingénieurs agréés Gas Safe.',
    quickLinks: 'Liens Rapides',
    ourServices: 'Nos Services',
    contactInfo: 'Informations de Contact',
    locationLondon: 'Grand Londres, Royaume-Uni',
    followUs: 'Suivez-Nous',
    allRightsReserved: 'Tous droits réservés.',
    footerTagline: 'Vos experts de confiance en plomberie et chauffage',
    
    // Common
    gasSafeRegistered: 'Agréé Gas Safe',
    emergencyService: 'Service d\'Urgence 24/7 Disponible',
    requestQuote: 'Demander un Devis',
    fullyInsuredGuaranteed: 'Entièrement Assuré et Garanti',
    yearsExperience: '15+ Années d\'Expérience'
  },
  ru: {
    // Navigation
    home: 'Главная',
    services: 'Услуги',
    about: 'О нас',
    testimonials: 'Отзывы',
    contact: 'Контакты',
    admin: 'Админ',
    
    // Hero Section
    heroTitle: 'Профессиональные Сантехнические и Отопительные Услуги в Лондоне',
    heroSubtitle: 'Сертифицированные Gas Safe инженеры предоставляют надежные решения по сантехнике и отоплению по всему Большому Лондону. Круглосуточная аварийная служба.',
    getFreeQuote: 'Получить Бесплатную Смету',
    callNow: 'Позвонить Сейчас',
    
    // Services
    servicesTitle: 'Наши Услуги',
    servicesSubtitle: 'Профессиональные сантехнические и отопительные услуги для жилых и коммерческих объектов',
    boilerInstallation: 'Установка и Ремонт Котлов',
    boilerDescription: 'Профессиональные услуги по установке, ремонту и обслуживанию котлов',
    emergencyPlumbing: 'Аварийная Сантехника',
    emergencyDescription: 'Круглосуточные аварийные сантехнические услуги для срочного ремонта',
    commercialGas: 'Коммерческая Газовая Инженерия',
    commercialDescription: 'Экспертные услуги газовой инженерии для бизнеса',
    heatingRadiators: 'Отопление и Радиаторы',
    heatingDescription: 'Установка центрального отопления и услуги по радиаторам',
    gasSafetyCertificates: 'Сертификаты Газовой Безопасности',
    learnMore: 'Узнать Больше',
    allServices: 'Все Услуги',
    
    // Why Choose Us
    whyChooseTitle: 'Почему Выбрать GSJ Сантехника и Отопление?',
    whyChooseSubtitle: 'Профессионально, надежно и доверенно клиентами по всему Лондону',
    gasSafeCertified: 'Сертифицированы Gas Safe',
    gasSafeDesc: 'Все наши инженеры зарегистрированы Gas Safe',
    experienceTitle: '15+ Лет Опыта',
    experienceDesc: 'Обширный опыт в сантехнике и отоплении',
    emergencyCallouts: 'Круглосуточная Аварийная Служба',
    emergencyDesc: 'Доступны для аварийных вызовов в любое время',
    fullyInsured: 'Полностью Застрахованы',
    insuredDesc: 'Комплексное страхование для спокойствия',
    
    // Testimonials
    testimonialsTitle: 'Что Говорят Наши Клиенты',
    testimonialsSubtitle: 'Настоящие отзывы довольных клиентов по всему Лондону',
    readMoreReviews: 'Читать Больше Отзывов',
    
    // Service Area
    serviceAreaTitle: 'Обслуживаем Весь Лондон',
    serviceAreaDesc: 'Мы предоставляем профессиональные сантехнические и отопительные услуги по всему Большому Лондону',
    centralLondon: 'Центральный Лондон',
    northLondon: 'Северный Лондон',
    southLondon: 'Южный Лондон',
    eastLondon: 'Восточный Лондон',
    westLondon: 'Западный Лондон',
    greaterLondon: 'Большой Лондон',
    checkCoverage: 'Проверить Наше Покрытие',
    
    // Final CTA
    finalCtaTitle: 'Нужны Профессиональные Сантехнические или Отопительные Услуги?',
    finalCtaDesc: 'Свяжитесь с GSJ Сантехника и Отопление сегодня для надежного, профессионального обслуживания в Лондоне',
    
    // Footer
    footerDescription: 'Профессиональные сантехнические и отопительные услуги в Лондоне от сертифицированных Gas Safe инженеров.',
    quickLinks: 'Быстрые Ссылки',
    ourServices: 'Наши Услуги',
    contactInfo: 'Контактная Информация',
    locationLondon: 'Большой Лондон, Великобритания',
    followUs: 'Подписывайтесь',
    allRightsReserved: 'Все права защищены.',
    footerTagline: 'Ваши доверенные эксперты по сантехнике и отоплению',
    
    // Common
    gasSafeRegistered: 'Зарегистрированы Gas Safe',
    emergencyService: 'Круглосуточная Аварийная Служба Доступна',
    requestQuote: 'Запросить Смету',
    fullyInsuredGuaranteed: 'Полностью Застрахованы и Гарантированы',
    yearsExperience: '15+ Лет Опыта'
  },
  pa: {
    // Navigation
    home: 'ਘਰ',
    services: 'ਸੇਵਾਵਾਂ',
    about: 'ਸਾਡੇ ਬਾਰੇ',
    testimonials: 'ਗਵਾਹੀਆਂ',
    contact: 'ਸੰਪਰਕ',
    admin: 'ਐਡਮਿਨ',
    
    // Hero Section
    heroTitle: 'ਲੰਡਨ ਵਿੱਚ ਪੇਸ਼ੇਵਰ ਪਲੰਬਿੰਗ ਅਤੇ ਹੀਟਿੰਗ ਸੇਵਾਵਾਂ',
    heroSubtitle: 'ਗੈਸ ਸੇਫ ਰਜਿਸਟਰਡ ਇੰਜੀਨੀਅਰ ਪੂਰੇ ਗ੍ਰੇਟਰ ਲੰਡਨ ਵਿੱਚ ਭਰੋਸੇਮੰਦ ਪਲੰਬਿੰਗ ਅਤੇ ਹੀਟਿੰਗ ਹੱਲ ਪ੍ਰਦਾਨ ਕਰਦੇ ਹਨ। 24/7 ਐਮਰਜੈਂਸੀ ਸੇਵਾ ਉਪਲਬਧ।',
    getFreeQuote: 'ਮੁਫਤ ਕੋਟ ਪ੍ਰਾਪਤ ਕਰੋ',
    callNow: 'ਹੁਣੇ ਕਾਲ ਕਰੋ',
    
    // Services
    servicesTitle: 'ਸਾਡੀਆਂ ਸੇਵਾਵਾਂ',
    servicesSubtitle: 'ਰਿਹਾਇਸ਼ੀ ਅਤੇ ਵਪਾਰਕ ਸੰਪਤੀਆਂ ਲਈ ਪੇਸ਼ੇਵਰ ਪਲੰਬਿੰਗ ਅਤੇ ਹੀਟਿੰਗ ਸੇਵਾਵਾਂ',
    boilerInstallation: 'ਬਾਇਲਰ ਇੰਸਟਾਲੇਸ਼ਨ ਅਤੇ ਮੁਰੰਮਤ',
    boilerDescription: 'ਪੇਸ਼ੇਵਰ ਬਾਇਲਰ ਇੰਸਟਾਲੇਸ਼ਨ, ਮੁਰੰਮਤ, ਅਤੇ ਰੱਖ-ਰਖਾਅ ਸੇਵਾਵਾਂ',
    emergencyPlumbing: 'ਐਮਰਜੈਂਸੀ ਪਲੰਬਿੰਗ',
    emergencyDescription: 'ਤੁਰੰਤ ਮੁਰੰਮਤ ਲਈ 24/7 ਐਮਰਜੈਂਸੀ ਪਲੰਬਿੰਗ ਸੇਵਾਵਾਂ',
    commercialGas: 'ਵਪਾਰਕ ਗੈਸ ਇੰਜੀਨੀਅਰਿੰਗ',
    commercialDescription: 'ਕਾਰੋਬਾਰਾਂ ਲਈ ਮਾਹਰ ਗੈਸ ਇੰਜੀਨੀਅਰਿੰਗ ਸੇਵਾਵਾਂ',
    heatingRadiators: 'ਹੀਟਿੰਗ ਅਤੇ ਰੇਡੀਏਟਰ',
    heatingDescription: 'ਕੇਂਦਰੀ ਹੀਟਿੰਗ ਇੰਸਟਾਲੇਸ਼ਨ ਅਤੇ ਰੇਡੀਏਟਰ ਸੇਵਾਵਾਂ',
    gasSafetyCertificates: 'ਗੈਸ ਸੁਰੱਖਿਆ ਸਰਟੀਫਿਕੇਟ',
    learnMore: 'ਹੋਰ ਜਾਣੋ',
    allServices: 'ਸਾਰੀਆਂ ਸੇਵਾਵਾਂ',
    
    // Why Choose Us
    whyChooseTitle: 'GSJ ਪਲੰਬਿੰਗ ਅਤੇ ਹੀਟਿੰਗ ਕਿਉਂ ਚੁਣੋ?',
    whyChooseSubtitle: 'ਪੇਸ਼ੇਵਰ, ਭਰੋਸੇਮੰਦ, ਅਤੇ ਲੰਡਨ ਭਰ ਦੇ ਗਾਹਕਾਂ ਦੁਆਰਾ ਭਰੋਸਾ ਕੀਤਾ ਗਿਆ',
    gasSafeCertified: 'ਗੈਸ ਸੇਫ ਸਰਟੀਫਾਈਡ',
    gasSafeDesc: 'ਸਾਡੇ ਸਾਰੇ ਇੰਜੀਨੀਅਰ ਗੈਸ ਸੇਫ ਰਜਿਸਟਰਡ ਹਨ',
    experienceTitle: '15+ ਸਾਲਾਂ ਦਾ ਤਜਰਬਾ',
    experienceDesc: 'ਪਲੰਬਿੰਗ ਅਤੇ ਹੀਟਿੰਗ ਵਿੱਚ ਵਿਆਪਕ ਤਜਰਬਾ',
    emergencyCallouts: '24/7 ਐਮਰਜੈਂਸੀ ਸੇਵਾ',
    emergencyDesc: 'ਕਿਸੇ ਵੀ ਸਮੇਂ ਐਮਰਜੈਂਸੀ ਕਾਲਆਉਟ ਲਈ ਉਪਲਬਧ',
    fullyInsured: 'ਪੂਰੀ ਤਰ੍ਹਾਂ ਬੀਮਾਕ੍ਰਿਤ',
    insuredDesc: 'ਮਨ ਦੀ ਸ਼ਾਂਤੀ ਲਈ ਵਿਆਪਕ ਬੀਮਾ',
    
    // Testimonials
    testimonialsTitle: 'ਸਾਡੇ ਗਾਹਕ ਕੀ ਕਹਿੰਦੇ ਹਨ',
    testimonialsSubtitle: 'ਲੰਡਨ ਭਰ ਦੇ ਸੰਤੁਸ਼ਟ ਗਾਹਕਾਂ ਦੀਆਂ ਅਸਲ ਸਮੀਖਿਆਵਾਂ',
    readMoreReviews: 'ਹੋਰ ਸਮੀਖਿਆਵਾਂ ਪੜ੍ਹੋ',
    
    // Service Area
    serviceAreaTitle: 'ਸਾਰੇ ਲੰਡਨ ਦੀ ਸੇਵਾ',
    serviceAreaDesc: 'ਅਸੀਂ ਪੂਰੇ ਗ੍ਰੇਟਰ ਲੰਡਨ ਵਿੱਚ ਪੇਸ਼ੇਵਰ ਪਲੰਬਿੰਗ ਅਤੇ ਹੀਟਿੰਗ ਸੇਵਾਵਾਂ ਪ੍ਰਦਾਨ ਕਰਦੇ ਹਾਂ',
    centralLondon: 'ਕੇਂਦਰੀ ਲੰਡਨ',
    northLondon: 'ਉੱਤਰੀ ਲੰਡਨ',
    southLondon: 'ਦੱਖਣੀ ਲੰਡਨ',
    eastLondon: 'ਪੂਰਬੀ ਲੰਡਨ',
    westLondon: 'ਪੱਛਮੀ ਲੰਡਨ',
    greaterLondon: 'ਗ੍ਰੇਟਰ ਲੰਡਨ',
    checkCoverage: 'ਸਾਡਾ ਕਵਰੇਜ ਚੈੱਕ ਕਰੋ',
    
    // Final CTA
    finalCtaTitle: 'ਪੇਸ਼ੇਵਰ ਪਲੰਬਿੰਗ ਜਾਂ ਹੀਟਿੰਗ ਸੇਵਾਵਾਂ ਦੀ ਲੋੜ ਹੈ?',
    finalCtaDesc: 'ਲੰਡਨ ਵਿੱਚ ਭਰੋਸੇਮੰਦ, ਪੇਸ਼ੇਵਰ ਸੇਵਾ ਲਈ ਅੱਜ ਹੀ GSJ ਪਲੰਬਿੰਗ ਅਤੇ ਹੀਟਿੰਗ ਨਾਲ ਸੰਪਰਕ ਕਰੋ',
    
    // Footer
    footerDescription: 'ਗੈਸ ਸੇਫ ਰਜਿਸਟਰਡ ਇੰਜੀਨੀਅਰਾਂ ਦੁਆਰਾ ਲੰਡਨ ਵਿੱਚ ਪੇਸ਼ੇਵਰ ਪਲੰਬਿੰਗ ਅਤੇ ਹੀਟਿੰਗ ਸੇਵਾਵਾਂ।',
    quickLinks: 'ਤੇਜ਼ ਲਿੰਕ',
    ourServices: 'ਸਾਡੀਆਂ ਸੇਵਾਵਾਂ',
    contactInfo: 'ਸੰਪਰਕ ਜਾਣਕਾਰੀ',
    locationLondon: 'ਗ੍ਰੇਟਰ ਲੰਡਨ, ਯੂਕੇ',
    followUs: 'ਸਾਡਾ ਪਿੱਛਾ ਕਰੋ',
    allRightsReserved: 'ਸਾਰੇ ਅਧਿਕਾਰ ਸੁਰੱਖਿਤ।',
    footerTagline: 'ਤੁਹਾਡੇ ਭਰੋਸੇਮੰਦ ਪਲੰਬਿੰਗ ਅਤੇ ਹੀਟਿੰਗ ਮਾਹਰ',
    
    // Common
    gasSafeRegistered: 'ਗੈਸ ਸੇਫ ਰਜਿਸਟਰਡ',
    emergencyService: '24/7 ਐਮਰਜੈਂਸੀ ਸੇਵਾ ਉਪਲਬਧ',
    requestQuote: 'ਕੋਟ ਦੀ ਬੇਨਤੀ ਕਰੋ',
    fullyInsuredGuaranteed: 'ਪੂਰੀ ਤਰ੍ਹਾਂ ਬੀਮਾਕ੍ਰਿਤ ਅਤੇ ਗਾਰੰਟੀਸ਼ੁਦਾ',
    yearsExperience: '15+ ਸਾਲਾਂ ਦਾ ਤਜਰਬਾ'
  },
  pl: {
    // Navigation
    home: 'Strona Główna',
    services: 'Usługi',
    about: 'O Nas',
    testimonials: 'Opinie',
    contact: 'Kontakt',
    admin: 'Admin',
    
    // Hero Section
    heroTitle: 'Profesjonalne Usługi Hydrauliczne i Grzewcze w Londynie',
    heroSubtitle: 'Inżynierowie zarejestrowane Gas Safe świadczący niezawodne rozwiązania hydrauliczne i grzewcze w całym Wielkim Londynie. Dostępna całodobowa służba awaryjna.',
    getFreeQuote: 'Otrzymaj Darmową Wycenę',
    callNow: 'Zadzwoń Teraz',
    
    // Services
    servicesTitle: 'Nasze Usługi',
    servicesSubtitle: 'Profesjonalne usługi hydrauliczne i grzewcze dla nieruchomości mieszkalnych i komercyjnych',
    boilerInstallation: 'Instalacja i Naprawa Kotłów',
    boilerDescription: 'Profesjonalne usługi instalacji, naprawy i konserwacji kotłów',
    emergencyPlumbing: 'Hydraulika Awaryjna',
    emergencyDescription: 'Całodobowe awaryjne usługi hydrauliczne dla pilnych napraw',
    commercialGas: 'Komercyjna Inżynieria Gazowa',
    commercialDescription: 'Eksperckie usługi inżynierii gazowej dla firm',
    heatingRadiators: 'Ogrzewanie i Grzejniki',
    heatingDescription: 'Instalacja centralnego ogrzewania i usługi grzejnikowe',
    gasSafetyCertificates: 'Certyfikaty Bezpieczeństwa Gazowego',
    learnMore: 'Dowiedz Się Więcej',
    allServices: 'Wszystkie Usługi',
    
    // Why Choose Us
    whyChooseTitle: 'Dlaczego Wybrać GSJ Hydraulika i Ogrzewanie?',
    whyChooseSubtitle: 'Profesjonalni, niezawodni i zaufani przez klientów w całym Londynie',
    gasSafeCertified: 'Certyfikowani Gas Safe',
    gasSafeDesc: 'Wszyscy nasi inżynierowie są zarejestrowani Gas Safe',
    experienceTitle: '15+ Lat Doświadczenia',
    experienceDesc: 'Bogate doświadczenie w hydraulice i ogrzewaniu',
    emergencyCallouts: 'Całodobowa Służba Awaryjna',
    emergencyDesc: 'Dostępni na wezwania awaryjne o każdej porze',
    fullyInsured: 'Pełne Ubezpieczenie',
    insuredDesc: 'Kompleksowe ubezpieczenie dla spokoju ducha',
    
    // Testimonials
    testimonialsTitle: 'Co Mówią Nasi Klienci',
    testimonialsSubtitle: 'Prawdziwe opinie zadowolonych klientów z całego Londynu',
    readMoreReviews: 'Przeczytaj Więcej Opinii',
    
    // Service Area
    serviceAreaTitle: 'Obsługujemy Cały Londyn',
    serviceAreaDesc: 'Świadczymy profesjonalne usługi hydrauliczne i grzewcze w całym Wielkim Londynie',
    centralLondon: 'Centralny Londyn',
    northLondon: 'Północny Londyn',
    southLondon: 'Południowy Londyn',
    eastLondon: 'Wschodni Londyn',
    westLondon: 'Zachodni Londyn',
    greaterLondon: 'Wielki Londyn',
    checkCoverage: 'Sprawdź Nasz Zasięg',
    
    // Final CTA
    finalCtaTitle: 'Potrzebujesz Profesjonalnych Usług Hydraulicznych lub Grzewczych?',
    finalCtaDesc: 'Skontaktuj się z GSJ Hydraulika i Ogrzewanie już dziś, aby uzyskać niezawodną, profesjonalną obsługę w Londynie',
    
    // Footer
    footerDescription: 'Profesjonalne usługi hydrauliczne i grzewcze w Londynie przez inżynierów zarejestrowanych Gas Safe.',
    quickLinks: 'Szybkie Linki',
    ourServices: 'Nasze Usługi',
    contactInfo: 'Informacje Kontaktowe',
    locationLondon: 'Wielki Londyn, Wielka Brytania',
    followUs: 'Śledź Nas',
    allRightsReserved: 'Wszystkie prawa zastrzeżone.',
    footerTagline: 'Twoi zaufani eksperci od hydrauliki i ogrzewania',
    
    // Common
    gasSafeRegistered: 'Zarejestrowany Gas Safe',
    emergencyService: 'Całodobowa Służba Awaryjna Dostępna',
    requestQuote: 'Poproś o Wycenę',
    fullyInsuredGuaranteed: 'Pełne Ubezpieczenie i Gwarancja',
    yearsExperience: '15+ Lat Doświadczenia'
  },
  ur: {
    // Navigation
    home: 'ہوم',
    services: 'خدمات',
    about: 'ہمارے بارے میں',
    testimonials: 'تجربات',
    contact: 'رابطہ',
    admin: 'ایڈمن',
    
    // Hero Section
    heroTitle: 'لندن میں پیشہ ورانہ پلمبنگ اور ہیٹنگ سروسز',
    heroSubtitle: 'گیس سیف رجسٹرڈ انجینئرز پورے گریٹر لندن میں قابل اعتماد پلمبنگ اور ہیٹنگ حل فراہم کرتے ہیں۔ 24/7 ایمرجنسی سروس دستیاب۔',
    getFreeQuote: 'مفت قیمت حاصل کریں',
    callNow: 'ابھی کال کریں',
    
    // Services
    servicesTitle: 'ہماری خدمات',
    servicesSubtitle: 'رہائشی اور تجارتی املاک کے لیے پیشہ ورانہ پلمبنگ اور ہیٹنگ سروسز',
    boilerInstallation: 'بوائلر انسٹالیشن اور مرمت',
    boilerDescription: 'پیشہ ورانہ بوائلر انسٹالیشن، مرمت، اور دیکھ بھال کی خدمات',
    emergencyPlumbing: 'ایمرجنسی پلمبنگ',
    emergencyDescription: 'فوری مرمت کے لیے 24/7 ایمرجنسی پلمبنگ سروسز',
    commercialGas: 'کمرشل گیس انجینئرنگ',
    commercialDescription: 'کاروبار کے لیے ماہر گیس انجینئرنگ سروسز',
    heatingRadiators: 'ہیٹنگ اور ریڈی ایٹرز',
    heatingDescription: 'مرکزی ہیٹنگ انسٹالیشن اور ریڈی ایٹر سروسز',
    gasSafetyCertificates: 'گیس سیفٹی سرٹیفکیٹس',
    learnMore: 'مزید جانیں',
    allServices: 'تمام خدمات',
    
    // Why Choose Us
    whyChooseTitle: 'GSJ پلمبنگ اور ہیٹنگ کیوں منتخب کریں؟',
    whyChooseSubtitle: 'پیشہ ور، قابل اعتماد، اور لندن بھر کے گاہکوں کا بھروسہ',
    gasSafeCertified: 'گیس سیف سرٹیفائیڈ',
    gasSafeDesc: 'ہمارے تمام انجینئرز گیس سیف رجسٹرڈ ہیں',
    experienceTitle: '15+ سال کا تجربہ',
    experienceDesc: 'پلمبنگ اور ہیٹنگ میں وسیع تجربہ',
    emergencyCallouts: '24/7 ایمرجنسی سروس',
    emergencyDesc: 'کسی بھی وقت ایمرجنسی کالز کے لیے دستیاب',
    fullyInsured: 'مکمل بیمہ شدہ',
    insuredDesc: 'ذہنی سکون کے لیے جامع بیمہ',
    
    // Testimonials
    testimonialsTitle: 'ہمارے گاہک کیا کہتے ہیں',
    testimonialsSubtitle: 'لندن بھر کے مطمئن گاہکوں کے حقیقی جائزے',
    readMoreReviews: 'مزید جائزے پڑھیں',
    
    // Service Area
    serviceAreaTitle: 'پورے لندن کی خدمت',
    serviceAreaDesc: 'ہم پورے گریٹر لندن میں پیشہ ورانہ پلمبنگ اور ہیٹنگ سروسز فراہم کرتے ہیں',
    centralLondon: 'مرکزی لندن',
    northLondon: 'شمالی لندن',
    southLondon: 'جنوبی لندن',
    eastLondon: 'مشرقی لندن',
    westLondon: 'مغربی لندن',
    greaterLondon: 'گریٹر لندن',
    checkCoverage: 'ہماری کوریج چیک کریں',
    
    // Final CTA
    finalCtaTitle: 'پیشہ ورانہ پلمبنگ یا ہیٹنگ سروسز کی ضرورت ہے؟',
    finalCtaDesc: 'لندن میں قابل اعتماد، پیشہ ورانہ سروس کے لیے آج ہی GSJ پلمبنگ اور ہیٹنگ سے رابطہ کریں',
    
    // Footer
    footerDescription: 'گیس سیف رجسٹرڈ انجینئرز کی جانب سے لندن میں پیشہ ورانہ پلمبنگ اور ہیٹنگ سروسز۔',
    quickLinks: 'فوری لنکس',
    ourServices: 'ہماری خدمات',
    contactInfo: 'رابطے کی معلومات',
    locationLondon: 'گریٹر لندن، یوکے',
    followUs: 'ہمیں فالو کریں',
    allRightsReserved: 'تمام حقوق محفوظ ہیں۔',
    footerTagline: 'آپ کے قابل اعتماد پلمبنگ اور ہیٹنگ ماہرین',
    
    // Common
    gasSafeRegistered: 'گیس سیف رجسٹرڈ',
    emergencyService: '24/7 ایمرجنسی سروس دستیاب',
    requestQuote: 'قیمت کی درخواست کریں',
    fullyInsuredGuaranteed: 'مکمل بیمہ شدہ اور ضمانت یافتہ',
    yearsExperience: '15+ سال کا تجربہ'
  },
  ar: {
    // Navigation
    home: 'الرئيسية',
    services: 'الخدمات',
    about: 'من نحن',
    testimonials: 'الشهادات',
    contact: 'اتصل بنا',
    admin: 'المدير',
    
    // Hero Section
    heroTitle: 'خدمات السباكة والتدفئة المهنية في لندن',
    heroSubtitle: 'مهندسون مسجلون في Gas Safe يقدمون حلول السباكة والتدفئة الموثوقة في جميع أنحاء لندن الكبرى. خدمة الطوارئ متاحة 24/7.',
    getFreeQuote: 'احصل على عرض سعر مجاني',
    callNow: 'اتصل الآن',
    
    // Services
    servicesTitle: 'خدماتنا',
    servicesSubtitle: 'خدمات السباكة والتدفئة المهنية للعقارات السكنية والتجارية',
    boilerInstallation: 'تركيب وإصلاح الغلايات',
    boilerDescription: 'خدمات تركيب وإصلاح وصيانة الغلايات المهنية',
    emergencyPlumbing: 'سباكة الطوارئ',
    emergencyDescription: 'خدمات سباكة الطوارئ على مدار الساعة للإصلاحات العاجلة',
    commercialGas: 'هندسة الغاز التجارية',
    commercialDescription: 'خدمات هندسة الغاز الخبيرة للشركات',
    heatingRadiators: 'التدفئة والمشعات',
    heatingDescription: 'تركيب التدفئة المركزية وخدمات المشعات',
    gasSafetyCertificates: 'شهادات سلامة الغاز',
    learnMore: 'اعرف المزيد',
    allServices: 'جميع الخدمات',
    
    // Why Choose Us
    whyChooseTitle: 'لماذا تختار GSJ للسباكة والتدفئة؟',
    whyChooseSubtitle: 'مهني وموثوق وموثوق به من قبل العملاء في جميع أنحاء لندن',
    gasSafeCertified: 'معتمد Gas Safe',
    gasSafeDesc: 'جميع مهندسينا مسجلون في Gas Safe',
    experienceTitle: '15+ سنة من الخبرة',
    experienceDesc: 'خبرة واسعة في السباكة والتدفئة',
    emergencyCallouts: 'خدمة الطوارئ 24/7',
    emergencyDesc: 'متاح لاستدعاءات الطوارئ في أي وقت',
    fullyInsured: 'مؤمن بالكامل',
    insuredDesc: 'تأمين شامل لراحة البال',
    
    // Testimonials
    testimonialsTitle: 'ماذا يقول عملاؤنا',
    testimonialsSubtitle: 'مراجعات حقيقية من عملاء راضين في جميع أنحاء لندن',
    readMoreReviews: 'اقرأ المزيد من المراجعات',
    
    // Service Area
    serviceAreaTitle: 'نخدم جميع أنحاء لندن',
    serviceAreaDesc: 'نقدم خدمات السباكة والتدفئة المهنية في جميع أنحاء لندن الكبرى',
    centralLondon: 'وسط لندن',
    northLondon: 'شمال لندن',
    southLondon: 'جنوب لندن',
    eastLondon: 'شرق لندن',
    westLondon: 'غرب لندن',
    greaterLondon: 'لندن الكبرى',
    checkCoverage: 'تحقق من تغطيتنا',
    
    // Final CTA
    finalCtaTitle: 'تحتاج خدمات السباكة أو التدفئة المهنية؟',
    finalCtaDesc: 'اتصل بـ GSJ للسباكة والتدفئة اليوم للحصول على خدمة موثوقة ومهنية في لندن',
    
    // Footer
    footerDescription: 'خدمات السباكة والتدفئة المهنية في لندن من قبل مهندسين مسجلين في Gas Safe.',
    quickLinks: 'روابط سريعة',
    ourServices: 'خدماتنا',
    contactInfo: 'معلومات الاتصال',
    locationLondon: 'لندن الكبرى، المملكة المتحدة',
    followUs: 'تابعنا',
    allRightsReserved: 'جميع الحقوق محفوظة.',
    footerTagline: 'خبراء السباكة والتدفئة الموثوقون',
    
    // Common
    gasSafeRegistered: 'مسجل في Gas Safe',
    emergencyService: 'خدمة الطوارئ 24/7 متاحة',
    requestQuote: 'طلب عرض سعر',
    fullyInsuredGuaranteed: 'مؤمن بالكامل ومضمون',
    yearsExperience: '15+ سنة من الخبرة'
  }
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key] || translations.en[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};