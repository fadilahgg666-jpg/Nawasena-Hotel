import { Language } from '../types';

export const TRANSLATIONS: Record<
  Language,
  {
    brand: string;
    nav: {
      suites: string;
      gastronomy: string;
      cultureZoo: string;
      location: string;
      gallery: string;
      book: string;
      myBookings: string;
    };
    hero: {
      kicker: string;
      title: string;
      subtitle: string;
      ctaBookRoom: string;
      ctaExploreSuites: string;
      ctaEventsArts: string;
      ctaLocation: string;
      showcaseLabel: string;
    };
    heritage: {
      kicker: string;
      title: string;
      lead: string;
      visionTitle: string;
      visionBody: string;
      francophoneTitle: string;
      francophoneBody: string;
      servicesTitle: string;
      services: { title: string; detail: string }[];
      policiesTitle: string;
      policies: { title: string; detail: string }[];
      contactTitle: string;
      address: string;
      phone: string;
      email: string;
      hours: string;
    };
    location: {
      kicker: string;
      title: string;
      subtitle: string;
      filterAll: string;
      filterCulture: string;
      filterShopping: string;
      filterTransit: string;
      filterAccess: string;
      gpsLabel: string;
      gpsButton: string;
      gpsActive: string;
      originLabel: string;
      origins: { id: string; label: string; timeNote: string }[];
      openGoogleMaps: string;
      tourTitle: string;
      tourSubtitle: string;
      bookGuide: string;
    };
    suites: {
      kicker: string;
      title: string;
      subtitle: string;
      perNight: string;
      area: string;
      guests: string;
      virtualTour: string;
      bookSuite: string;
      virtualTourTitle: string;
      close: string;
    };
    culture: {
      kicker: string;
      title: string;
      subtitle: string;
      eventsTitle: string;
      reservePass: string;
      gastronomyTitle: string;
      gastronomySubtitle: string;
      tastingSchedule: string;
      zoomHint: string;
      bookTable: string;
      ballroomTitle: string;
      ballroomSubtitle: string;
      banquetCap: string;
      theaterCap: string;
      requestBallroom: string;
    };
    zooSpa: {
      kicker: string;
      title: string;
      subtitle: string;
      zooTitle: string;
      zooSubtitle: string;
      bookZooTour: string;
      spaTitle: string;
      spaSubtitle: string;
      bookSpa: string;
      ecoFactLabel: string;
    };
    gallery: {
      kicker: string;
      title: string;
      subtitle: string;
      filters: {
        all: string;
        suites: string;
        gastronomy: string;
        zoo: string;
        events: string;
        wellness: string;
      };
    };
    booking: {
      modalTitle: string;
      categoryLabels: {
        room: string;
        spa: string;
        ballroom: string;
        zoo: string;
        dining: string;
        guide: string;
        event: string;
      };
      guestName: string;
      guestEmail: string;
      guestPhone: string;
      checkIn: string;
      checkOut: string;
      date: string;
      guestsCount: string;
      selectPackage: string;
      optionsLabel: string;
      addons: { id: string; label: string; priceEur: number }[];
      specialRequests: string;
      specialRequestsPlaceholder: string;
      nightsLabel: string;
      estimatedTotal: string;
      taxesIncluded: string;
      submitBooking: string;
      confirmedTitle: string;
      confirmedDesc: string;
      referenceLabel: string;
      done: string;
      myBookingsTitle: string;
      noBookings: string;
      cancelBooking: string;
    };
    zoom: {
      title: string;
      zoomIn: string;
      zoomOut: string;
      reset: string;
      dragHint: string;
    };
    footer: {
      tagline: string;
      rights: string;
      privacy: string;
      terms: string;
    };
  }
> = {
  fr: {
    brand: 'Nawasena Hotel',
    nav: {
      suites: 'Suites',
      gastronomy: 'Gastronomie',
      cultureZoo: 'Culture & Zoo',
      location: 'Localisation',
      gallery: 'Galerie',
      book: 'Réserver',
      myBookings: 'Séjours',
    },
    hero: {
      kicker: 'Palace 5 Étoiles · Cœur de Jakarta · Proche IFI & Monas',
      title: 'La majesté dorée de l’hospitalité indonésienne',
      subtitle:
        'Un sanctuaire d’élégance suprême face au monument national Monas, pensé pour les voyageurs internationaux et francophones en quête de sérénité royale.',
      ctaBookRoom: 'Réservation de chambre',
      ctaExploreSuites: 'Découvrir les suites',
      ctaEventsArts: 'Événements & Arts',
      ctaLocation: 'Localisation',
      showcaseLabel: 'Perspective du Palace',
    },
    heritage: {
      kicker: 'Maison Nawasena',
      title: 'Histoire, rayonnement & art de recevoir à Jakarta',
      lead:
        'Inspiré par l’âge d’or des cours javanaises et le raffinement architectural parisien, Nawasena Hotel unit la noblesse du marbre crème, les feuilles d’or royal et une hospitalité cousue main.',
      visionTitle: 'Notre Vision Architecturale',
      visionBody:
        'Chaque salon, galerie et suite a été conçu comme une œuvre vivante : boiseries sculptées à la main, lustres en cristal doré et vues dégagées sur les jardins présidentiels et le Monas.',
      francophoneTitle: 'Situation Privilégiée Francophone',
      francophoneBody:
        'À 4 minutes à pied de l’Institut Français d’Indonésie (IFI Thamrin) et à 5 minutes de Plaza Indonesia et Grand Indonesia, avec conciergerie bilingue français-indonésien-anglais disponible à toute heure.',
      servicesTitle: 'Services 5 Étoiles Inclus',
      services: [
        {
          title: 'Service d’étage & Majordome 24/7',
          detail: 'Majordome dédié pour nos suites et service gastronomique en chambre à toute heure.',
        },
        {
          title: 'Conciergerie Francophone Dédiée',
          detail: 'Accueil personnalisé, billetterie culturelle, réservations privées et assistance diplomatique.',
        },
        {
          title: 'Valet Parking & Héliport Privé',
          detail: 'Parking souterrain sécurisé avec voiturier 24h/24 et aire d’atterrissage héliport sur le toit.',
        },
        {
          title: 'Spa Royal & Bien-être',
          detail: 'Bassin de vitalité doré, studio Pilates réformateur, pavillon de yoga et salle cardio.',
        },
      ],
      policiesTitle: 'Politiques de Réservation & Hospitalité',
      policies: [
        {
          title: 'Arrivée & Départ Flexibles',
          detail: 'Enregistrement à partir de 14h00 et départ jusqu’à 12h00 (départ tardif offert selon disponibilité pour les Suites).',
        },
        {
          title: 'Annulation Sans Frais 48h',
          detail: 'Modification ou annulation gratuite jusqu’à 48 heures avant la date d’arrivée pour toutes les réservations directes.',
        },
        {
          title: 'Transfert VIP & Protocole',
          detail: 'Accueil dès la passerelle de l’aéroport Soekarno-Hatta (CGK) en berline de prestige ou hélicoptère privé.',
        },
      ],
      contactTitle: 'Coordonnées & Réseaux',
      address: 'Jalan M.H. Thamrin Kav. 18, Jakarta Pusat 10350, Indonésie',
      phone: '+62 21 5098 8800',
      email: 'concierge@nawasenahotel.com',
      hours: 'Réception & Conciergerie ouvertes 24h/24, 7j/7',
    },
    location: {
      kicker: 'Localisation & Périples Culturels',
      title: 'Carte interactive GPS & Accès stratégiques',
      subtitle:
        'Visualisez votre itinéraire en temps réel depuis l’aéroport, le métro MRT Bundaran HI, l’IFI ou les grands centres commerciaux jusqu’à notre porte cochère.',
      filterAll: 'Tous les points',
      filterCulture: 'IFI & Culture',
      filterShopping: 'Centres Commerciaux',
      filterTransit: 'MRT, Bus & Taxis',
      filterAccess: 'Héliport & Valet',
      gpsLabel: 'Position GPS simulée',
      gpsButton: 'Activer mon itinéraire GPS',
      gpsActive: 'Itinéraire GPS tracé',
      originLabel: 'Point de départ',
      origins: [
        { id: 'ifi', label: 'IFI Jakarta (Thamrin)', timeNote: '4 min à pied · 350 m' },
        { id: 'mrt', label: 'Station MRT Bundaran HI', timeNote: '3 min à pied · 280 m' },
        { id: 'mall', label: 'Grand Indonesia & Plaza Indonesia', timeNote: '5 min · 450 m' },
        { id: 'cgk', label: 'Aéroport International CGK', timeNote: '35 min en berline · 12 min héliport' },
      ],
      openGoogleMaps: 'Ouvrir dans Google Maps',
      tourTitle: 'Service de Guide Touristique Privé (Tour Guide)',
      tourSubtitle:
        'Nos guides historiens et conférenciers francophones accompagnent nos hôtes lors de périples sur mesure au cœur du patrimoine javanais et colonial.',
      bookGuide: 'Réserver ce guide privé',
    },
    suites: {
      kicker: 'Chambres & Suites Royales',
      title: 'Une progression tarifaire transparente et équilibrée',
      subtitle:
        'Chaque catégorie offre une vue panoramique vers le monument Monas, une literie d’exception et l’accès privilégié aux jardins et espaces de bien-être.',
      perNight: '/ nuit',
      area: 'Surface',
      guests: 'Hôtes',
      virtualTour: 'Visite virtuelle 360°',
      bookSuite: 'Réserver cette catégorie',
      virtualTourTitle: 'Inspection panoramique & Architecture intérieure',
      close: 'Fermer',
    },
    culture: {
      kicker: 'Arts, Gastronomie & Réceptions',
      title: 'Programmation culturelle, haute cuisine & Ballrooms',
      subtitle:
        'Le palace vit au rythme des expositions annuelles d’artistes indonésiens, des dégustations hebdomadaires de nos chefs et des grands galas.',
      eventsTitle: 'Expositions & Spectacles Annuels',
      reservePass: 'Réserver un accès VIP',
      gastronomyTitle: 'Restoran Nawasena · Dégustation Hebdomadaire',
      gastronomySubtitle:
        'Chaque vendredi et samedi soir, nos chefs invités réinterprètent quatre chefs-d’œuvre du patrimoine culinaire indonésien. Cliquez sur un plat pour inspecter ses textures en zoom haute définition.',
      tastingSchedule: 'Tous les vendredis & samedis · 19h00 – 22h30',
      zoomHint: 'Zoom haute définition',
      bookTable: 'Réserver une table de dégustation',
      ballroomTitle: 'Location de Ballrooms & Salons d’Honneur',
      ballroomSubtitle:
        'Quatre espaces modulables dotés d’équipements acoustiques et scénographiques de pointe pour mariages royaux, sommets internationaux et banquets.',
      banquetCap: 'Banquet',
      theaterCap: 'Conférence',
      requestBallroom: 'Demander une privatisation',
    },
    zooSpa: {
      kicker: 'Éko-Éducation & Sérénité',
      title: 'Mini Zoo conservatoire & Sanctuaire Spa Royal',
      subtitle:
        'Une parenthèse rare au cœur de la capitale : observez quatre espèces emblématiques dans des habitats botaniques dédiés et ressourcez-vous au Spa Nawasena.',
      zooTitle: 'Mini Zoo · Faune & Éko-Éducation',
      zooSubtitle:
        'Visites guidées quotidiennes animées par nos soigneurs et biologistes pour sensibiliser petits et grands à la préservation de la faune archipélagique.',
      bookZooTour: 'Réserver une visite guidée du Mini Zoo',
      spaTitle: 'Spa, Yoga, Pilates & Remise en Forme',
      spaSubtitle:
        'Des rituels ancestraux javanais aux studios Pilates et Yoga baignés de lumière dorée.',
      bookSpa: 'Réserver un soin ou une séance',
      ecoFactLabel: 'Note éco-éducative',
    },
    gallery: {
      kicker: 'Galerie Médias Authentique',
      title: 'L’architecture dorée et les instants du Palace',
      subtitle:
        'Toutes nos photographies sont présentées dans leur cadrage et leur lumière d’origine, fidèles à la réalité de Nawasena Hotel.',
      filters: {
        all: 'Tout afficher',
        suites: 'Suites & Palace',
        gastronomy: 'Gastronomie',
        zoo: 'Mini Zoo',
        events: 'Arts & Ballrooms',
        wellness: 'Spa & Guides',
      },
    },
    booking: {
      modalTitle: 'Réservation Directe Nawasena',
      categoryLabels: {
        room: 'Chambre ou Suite',
        spa: 'Spa & Bien-être',
        ballroom: 'Privatisation Ballroom',
        zoo: 'Visite Mini Zoo',
        dining: 'Dégustation Gastronomique',
        guide: 'Guide Touristique Privé',
        event: 'Expositions & Spectacles',
      },
      guestName: 'Nom complet',
      guestEmail: 'Adresse e-mail',
      guestPhone: 'Téléphone / WhatsApp',
      checkIn: 'Date d’arrivée',
      checkOut: 'Date de départ',
      date: 'Date souhaitée',
      guestsCount: 'Nombre de personnes',
      selectPackage: 'Prestation sélectionnée',
      optionsLabel: 'Privilèges & Options sur mesure',
      addons: [
        { id: 'transfer', label: 'Transfert VIP Aéroport CGK en Berline', priceEur: 65 },
        { id: 'breakfast', label: 'Petit-déjeuner Royal Champagne & Indonésien', priceEur: 38 },
        { id: 'spa-duo', label: 'Accès Bassin Vitalité & Rituel Relaxant (60 min)', priceEur: 95 },
        { id: 'guide-ifi', label: 'Accueil & Accompagnement Francophone 4h', priceEur: 110 },
      ],
      specialRequests: 'Demandes particulières (allergies, étage élevé, berceau, protocole)',
      specialRequestsPlaceholder: 'Ex. : Vue directe sur Monas, menu sans gluten, accueil en français...',
      nightsLabel: 'nuits',
      estimatedTotal: 'Total estimé (taxes incluses)',
      taxesIncluded: 'TVA 11% et frais de service 10% inclus · Annulation gratuite 48h',
      submitBooking: 'Confirmer la réservation',
      confirmedTitle: 'Réservation enregistrée avec succès',
      confirmedDesc:
        'Votre demande prioritaire a été transmise à notre Conciergerie Royale. Vous pouvez la consulter ou la gérer à tout moment dans vos séjours.',
      referenceLabel: 'Référence de dossier',
      done: 'Terminer',
      myBookingsTitle: 'Mes Réservations & Séjours',
      noBookings: 'Aucune réservation enregistrée pour le moment.',
      cancelBooking: 'Annuler ce dossier',
    },
    zoom: {
      title: 'Inspection Haute Définition',
      zoomIn: 'Zoom +',
      zoomOut: 'Zoom -',
      reset: 'Réinitialiser',
      dragHint: 'Cliquez ou faites glisser l’image pour explorer chaque détail authentique',
    },
    footer: {
      tagline: 'Palace 5 Étoiles · Élégance Dorée & Art de Vivre à Jakarta',
      rights: '© 2026 Nawasena Hotel Jakarta. Tous droits réservés.',
      privacy: 'Politique de confidentialité',
      terms: 'Conditions de séjour',
    },
  },
  id: {
    brand: 'Nawasena Hotel',
    nav: {
      suites: 'Suite',
      gastronomy: 'Kuliner',
      cultureZoo: 'Budaya & Zoo',
      location: 'Lokasi',
      gallery: 'Galeri',
      book: 'Pesan',
      myBookings: 'Pesanan',
    },
    hero: {
      kicker: 'Istana Bintang 5 · Jantung Jakarta · Dekat IFI & Monas',
      title: 'Kemegahan emas keramahan Nusantara',
      subtitle:
        'Suaka keanggunan tertinggi di hadapan Monumen Nasional, dirancang khusus bagi tamu internasional dan penutur bahasa Prancis yang mendambakan ketenangan mewah.',
      ctaBookRoom: 'Pesan Kamar',
      ctaExploreSuites: 'Jelajahi Suite',
      ctaEventsArts: 'Acara & Seni',
      ctaLocation: 'Lokasi',
      showcaseLabel: 'Perspektif Istana',
    },
    heritage: {
      kicker: 'Rumah Nawasena',
      title: 'Sejarah, visi & seni menjamu tamu di Jakarta',
      lead:
        'Terinspirasi oleh masa keemasan keraton Jawa dan keanggunan arsitektur klasik, Nawasena Hotel memadukan marmer krem, aksen emas kerajaan, dan pelayanan berkelas dunia.',
      visionTitle: 'Visi Arsitektur Kami',
      visionBody:
        'Setiap ruang dirancang sebagai karya seni hidup: ukiran kayu tangan, lampu gantung kristal emas, dan panorama langsung ke taman Monas.',
      francophoneTitle: 'Lokasi Strategis untuk Tamu Internasional',
      francophoneBody:
        'Hanya 4 menit berjalan kaki ke Institut Français d’Indonésie (IFI Thamrin) dan 5 menit ke Plaza Indonesia serta Grand Indonesia, didukung concierge berbahasa Prancis, Indonesia, dan Inggris 24 jam.',
      servicesTitle: 'Layanan Bintang 5 Termasuk',
      services: [
        {
          title: 'Layanan Kamar & Butler 24/7',
          detail: 'Butler pribadi untuk tamu suite serta santapan gourmet di kamar kapan saja.',
        },
        {
          title: 'Concierge Multibahasa (FR/ID/EN)',
          detail: 'Penyambutan personal, tiket pertunjukan budaya, dan bantuan tamu diplomatik.',
        },
        {
          title: 'Valet Parking & Helipad Pribadi',
          detail: 'Parkir bawah tanah berkeamanan tinggi 24 jam serta landasan helipad di atap gedung.',
        },
        {
          title: 'Spa Kerajaan & Kebugaran',
          detail: 'Kolam vitalitas mozaik emas, studio Pilates reformer, paviliun yoga, dan gym.',
        },
      ],
      policiesTitle: 'Kebijakan Pemesanan & Pembatalan',
      policies: [
        {
          title: 'Check-in & Check-out Fleksibel',
          detail: 'Check-in mulai pukul 14.00 WIB dan check-out hingga 12.00 WIB.',
        },
        {
          title: 'Pembatalan Gratis 48 Jam',
          detail: 'Perubahan jadwal atau pembatalan tanpa biaya hingga 48 jam sebelum tanggal kedatangan.',
        },
        {
          title: 'Antar-Jemput VIP Bandara',
          detail: 'Penjemputan eksklusif dari Bandara Soekarno-Hatta (CGK) dengan sedan mewah atau helikopter.',
        },
      ],
      contactTitle: 'Kontak & Media Sosial',
      address: 'Jalan M.H. Thamrin Kav. 18, Jakarta Pusat 10350, Indonesia',
      phone: '+62 21 5098 8800',
      email: 'concierge@nawasenahotel.com',
      hours: 'Resepsionis & Concierge buka 24 jam setiap hari',
    },
    location: {
      kicker: 'Lokasi & Wisata Budaya',
      title: 'Peta interaktif GPS & Akses strategis',
      subtitle:
        'Pantau rute tercepat dari Bandara CGK, Stasiun MRT Bundaran HI, IFI, hingga pusat perbelanjaan mewah menuju lobi utama kami.',
      filterAll: 'Semua titik',
      filterCulture: 'IFI & Budaya',
      filterShopping: 'Pusat Belanja',
      filterTransit: 'MRT, Bus & Taksi',
      filterAccess: 'Helipad & Valet',
      gpsLabel: 'Simulasi GPS aktif',
      gpsButton: 'Hitung rute GPS saya',
      gpsActive: 'Rute GPS ditampilkan',
      originLabel: 'Titik keberangkatan',
      origins: [
        { id: 'ifi', label: 'IFI Jakarta (Thamrin)', timeNote: '4 menit jalan kaki · 350 m' },
        { id: 'mrt', label: 'Stasiun MRT Bundaran HI', timeNote: '3 menit jalan kaki · 280 m' },
        { id: 'mall', label: 'Grand Indonesia & Plaza Indonesia', timeNote: '5 menit · 450 m' },
        { id: 'cgk', label: 'Bandara Internasional CGK', timeNote: '35 menit mobil · 12 menit helipad' },
      ],
      openGoogleMaps: 'Buka di Google Maps',
      tourTitle: 'Layanan Pemandu Wisata Pribadi (Tour Guide)',
      tourSubtitle:
        'Pemandu sejarawan kami siap mendampingi Anda menjelajahi warisan budaya Jakarta dan kerajinan keraton.',
      bookGuide: 'Pesan pemandu pribadi',
    },
    suites: {
      kicker: 'Kamar & Suite Kerajaan',
      title: 'Tarif harmonis dan transparan di setiap kategori',
      subtitle:
        'Setiap kamar menawarkan pemandangan Monas, kenyamanan premium, dan akses ke fasilitas kebugaran eksklusif.',
      perNight: '/ malam',
      area: 'Luas',
      guests: 'Tamu',
      virtualTour: 'Tur virtual 360°',
      bookSuite: 'Pesan kategori ini',
      virtualTourTitle: 'Tinjauan panorama & Arsitektur ruang',
      close: 'Tutup',
    },
    culture: {
      kicker: 'Seni, Gastronomi & Ballroom',
      title: 'Agenda budaya tahunan, kuliner & Ballroom',
      subtitle:
        'Nikmati pameran seni seniman ternama Indonesia, acara cicip kuliner mingguan, serta ruang perjamuan megah.',
      eventsTitle: 'Pameran & Pertunjukan Tahunan',
      reservePass: 'Pesan tiket VIP',
      gastronomyTitle: 'Restoran Nawasena · Cicip Kuliner Mingguan',
      gastronomySubtitle:
        'Setiap Jumat dan Sabtu malam, chef tamu internasional menyajikan mahakarya kuliner Nusantara. Klik hidangan untuk memperbesar foto asli beresolusi tinggi.',
      tastingSchedule: 'Setiap Jumat & Sabtu · 19.00 – 22.30 WIB',
      zoomHint: 'Perbesar detail',
      bookTable: 'Pesan meja cicip kuliner',
      ballroomTitle: 'Penyewaan Ballroom & Ruang Konferensi',
      ballroomSubtitle:
        'Empat ruang megah untuk pernikahan VIP, gala kerajaan, dan konferensi internasional.',
      banquetCap: 'Perjamuan',
      theaterCap: 'Konferensi',
      requestBallroom: 'Ajukan penyewaan ballroom',
    },
    zooSpa: {
      kicker: 'Eko-Edukasi & Ketenangan',
      title: 'Mini Zoo konservasi & Suaka Spa Kerajaan',
      subtitle:
        'Pengalaman unik di pusat kota: kenali satwa langka dalam habitat tropis yang terawat dan pulihkan energi di Spa Nawasena.',
      zooTitle: 'Mini Zoo · Fauna & Eko-Edukasi',
      zooSubtitle:
        'Tur edukatif harian bersama kurator satwa kami untuk mengenal Anoa, Jalak Bali, Kangguru, dan Komodo.',
      bookZooTour: 'Pesan tur edukasi Mini Zoo',
      spaTitle: 'Spa, Yoga, Pilates & Kebugaran',
      spaSubtitle:
        'Perawatan tradisional keraton Jawa, studio Pilates, dan paviliun yoga bernuansa emas.',
      bookSpa: 'Pesan sesi spa atau kebugaran',
      ecoFactLabel: 'Catatan eko-edukasi',
    },
    gallery: {
      kicker: 'Galeri Foto Autentik',
      title: 'Arsitektur emas dan momen di Nawasena',
      subtitle:
        'Seluruh foto ditampilkan apa adanya tanpa pemotongan paksa maupun filter tambahan.',
      filters: {
        all: 'Semua',
        suites: 'Suite & Istana',
        gastronomy: 'Kuliner',
        zoo: 'Mini Zoo',
        events: 'Seni & Ballroom',
        wellness: 'Spa & Pemandu',
      },
    },
    booking: {
      modalTitle: 'Pemesanan Langsung Nawasena',
      categoryLabels: {
        room: 'Kamar atau Suite',
        spa: 'Spa & Kebugaran',
        ballroom: 'Penyewaan Ballroom',
        zoo: 'Tur Mini Zoo',
        dining: 'Meja Cicip Kuliner',
        guide: 'Pemandu Wisata Pribadi',
        event: 'Pameran & Pertunjukan',
      },
      guestName: 'Nama lengkap',
      guestEmail: 'Alamat email',
      guestPhone: 'Nomor telepon / WhatsApp',
      checkIn: 'Tanggal check-in',
      checkOut: 'Tanggal check-out',
      date: 'Tanggal pilihan',
      guestsCount: 'Jumlah tamu',
      selectPackage: 'Pilihan layanan',
      optionsLabel: 'Layanan Tambahan Eksklusif',
      addons: [
        { id: 'transfer', label: 'Antar-Jemput VIP Bandara CGK (Sedan)', priceEur: 65 },
        { id: 'breakfast', label: 'Sarapan Royal Champagne & Nusantara', priceEur: 38 },
        { id: 'spa-duo', label: 'Akses Kolam Vitalitas & Pijat (60 mnt)', priceEur: 95 },
        { id: 'guide-ifi', label: 'Pendampingan Pemandu Berbahasa Prancis 4 jam', priceEur: 110 },
      ],
      specialRequests: 'Permintaan khusus (alergi, lantai atas, ranjang bayi)',
      specialRequestsPlaceholder: 'Contoh: Pemandangan langsung Monas, menu bebas gluten...',
      nightsLabel: 'malam',
      estimatedTotal: 'Estimasi total (termasuk pajak)',
      taxesIncluded: 'Termasuk PPN 11% & biaya layanan 10% · Pembatalan gratis 48 jam',
      submitBooking: 'Konfirmasi Pemesanan',
      confirmedTitle: 'Pemesanan berhasil dicatat',
      confirmedDesc:
        'Permintaan prioritas Anda telah diterima oleh tim Concierge kami. Anda dapat melihat atau mengelola pesanan kapan saja.',
      referenceLabel: 'Nomor referensi',
      done: 'Selesai',
      myBookingsTitle: 'Daftar Pemesanan Saya',
      noBookings: 'Belum ada pemesanan yang tersimpan.',
      cancelBooking: 'Batalkan pesanan',
    },
    zoom: {
      title: 'Inspeksi Resolusi Tinggi',
      zoomIn: 'Perbesar +',
      zoomOut: 'Perkecil -',
      reset: 'Atur ulang',
      dragHint: 'Klik atau seret gambar untuk melihat detail tekstur asli',
    },
    footer: {
      tagline: 'Hotel Bintang 5 · Kemewahan Emas & Keramahan Jakarta',
      rights: '© 2026 Nawasena Hotel Jakarta. Hak cipta dilindungi.',
      privacy: 'Kebijakan privasi',
      terms: 'Syarat & ketentuan',
    },
  },
  en: {
    brand: 'Nawasena Hotel',
    nav: {
      suites: 'Suites',
      gastronomy: 'Gastronomy',
      cultureZoo: 'Culture & Zoo',
      location: 'Location',
      gallery: 'Gallery',
      book: 'Reserve',
      myBookings: 'Stays',
    },
    hero: {
      kicker: '5-Star Palace · Central Jakarta · Steps from IFI & Monas',
      title: 'The golden majesty of Indonesian hospitality',
      subtitle:
        'A sanctuary of supreme elegance facing the National Monument, crafted for international and Francophone travelers seeking royal serenity.',
      ctaBookRoom: 'Room Reservation',
      ctaExploreSuites: 'Discover Suites',
      ctaEventsArts: 'Events & Arts',
      ctaLocation: 'Location',
      showcaseLabel: 'Palace Perspective',
    },
    heritage: {
      kicker: 'Maison Nawasena',
      title: 'Heritage, vision & the art of hosting in Jakarta',
      lead:
        'Inspired by classical Javanese courts and timeless palatial refinement, Nawasena Hotel blends warm cream marble, royal gold leaf, and bespoke 24/7 hospitality.',
      visionTitle: 'Our Architectural Vision',
      visionBody:
        'Every salon, gallery, and suite is conceived as a living work of art: hand-carved timber, crystal chandeliers, and panoramic skyline views toward Monas.',
      francophoneTitle: 'Strategic Location for Francophone Guests',
      francophoneBody:
        'Just a 4-minute walk from the Institut Français d’Indonésie (IFI Thamrin) and 5 minutes from Plaza Indonesia and Grand Indonesia, supported by fluent French, Indonesian, and English concierges.',
      servicesTitle: '5-Star Services Included',
      services: [
        {
          title: '24/7 Room Service & Butler',
          detail: 'Dedicated suite butlers and fine dining served in-room around the clock.',
        },
        {
          title: 'Dedicated Multilingual Concierge',
          detail: 'Tailored itinerary curation, cultural tickets, and diplomatic protocol assistance.',
        },
        {
          title: 'Secured Valet & Private Helipad',
          detail: '24-hour underground valet parking and private rooftop helipad access.',
        },
        {
          title: 'Royal Spa & Wellness',
          detail: 'Golden mosaic vitality pool, reformer Pilates studio, yoga hall, and cardio gym.',
        },
      ],
      policiesTitle: 'Reservation & Cancellation Policies',
      policies: [
        {
          title: 'Flexible Check-in & Check-out',
          detail: 'Check-in from 14:00 and check-out until 12:00 (complimentary late check-out subject to suite availability).',
        },
        {
          title: '48-Hour Free Cancellation',
          detail: 'Modify or cancel free of charge up to 48 hours prior to arrival for all direct bookings.',
        },
        {
          title: 'VIP Airport Transfer',
          detail: 'Meet-and-greet from Soekarno-Hatta International Airport (CGK) via luxury sedan or private helicopter.',
        },
      ],
      contactTitle: 'Contact & Social Channels',
      address: 'Jalan M.H. Thamrin Kav. 18, Central Jakarta 10350, Indonesia',
      phone: '+62 21 5098 8800',
      email: 'concierge@nawasenahotel.com',
      hours: 'Reception & Concierge open 24/7',
    },
    location: {
      kicker: 'Interactive Location & Cultural Tours',
      title: 'Live GPS Map & Strategic Access',
      subtitle:
        'Explore tailored routes connecting Soekarno-Hatta Airport, MRT Bundaran HI, IFI Thamrin, luxury malls, our private helipad, and underground valet.',
      filterAll: 'All landmarks',
      filterCulture: 'IFI & Culture',
      filterShopping: 'Luxury Malls',
      filterTransit: 'MRT, Bus & Taxi',
      filterAccess: 'Helipad & Valet',
      gpsLabel: 'Simulated GPS guidance',
      gpsButton: 'Calculate my GPS route',
      gpsActive: 'GPS route highlighted',
      originLabel: 'Starting point',
      origins: [
        { id: 'ifi', label: 'IFI Jakarta (Thamrin)', timeNote: '4 min walk · 350 m' },
        { id: 'mrt', label: 'Bundaran HI MRT Station', timeNote: '3 min walk · 280 m' },
        { id: 'mall', label: 'Grand Indonesia & Plaza Indonesia', timeNote: '5 min · 450 m' },
        { id: 'cgk', label: 'Soekarno-Hatta Airport (CGK)', timeNote: '35 min sedan · 12 min helipad' },
      ],
      openGoogleMaps: 'Open in Google Maps',
      tourTitle: 'Dedicated Private Tour Guide Service',
      tourSubtitle:
        'Our historian and Francophone cultural guides lead private excursions through Jakarta’s museums, heritage quarters, and royal craft workshops.',
      bookGuide: 'Reserve private guide',
    },
    suites: {
      kicker: 'Royal Rooms & Suites',
      title: 'Harmonized, transparent nightly rates',
      subtitle:
        'Every category offers unobstructed Monas skyline vistas, bespoke furnishings, and full access to our botanical gardens and wellness sanctuary.',
      perNight: '/ night',
      area: 'Area',
      guests: 'Guests',
      virtualTour: '360° Virtual Tour',
      bookSuite: 'Reserve this category',
      virtualTourTitle: 'Panoramic inspection & Interior architecture',
      close: 'Close',
    },
    culture: {
      kicker: 'Arts, Gastronomy & Ballrooms',
      title: 'Annual exhibitions, fine dining & Grand Ballrooms',
      subtitle:
        'Experience curated exhibitions by acclaimed Indonesian artists, weekly chef tasting sessions, and prestigious gala venues.',
      eventsTitle: 'Annual Exhibitions & Performances',
      reservePass: 'Reserve VIP Pass',
      gastronomyTitle: 'Restoran Nawasena · Weekly Tasting',
      gastronomySubtitle:
        'Every Friday and Saturday evening, guest chefs reinterpret four pillars of Indonesian heritage cuisine. Click any dish to zoom in and inspect its authentic textures.',
      tastingSchedule: 'Every Friday & Saturday · 19:00 – 22:30',
      zoomHint: 'High-res zoom in',
      bookTable: 'Reserve tasting table',
      ballroomTitle: 'Ballroom & Executive Salon Rentals',
      ballroomSubtitle:
        'Four signature venues equipped with bespoke acoustics and lighting for VIP weddings, summits, and diplomatic galas.',
      banquetCap: 'Banquet',
      theaterCap: 'Conference',
      requestBallroom: 'Request Ballroom booking',
    },
    zooSpa: {
      kicker: 'Eco-Education & Wellness',
      title: 'Conservation Mini Zoo & Royal Spa Sanctuary',
      subtitle:
        'A serene oasis in Central Jakarta: meet four iconic species in dedicated botanical habitats and restore balance at Spa Nawasena.',
      zooTitle: 'Mini Zoo · Wildlife & Eco-Education',
      zooSubtitle:
        'Daily guided eco-tours with our zoologists featuring Anoa, Bali Myna (Jalak Bali), Kangaroo, and Komodo dragon.',
      bookZooTour: 'Book guided Mini Zoo tour',
      spaTitle: 'Spa, Yoga, Pilates & Fitness Studio',
      spaSubtitle:
        'Royal Javanese rituals, reformer Pilates, sunlit yoga hall, and strength training.',
      bookSpa: 'Reserve Spa or Wellness session',
      ecoFactLabel: 'Eco-education note',
    },
    gallery: {
      kicker: 'Authentic Media Gallery',
      title: 'Golden architecture and signature spaces',
      subtitle:
        'Every photograph is displayed in its original framing and natural color fidelity.',
      filters: {
        all: 'Show all',
        suites: 'Suites & Palace',
        gastronomy: 'Gastronomy',
        zoo: 'Mini Zoo',
        events: 'Arts & Ballrooms',
        wellness: 'Spa & Guides',
      },
    },
    booking: {
      modalTitle: 'Nawasena Direct Reservation',
      categoryLabels: {
        room: 'Room or Suite',
        spa: 'Spa & Wellness',
        ballroom: 'Ballroom Rental',
        zoo: 'Mini Zoo Eco-Tour',
        dining: 'Gastronomy Tasting Table',
        guide: 'Private Tour Guide',
        event: 'Exhibitions & Shows',
      },
      guestName: 'Full name',
      guestEmail: 'Email address',
      guestPhone: 'Phone / WhatsApp',
      checkIn: 'Check-in date',
      checkOut: 'Check-out date',
      date: 'Preferred date',
      guestsCount: 'Number of guests',
      selectPackage: 'Selected experience',
      optionsLabel: 'Bespoke Enhancements',
      addons: [
        { id: 'transfer', label: 'VIP Airport Transfer from CGK (Sedan)', priceEur: 65 },
        { id: 'breakfast', label: 'Royal Champagne & Indonesian Breakfast', priceEur: 38 },
        { id: 'spa-duo', label: 'Vitality Pool & Relaxing Ritual (60 min)', priceEur: 95 },
        { id: 'guide-ifi', label: '4-Hour Francophone Private Cultural Guide', priceEur: 110 },
      ],
      specialRequests: 'Special requests (dietary, high floor, airport protocol)',
      specialRequestsPlaceholder: 'E.g. Direct Monas view, gluten-free tasting menu, French-speaking butler...',
      nightsLabel: 'nights',
      estimatedTotal: 'Estimated total (taxes included)',
      taxesIncluded: '11% VAT & 10% service charge included · 48h free cancellation',
      submitBooking: 'Confirm Reservation',
      confirmedTitle: 'Reservation confirmed',
      confirmedDesc:
        'Your priority request has been logged with our Royal Concierge. Review or manage it anytime under My Stays.',
      referenceLabel: 'Reference code',
      done: 'Done',
      myBookingsTitle: 'My Reservations & Stays',
      noBookings: 'No reservations saved yet.',
      cancelBooking: 'Cancel booking',
    },
    zoom: {
      title: 'High-Definition Inspection',
      zoomIn: 'Zoom In +',
      zoomOut: 'Zoom Out -',
      reset: 'Reset',
      dragHint: 'Click or drag the image to inspect every authentic detail',
    },
    footer: {
      tagline: '5-Star Palace · Golden Elegance & Jakarta Hospitality',
      rights: '© 2026 Nawasena Hotel Jakarta. All rights reserved.',
      privacy: 'Privacy policy',
      terms: 'Stay terms',
    },
  },
};
