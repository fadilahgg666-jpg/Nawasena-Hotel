import React, { useEffect, useState } from 'react';
import { Check, Trash2, X } from 'lucide-react';
import {
  BookingCategory,
  BookingRecord,
  Currency,
  Language,
} from '../types';
import { TRANSLATIONS } from '../data/translations';
import {
  BALLROOMS,
  CULTURAL_EVENTS,
  formatPrice,
  ROOMS,
  TOUR_PACKAGES,
  WELLNESS_SPACES,
} from '../data/hotelData';

export interface BookingDraft {
  category: BookingCategory;
  itemTitle: string;
  basePriceEur: number;
}

interface BookingModalProps {
  language: Language;
  currency: Currency;
  isOpen: boolean;
  initialDraft: BookingDraft | null;
  onClose: () => void;
  onSaveBooking: (record: BookingRecord) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  language,
  currency,
  isOpen,
  initialDraft,
  onClose,
  onSaveBooking,
}) => {
  const t = TRANSLATIONS[language];
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0];

  const [category, setCategory] = useState<BookingCategory>('room');
  const [selectedItemTitle, setSelectedItemTitle] = useState<string>(
    ROOMS[0].name[language]
  );
  const [basePriceEur, setBasePriceEur] = useState<number>(ROOMS[0].priceEur);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [checkInDate, setCheckInDate] = useState(today);
  const [checkOutDate, setCheckOutDate] = useState(tomorrow);
  const [guests, setGuests] = useState(2);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [specialRequests, setSpecialRequests] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedRecord, setConfirmedRecord] = useState<BookingRecord | null>(null);

  useEffect(() => {
    if (isOpen) {
      setConfirmedRecord(null);
      setErrorMsg('');
      if (initialDraft) {
        setCategory(initialDraft.category);
        setSelectedItemTitle(initialDraft.itemTitle);
        setBasePriceEur(initialDraft.basePriceEur);
      } else {
        setCategory('room');
        setSelectedItemTitle(ROOMS[1].name[language]);
        setBasePriceEur(ROOMS[1].priceEur);
      }
    }
  }, [isOpen, initialDraft, language]);

  if (!isOpen) return null;

  const getCategoryOptions = (cat: BookingCategory): { title: string; priceEur: number }[] => {
    switch (cat) {
      case 'room':
        return ROOMS.map((r) => ({ title: r.name[language], priceEur: r.priceEur }));
      case 'spa':
        return WELLNESS_SPACES.map((s) => ({ title: s.name[language], priceEur: 95 }));
      case 'ballroom':
        return BALLROOMS.map((b) => ({ title: b.name[language], priceEur: 2400 }));
      case 'zoo':
        return [
          {
            title:
              language === 'fr'
                ? 'Visite Éco-Éducative Guidée Mini Zoo (Anoa, Jalak Bali, Kangguru, Komodo)'
                : language === 'id'
                  ? 'Tur Edukasi Terpandu Mini Zoo (Anoa, Jalak Bali, Kangguru, Komodo)'
                  : 'Guided Mini Zoo Eco-Tour (Anoa, Bali Myna, Kangaroo, Komodo)',
            priceEur: 45,
          },
        ];
      case 'dining':
        return [
          {
            title:
              language === 'fr'
                ? 'Menu Dégustation Royal (Rendang, Soto Betawi, Gudeg Jogja, Sate Maranggi)'
                : language === 'id'
                  ? 'Menu Cicip Kerajaan (Rendang, Soto Betawi, Gudeg Jogja, Sate Maranggi)'
                  : 'Royal Tasting Menu (Rendang, Soto Betawi, Gudeg Jogja, Sate Maranggi)',
            priceEur: 75,
          },
        ];
      case 'guide':
        return TOUR_PACKAGES.map((tp) => ({
          title: tp.title[language],
          priceEur: tp.priceEur,
        }));
      default:
        return CULTURAL_EVENTS.map((ev) => ({ title: ev.title[language], priceEur: 55 }));
    }
  };

  const packageOptions = getCategoryOptions(category);

  const nights =
    category === 'room'
      ? Math.max(
          1,
          Math.round(
            (new Date(checkOutDate).getTime() - new Date(checkInDate).getTime()) /
              86400000
          ) || 1
        )
      : 1;

  const addonsTotal = selectedAddons.reduce((sum, id) => {
    const found = t.booking.addons.find((a) => a.id === id);
    return sum + (found ? found.priceEur : 0);
  }, 0);

  const totalEur =
    category === 'room'
      ? basePriceEur * nights + addonsTotal
      : category === 'dining' || category === 'zoo'
        ? basePriceEur * Math.max(1, guests) + addonsTotal
        : basePriceEur + addonsTotal;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestEmail.includes('@') || !guestPhone.trim()) {
      setErrorMsg(
        language === 'fr'
          ? 'Veuillez renseigner votre nom, un e-mail valide et votre numéro de téléphone.'
          : language === 'id'
            ? 'Mohon lengkapi nama, alamat email yang valid, dan nomor telepon.'
            : 'Please provide your full name, a valid email address, and phone number.'
      );
      return;
    }

    const record: BookingRecord = {
      id: `NW-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      category,
      itemTitle: selectedItemTitle,
      guestName: guestName.trim(),
      guestEmail: guestEmail.trim(),
      guestPhone: guestPhone.trim(),
      checkInDate,
      checkOutDate: category === 'room' ? checkOutDate : undefined,
      guests,
      options: selectedAddons,
      specialRequests: specialRequests.trim(),
      totalEur,
      status: 'confirmed',
    };

    onSaveBooking(record);
    setConfirmedRecord(record);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.booking.modalTitle}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto border border-[#C5A059]/40 bg-[#FAF8F3] text-[#141311]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#C5A059]/25 bg-[#121110] px-6 py-4 text-[#FAF8F3]">
          <div>
            <p className="text-[11px] font-semibold tracking-wider text-[#D6B46C] uppercase">
              Nawasena Hotel Jakarta
            </p>
            <h3 className="mt-0.5 font-serif text-2xl font-medium">
              {t.booking.modalTitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.suites.close}
            className="inline-flex min-h-[42px] min-w-[42px] items-center justify-center border border-white/20 text-[#FAF8F3] hover:border-[#D6B46C]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {confirmedRecord ? (
          <div className="p-6 sm:p-8">
            <div className="inline-flex h-12 w-12 items-center justify-center bg-[#141311] text-[#D6B46C]">
              <Check className="h-6 w-6" />
            </div>
            <h4 className="mt-4 font-serif text-3xl font-medium text-[#141311]">
              {t.booking.confirmedTitle}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#464037]">
              {t.booking.confirmedDesc}
            </p>

            <dl className="mt-6 space-y-2 border border-[#C5A059]/30 bg-white p-5 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-[#6B6254]">{t.booking.referenceLabel}</dt>
                <dd className="font-semibold text-[#141311] tabular-nums">
                  {confirmedRecord.id}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#6B6254]">{t.booking.selectPackage}</dt>
                <dd className="text-right font-medium text-[#141311]">
                  {confirmedRecord.itemTitle}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#6B6254]">{t.booking.date}</dt>
                <dd className="tabular-nums text-[#141311]">
                  {confirmedRecord.checkInDate}
                  {confirmedRecord.checkOutDate
                    ? ` → ${confirmedRecord.checkOutDate}`
                    : ''}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-[#C5A059]/20 pt-2">
                <dt className="font-semibold text-[#141311]">
                  {t.booking.estimatedTotal}
                </dt>
                <dd className="font-serif text-xl font-semibold text-[#8A6A32] tabular-nums">
                  {formatPrice(confirmedRecord.totalEur, currency)}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={onClose}
              className="mt-6 min-h-[46px] w-full bg-[#141311] px-6 py-3 text-sm font-semibold text-[#E5C98B] hover:bg-[#2B2722]"
            >
              {t.booking.done}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 p-6 sm:p-8">
            {/* Category Tabs */}
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(t.booking.categoryLabels) as BookingCategory[]).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setCategory(cat);
                      const opts = getCategoryOptions(cat);
                      if (opts[0]) {
                        setSelectedItemTitle(opts[0].title);
                        setBasePriceEur(opts[0].priceEur);
                      }
                    }}
                    className={`min-h-[38px] px-3 py-1.5 text-xs font-semibold transition-colors ${
                      category === cat
                        ? 'bg-[#141311] text-[#E5C98B]'
                        : 'border border-[#C5A059]/30 bg-white text-[#464037] hover:border-[#8A6A32]'
                    }`}
                  >
                    {t.booking.categoryLabels[cat]}
                  </button>
                )
              )}
            </div>

            {/* Package Selection */}
            <div>
              <label className="block text-xs font-semibold tracking-wider text-[#464037] uppercase">
                {t.booking.selectPackage}
              </label>
              <select
                value={selectedItemTitle}
                onChange={(e) => {
                  const title = e.target.value;
                  setSelectedItemTitle(title);
                  const found = packageOptions.find((o) => o.title === title);
                  if (found) setBasePriceEur(found.priceEur);
                }}
                className="mt-1.5 min-h-[44px] w-full border border-[#C5A059]/35 bg-white px-3.5 py-2 text-sm text-[#141311]"
              >
                {packageOptions.map((opt) => (
                  <option key={opt.title} value={opt.title}>
                    {opt.title} ({formatPrice(opt.priceEur, currency)})
                  </option>
                ))}
              </select>
            </div>

            {/* Dates & Guests */}
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-[#464037]">
                  {category === 'room' ? t.booking.checkIn : t.booking.date}
                </label>
                <input
                  type="date"
                  value={checkInDate}
                  min={today}
                  onChange={(e) => setCheckInDate(e.target.value)}
                  className="mt-1 min-h-[44px] w-full border border-[#C5A059]/35 bg-white px-3 text-sm tabular-nums"
                />
              </div>

              {category === 'room' && (
                <div>
                  <label className="block text-xs font-semibold text-[#464037]">
                    {t.booking.checkOut}
                  </label>
                  <input
                    type="date"
                    value={checkOutDate}
                    min={checkInDate}
                    onChange={(e) => setCheckOutDate(e.target.value)}
                    className="mt-1 min-h-[44px] w-full border border-[#C5A059]/35 bg-white px-3 text-sm tabular-nums"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#464037]">
                  {t.booking.guestsCount}
                </label>
                <input
                  type="number"
                  min={1}
                  max={category === 'ballroom' ? 600 : 12}
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value) || 1)}
                  className="mt-1 min-h-[44px] w-full border border-[#C5A059]/35 bg-white px-3 text-sm tabular-nums"
                />
              </div>
            </div>

            {/* Guest Info */}
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-[#464037]">
                  {t.booking.guestName} *
                </label>
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="mt-1 min-h-[44px] w-full border border-[#C5A059]/35 bg-white px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#464037]">
                  {t.booking.guestEmail} *
                </label>
                <input
                  type="email"
                  required
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  className="mt-1 min-h-[44px] w-full border border-[#C5A059]/35 bg-white px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#464037]">
                  {t.booking.guestPhone} *
                </label>
                <input
                  type="tel"
                  required
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  className="mt-1 min-h-[44px] w-full border border-[#C5A059]/35 bg-white px-3 text-sm"
                />
              </div>
            </div>

            {/* Add-ons */}
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#464037] uppercase">
                {t.booking.optionsLabel}
              </p>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {t.booking.addons.map((addon) => {
                  const checked = selectedAddons.includes(addon.id);
                  return (
                    <label
                      key={addon.id}
                      className={`flex cursor-pointer items-center justify-between gap-2 border p-3 text-xs transition-colors ${
                        checked
                          ? 'border-[#141311] bg-[#141311] text-[#FAF8F3]'
                          : 'border-[#C5A059]/25 bg-white text-[#141311]'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleAddon(addon.id)}
                          className="accent-[#C5A059]"
                        />
                        <span>{addon.label}</span>
                      </span>
                      <span className="shrink-0 font-semibold tabular-nums text-[#B89246]">
                        +{formatPrice(addon.priceEur, currency)}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Special Requests */}
            <div>
              <label className="block text-xs font-semibold text-[#464037]">
                {t.booking.specialRequests}
              </label>
              <textarea
                rows={2}
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                placeholder={t.booking.specialRequestsPlaceholder}
                className="mt-1 w-full border border-[#C5A059]/35 bg-white p-3 text-sm"
              />
            </div>

            {errorMsg && (
              <p className="border border-red-700/30 bg-red-50 px-3 py-2 text-xs text-red-900">
                {errorMsg}
              </p>
            )}

            {/* Total Summary & Submit */}
            <div className="flex flex-col justify-between gap-4 border-t border-[#C5A059]/30 pt-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs text-[#6B6254]">
                  {t.booking.estimatedTotal}
                  {category === 'room' ? ` (${nights} ${t.booking.nightsLabel})` : ''}
                </p>
                <p className="font-serif text-3xl font-semibold text-[#141311] tabular-nums">
                  {formatPrice(totalEur, currency)}
                </p>
                <p className="text-[11px] text-[#6B6254]">{t.booking.taxesIncluded}</p>
              </div>

              <button
                type="submit"
                className="min-h-[48px] bg-[#C5A059] px-7 py-3 text-sm font-semibold text-[#121110] transition-colors hover:bg-[#D6B46C]"
              >
                {t.booking.submitBooking}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

interface MyBookingsDrawerProps {
  language: Language;
  currency: Currency;
  isOpen: boolean;
  bookings: BookingRecord[];
  onClose: () => void;
  onCancelBooking: (id: string) => void;
}

export const MyBookingsDrawer: React.FC<MyBookingsDrawerProps> = ({
  language,
  currency,
  isOpen,
  bookings,
  onClose,
  onCancelBooking,
}) => {
  if (!isOpen) return null;
  const t = TRANSLATIONS[language];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.booking.myBookingsTitle}
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-[#C5A059]/30 bg-[#FAF8F3] text-[#141311]">
        <div className="flex items-center justify-between border-b border-[#C5A059]/25 bg-[#121110] px-6 py-4 text-[#FAF8F3]">
          <h3 className="font-serif text-2xl font-medium">
            {t.booking.myBookingsTitle}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.suites.close}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center border border-white/20"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {bookings.length === 0 ? (
            <p className="text-sm text-[#6B6254]">{t.booking.noBookings}</p>
          ) : (
            <div className="space-y-4">
              {bookings.map((bk) => (
                <div
                  key={bk.id}
                  className="border border-[#C5A059]/30 bg-white p-4"
                >
                  <div className="flex items-center justify-between text-xs text-[#8A6A32]">
                    <span className="font-semibold tabular-nums">{bk.id}</span>
                    <span>{t.booking.categoryLabels[bk.category]}</span>
                  </div>
                  <h4 className="mt-1 font-serif text-xl font-medium text-[#141311]">
                    {bk.itemTitle}
                  </h4>
                  <p className="mt-1 text-xs text-[#464037] tabular-nums">
                    {bk.checkInDate}
                    {bk.checkOutDate ? ` → ${bk.checkOutDate}` : ''} · {bk.guests}{' '}
                    pers.
                  </p>
                  <div className="mt-3 flex items-center justify-between border-t border-[#C5A059]/20 pt-3">
                    <span className="font-serif text-lg font-semibold text-[#141311] tabular-nums">
                      {formatPrice(bk.totalEur, currency)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onCancelBooking(bk.id)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-red-800 hover:underline"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>{t.booking.cancelBooking}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
