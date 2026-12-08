import { useEffect, useState } from 'react';
import { BookingModal, BookingDraft, MyBookingsDrawer } from './components/BookingModal';
import { CultureGastronomyBallroom } from './components/CultureGastronomyBallroom';
import { EcoZooAndSpa } from './components/EcoZooAndSpa';
import { Footer } from './components/Footer';
import { HeritageAndServices } from './components/HeritageAndServices';
import { HeroSection } from './components/HeroSection';
import { InteractiveMapSection } from './components/InteractiveMapSection';
import { PhotoGallery } from './components/PhotoGallery';
import { SuitesCatalog } from './components/SuitesCatalog';
import { TopNav } from './components/TopNav';
import { ZoomModal } from './components/ZoomModal';
import { ROOMS } from './data/hotelData';
import { BookingRecord, Currency, Language } from './types';

const BOOKINGS_STORAGE_KEY = 'nawasena_hotel_bookings_v1';
const LANGUAGE_STORAGE_KEY = 'nawasena_hotel_lang_v1';

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === 'fr' || saved === 'id' || saved === 'en') return saved;
    return 'fr';
  });
  const [currency, setCurrency] = useState<Currency>('EUR');

  const [bookings, setBookings] = useState<BookingRecord[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKINGS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as BookingRecord[]) : [];
    } catch {
      return [];
    }
  });

  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingDraft, setBookingDraft] = useState<BookingDraft | null>(null);
  const [myBookingsOpen, setMyBookingsOpen] = useState(false);

  const [zoomState, setZoomState] = useState<{
    src: string | null;
    title: string;
    subtitle?: string;
  }>({ src: null, title: '' });

  useEffect(() => {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
  }, [bookings]);

  const openBookingWithDraft = (draft: BookingDraft) => {
    setBookingDraft(draft);
    setBookingModalOpen(true);
  };

  const handleSaveBooking = (record: BookingRecord) => {
    setBookings((prev) => [record, ...prev]);
  };

  const handleCancelBooking = (id: string) => {
    setBookings((prev) => prev.filter((item) => item.id !== id));
  };

  const handleZoomImage = (src: string, title: string, subtitle?: string) => {
    setZoomState({ src, title, subtitle });
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#141311]">
      <TopNav
        language={language}
        onLanguageChange={setLanguage}
        onOpenBooking={() =>
          openBookingWithDraft({
            category: 'room',
            itemTitle: ROOMS[1].name[language],
            basePriceEur: ROOMS[1].priceEur,
          })
        }
        onOpenMyBookings={() => setMyBookingsOpen(true)}
        bookingsCount={bookings.length}
      />

      <main>
        <HeroSection
          language={language}
          onBookRoom={() =>
            openBookingWithDraft({
              category: 'room',
              itemTitle: ROOMS[1].name[language],
              basePriceEur: ROOMS[1].priceEur,
            })
          }
        />

        <HeritageAndServices language={language} />

        <SuitesCatalog
          language={language}
          currency={currency}
          onCurrencyChange={setCurrency}
          onSelectRoomForBooking={(room) =>
            openBookingWithDraft({
              category: 'room',
              itemTitle: room.name[language],
              basePriceEur: room.priceEur,
            })
          }
          onZoomImage={handleZoomImage}
        />

        <InteractiveMapSection
          language={language}
          currency={currency}
          onBookTour={(tour) =>
            openBookingWithDraft({
              category: 'guide',
              itemTitle: tour.title[language],
              basePriceEur: tour.priceEur,
            })
          }
          onZoomImage={handleZoomImage}
        />

        <CultureGastronomyBallroom
          language={language}
          onZoomImage={handleZoomImage}
          onBookDining={(dish) =>
            openBookingWithDraft({
              category: 'dining',
              itemTitle: dish
                ? `Dégustation · ${dish.name}`
                : language === 'fr'
                  ? 'Menu Dégustation Royal (Rendang, Soto Betawi, Gudeg Jogja, Sate Maranggi)'
                  : language === 'id'
                    ? 'Menu Cicip Kerajaan (Rendang, Soto Betawi, Gudeg Jogja, Sate Maranggi)'
                    : 'Royal Tasting Menu (Rendang, Soto Betawi, Gudeg Jogja, Sate Maranggi)',
              basePriceEur: 75,
            })
          }
          onBookBallroom={(ballroom) =>
            openBookingWithDraft({
              category: 'ballroom',
              itemTitle: ballroom.name[language],
              basePriceEur: 2400,
            })
          }
          onBookEvent={(ev) =>
            openBookingWithDraft({
              category: 'event',
              itemTitle: ev.title[language],
              basePriceEur: 55,
            })
          }
        />

        <EcoZooAndSpa
          language={language}
          onZoomImage={handleZoomImage}
          onBookZoo={(animal) =>
            openBookingWithDraft({
              category: 'zoo',
              itemTitle: animal
                ? `${animal.commonName[language]} — Mini Zoo`
                : language === 'fr'
                  ? 'Visite Éco-Éducative Guidée Mini Zoo (Anoa, Jalak Bali, Kangguru, Komodo)'
                  : language === 'id'
                    ? 'Tur Edukasi Terpandu Mini Zoo (Anoa, Jalak Bali, Kangguru, Komodo)'
                    : 'Guided Mini Zoo Eco-Tour (Anoa, Bali Myna, Kangaroo, Komodo)',
              basePriceEur: 45,
            })
          }
          onBookSpa={(space) =>
            openBookingWithDraft({
              category: 'spa',
              itemTitle: space.name[language],
              basePriceEur: 95,
            })
          }
        />

        <PhotoGallery language={language} onZoomImage={handleZoomImage} />
      </main>

      <Footer language={language} onLanguageChange={setLanguage} />

      <BookingModal
        language={language}
        currency={currency}
        isOpen={bookingModalOpen}
        initialDraft={bookingDraft}
        onClose={() => setBookingModalOpen(false)}
        onSaveBooking={handleSaveBooking}
      />

      <MyBookingsDrawer
        language={language}
        currency={currency}
        isOpen={myBookingsOpen}
        bookings={bookings}
        onClose={() => setMyBookingsOpen(false)}
        onCancelBooking={handleCancelBooking}
      />

      <ZoomModal
        language={language}
        imageSrc={zoomState.src}
        title={zoomState.title}
        subtitle={zoomState.subtitle}
        onClose={() => setZoomState({ src: null, title: '' })}
      />
    </div>
  );
}
