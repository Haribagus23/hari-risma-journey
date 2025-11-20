import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

const translations = {
  en: {
    // Navbar
    home: 'Home',
    story: 'Story',
    gallery: 'Gallery',
    dashboard: 'Dashboard',
    contact: 'Contact',
    
    // Hero
    heroTitle: 'Our Journey Begins',
    heroSubtitle: 'Hari Bagus Setiawan & Risma Sandy Saputri • Since 2024',
    heroButton: 'Explore',
    
    // Story
    storyTitle: 'Our Love Story',
    chapter1Title: 'The First Meeting',
    chapter1Text: 'It all started on a beautiful spring day when our eyes first met. The moment felt like magic, as if the universe had aligned just for us. We talked for hours, discovering shared dreams and laughter that would become the foundation of our journey together.',
    chapter2Title: 'Growing Together',
    chapter2Text: 'As days turned into months, our bond grew stronger. We explored the world together, faced challenges hand in hand, and celebrated every milestone. Each moment taught us more about love, patience, and the beauty of companionship.',
    chapter3Title: 'Forever Begins',
    chapter3Text: 'Now we stand at the beginning of our forever. With hearts full of love and dreams yet to be realized, we embark on this incredible adventure called marriage. Together, we will create a lifetime of beautiful memories.',
    
    // Gallery
    galleryTitle: 'Our Moments',
    gallerySubtitle: 'Capturing the beautiful memories we create together',
    
    // Dashboard
    dashboardTitle: 'Our Future Together',
    bucketListTitle: 'Bucket List',
    bucketListDesc: 'Adventures we dream of sharing',
    goalsTitle: 'Future Goals',
    goalsDesc: 'Building our tomorrow',
    playlistTitle: 'Our Playlist',
    playlistDesc: 'Songs that tell our story',
    loveNotesTitle: 'Love Notes',
    loveNotesDesc: 'Messages from the heart',
    
    // AI Greeting
    morningGreeting: 'Good Morning, Beautiful Souls!',
    afternoonGreeting: 'Good Afternoon, Lovely Couple!',
    eveningGreeting: 'Good Evening, Wonderful Hearts!',
    nightGreeting: 'Good Night, Sweet Dreams!',
    greetingMessage: 'Your love story inspires us every day. May your journey together be filled with endless joy and beautiful moments.',
    
    // Footer
    footerText: 'Made with love for Hari & Risma',
    secretMessage: 'Secret Message',
    secretContent: 'To the world you may be one person, but to one person you are the world. Forever and always.',
    close: 'Close'
  },
  id: {
    // Navbar
    home: 'Beranda',
    story: 'Cerita',
    gallery: 'Galeri',
    dashboard: 'Dasbor',
    contact: 'Kontak',
    
    // Hero
    heroTitle: 'Perjalanan Kita Dimulai',
    heroSubtitle: 'Hari Bagus Setiawan & Risma Sandy Saputri • Sejak 2024',
    heroButton: 'Jelajahi',
    
    // Story
    storyTitle: 'Kisah Cinta Kami',
    chapter1Title: 'Pertemuan Pertama',
    chapter1Text: 'Semuanya dimulai pada hari musim semi yang indah ketika mata kami pertama kali bertemu. Momen itu terasa seperti keajaiban, seolah alam semesta telah bersatu hanya untuk kami. Kami berbicara selama berjam-jam, menemukan impian bersama dan tawa yang akan menjadi fondasi perjalanan kami bersama.',
    chapter2Title: 'Tumbuh Bersama',
    chapter2Text: 'Ketika hari berubah menjadi bulan, ikatan kami semakin kuat. Kami menjelajahi dunia bersama, menghadapi tantangan berdampingan, dan merayakan setiap pencapaian. Setiap momen mengajarkan kami lebih banyak tentang cinta, kesabaran, dan keindahan persahabatan.',
    chapter3Title: 'Selamanya Dimulai',
    chapter3Text: 'Kini kami berdiri di awal keabadian kami. Dengan hati penuh cinta dan impian yang belum terwujud, kami memulai petualangan luar biasa yang disebut pernikahan. Bersama, kami akan menciptakan kenangan indah seumur hidup.',
    
    // Gallery
    galleryTitle: 'Momen Kami',
    gallerySubtitle: 'Mengabadikan kenangan indah yang kami ciptakan bersama',
    
    // Dashboard
    dashboardTitle: 'Masa Depan Kami Bersama',
    bucketListTitle: 'Daftar Impian',
    bucketListDesc: 'Petualangan yang kami impikan bersama',
    goalsTitle: 'Tujuan Masa Depan',
    goalsDesc: 'Membangun masa depan kami',
    playlistTitle: 'Daftar Putar Kami',
    playlistDesc: 'Lagu yang menceritakan kisah kami',
    loveNotesTitle: 'Catatan Cinta',
    loveNotesDesc: 'Pesan dari hati',
    
    // AI Greeting
    morningGreeting: 'Selamat Pagi, Jiwa yang Indah!',
    afternoonGreeting: 'Selamat Siang, Pasangan Tercinta!',
    eveningGreeting: 'Selamat Sore, Hati yang Indah!',
    nightGreeting: 'Selamat Malam, Mimpi Indah!',
    greetingMessage: 'Kisah cinta kalian menginspirasi kami setiap hari. Semoga perjalanan kalian bersama dipenuhi dengan kebahagiaan tanpa batas dan momen-momen indah.',
    
    // Footer
    footerText: 'Dibuat dengan cinta untuk Hari & Risma',
    secretMessage: 'Pesan Rahasia',
    secretContent: 'Bagi dunia kamu mungkin satu orang, tetapi bagi satu orang kamu adalah dunia. Selamanya dan selalu.',
    close: 'Tutup'
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');

  useEffect(() => {
    // Auto-detect browser language
    const browserLang = navigator.language || navigator.userLanguage;
    if (browserLang.startsWith('id')) {
      setLanguage('id');
    }
  }, []);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'id' : 'en');
  };

  const t = (key) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};