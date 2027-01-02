import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { WEDDING_DATA, WishEntry, WishlistItem } from './data/wedding';
import { db } from './firebase';
import { collection, addDoc, onSnapshot, query, orderBy } from 'firebase/firestore';

const CLAIMS_STORAGE_KEY = 'iw_wedding_gift_claims_v1';
const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

function formatWishDate(date: Date): string {
  const datePart = date.toLocaleDateString('en-US', {
    timeZone: 'Asia/Jakarta',
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
  const timePart = date.toLocaleTimeString('en-GB', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  return `${datePart}, ${timePart}`;
}

function getGuestGreeting(): string {
  try {
    const params = new URLSearchParams(window.location.search);
    const to = params.get('to')?.trim();
    if (to) {
      return `DEAR ${to.replace(/\+/g, ' ').toUpperCase()}`;
    }
  } catch {
    // ignore URL errors
  }
  return WEDDING_DATA.defaultGuest;
}

function CountdownTimer({ targetDate }: { targetDate: string }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const target = new Date(targetDate).getTime();
    const update = () => {
      const diff = Math.max(0, target - Date.now());
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="aurelle-countdown">
      <p className="aurelle-countdown__title">Save The Date</p>
      <div className="aurelle-countdown__grid">
        <div>
          <strong>{String(timeLeft.days).padStart(2, '0')}</strong>
          <span>Days</span>
        </div>
        <div>
          <strong>{String(timeLeft.hours).padStart(2, '0')}</strong>
          <span>Hours</span>
        </div>
        <div>
          <strong>{String(timeLeft.minutes).padStart(2, '0')}</strong>
          <span>Minutes</span>
        </div>
        <div>
          <strong>{String(timeLeft.seconds).padStart(2, '0')}</strong>
          <span>Seconds</span>
        </div>
      </div>
      <a
        href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=The+Wedding+of+Ilham+%26+Winda&dates=20270612T003000Z/20270612T070000Z&details=Mohon+doa+restu+dan+kehadiran+Bapak/Ibu/Saudara/i+pada+acara+pernikahan+kami.&location=Lokasi+Acara+Kamu"
        target="_blank"
        rel="noopener noreferrer"
        className="aurelle-countdown__calendar-btn"
      >
        Add to Calendar
      </a>
      <div className="aurelle-countdown__leaf" aria-hidden="true" />
    </div>
  );
}

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Gallery state
  const [activeSlide, setActiveSlide] = useState(0);
  const [thumbOffset, setThumbOffset] = useState(0);

  // RSVP state
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpPhone, setRsvpPhone] = useState('');
  const [rsvpAttendance, setRsvpAttendance] = useState<'' | 'yes' | 'no'>('');
  const [rsvpGuests, setRsvpGuests] = useState('');
  const [rsvpError, setRsvpError] = useState('');
  const [rsvpModalOpen, setRsvpModalOpen] = useState(false);
  const [rsvpConfirmed, setRsvpConfirmed] = useState<null | {
    name: string;
    phone: string;
    attendance: 'yes' | 'no';
    guests: string | null;
  }>(null);

  // Gift state
  const [activeGiftTab, setActiveGiftTab] = useState<'digital' | 'wishlist'>('digital');
  const [copiedAccountId, setCopiedAccountId] = useState<string | null>(null);
  const [reservedGiftIds, setReservedGiftIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(CLAIMS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [selectedGift, setSelectedGift] = useState<WishlistItem | null>(null);
  const [claimName, setClaimName] = useState('');
  const [claimStatus, setClaimStatus] = useState('');

  // Wishes state (real-time dari Firebase Firestore)
  const [wishes, setWishes] = useState<WishEntry[]>(WEDDING_DATA.initialWishes);
  const [wishName, setWishName] = useState('');
  const [wishMessage, setWishMessage] = useState('');
  const [wishStatus, setWishStatus] = useState('');

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const rootRef = useRef<HTMLElement | null>(null);

  const guestGreeting = useMemo(() => getGuestGreeting(), []);

  // Listen real-time Wedding Wishes from Firestore
  useEffect(() => {
    const q = query(collection(db, 'wishes'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list: WishEntry[] = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...(doc.data() as Omit<WishEntry, 'id'>),
        }));
        if (list.length > 0) {
          setWishes(list);
        }
      },
      (err) => {
        console.error('Gagal memuat ucapan dari Firebase:', err);
      }
    );
    return () => unsubscribe();
  }, []);

  // Sync mobile app height & reduced motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);

    const setAppHeight = () => {
      const h = Math.round(window.innerHeight || document.documentElement.clientHeight || 0);
      if (h > 0) {
        document.documentElement.style.setProperty('--aurelle-app-height', `${h}px`);
      }
    };
    setAppHeight();
    window.addEventListener('resize', setAppHeight);
    window.addEventListener('orientationchange', setAppHeight);

    const raf = window.requestAnimationFrame(() => setIsReady(true));
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', setAppHeight);
      window.removeEventListener('orientationchange', setAppHeight);
    };
  }, []);

  // Audio playback & auto-pause on tab hidden
  const playMusic = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.6;
    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  }, []);

  const pauseMusic = useCallback(() => {
    const audio = audioRef.current;
    if (audio && !audio.paused) {
      audio.pause();
    }
    setIsPlaying(false);
  }, []);

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || audio.paused) {
      void playMusic();
    } else {
      pauseMusic();
    }
  }, [pauseMusic, playMusic]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // 1. Ambil posisi detik terakhir saat halaman sempat ter-reload di HP
    const savedTime = sessionStorage.getItem('iw_wedding_audio_time');
    if (savedTime) {
      audio.currentTime = parseFloat(savedTime);
    }

    // 2. Simpan posisi detik lagu secara berkala selama musik berjalan
    const handleTimeUpdate = () => {
      if (!audio.paused) {
        sessionStorage.setItem('iw_wedding_audio_time', String(audio.currentTime));
      }
    };

    // 3. Saat balik ke tab, pastikan lagu tetap jalan kalau sebelumnya statusnya playing
    const handleVisibilityChange = () => {
      if (!document.hidden && isPlaying && audio.paused) {
        audio.play().catch(() => {});
      }
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isPlaying]);

  // IntersectionObserver for smooth scroll reveals inside .aurelle-scroll
  useEffect(() => {
    const scrollEl = scrollContainerRef.current;
    if (!scrollEl) return;

    const standardTargets = Array.from(
      scrollEl.querySelectorAll(
        [
          '[data-aurelle-verse]',
          '[data-aurelle-bride]',
          '[data-aurelle-groom]',
          '.aurelle-story__photo',
          '.aurelle-event__card',
          '[data-aurelle-rsvp]',
          '[data-aurelle-gallery]',
          '.aurelle-gallery-gift-divider',
          '[data-aurelle-gift]',
          '[data-aurelle-closing]',
        ].join(',')
      )
    );

    const tallTargets = Array.from(
      scrollEl.querySelectorAll('[data-aurelle-story],[data-aurelle-wishes]')
    );

    if (reducedMotion || !('IntersectionObserver' in window)) {
      [...standardTargets, ...tallTargets].forEach((el) => el.classList.add('is-aurelle-visible'));
      return;
    }

    const createObs = (threshold: number) =>
      new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-aurelle-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        {
          root: scrollEl,
          threshold,
          rootMargin: '0px 0px -6% 0px',
        }
      );

    const standardObs = createObs(0.28);
    const tallObs = createObs(0.1);

    standardTargets.forEach((el) => standardObs.observe(el));
    tallTargets.forEach((el) => tallObs.observe(el));

    return () => {
      standardObs.disconnect();
      tallObs.disconnect();
    };
  }, [reducedMotion]);

  // Ensure scripture verse animates cleanly right after cover opens
  const handleOpenInvitation = () => {
    setIsOpen(true);
    void playMusic();
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'auto' });
    window.setTimeout(() => {
      const verse = scrollContainerRef.current?.querySelector('[data-aurelle-verse]');
      verse?.classList.add('is-aurelle-visible');
    }, 260);
  };

  // Gallery navigation & 4.2s auto-slide
  const galleryCount = WEDDING_DATA.gallery.length;
  const goToSlide = useCallback(
    (index: number, syncThumb = true) => {
      const next = (index + galleryCount) % galleryCount;
      setActiveSlide(next);
      if (syncThumb) {
        setThumbOffset(Math.min(next, Math.max(galleryCount - 2, 0)));
      }
    },
    [galleryCount]
  );

  useEffect(() => {
    if (reducedMotion || !isOpen) return;
    const timer = window.setInterval(() => {
      goToSlide(activeSlide + 1);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [activeSlide, goToSlide, isOpen, reducedMotion]);

  const handleGalleryPrev = () => {
    const nextOffset = Math.max(thumbOffset - 2, 0);
    setThumbOffset(nextOffset);
    setActiveSlide(nextOffset);
  };

  const handleGalleryNext = () => {
    const nextOffset = Math.min(thumbOffset + 2, Math.max(galleryCount - 2, 0));
    setThumbOffset(nextOffset);
    setActiveSlide(nextOffset);
  };

  // RSVP handlers
  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = rsvpName.trim();
    const trimmedPhone = rsvpPhone.trim();
    const errors: string[] = [];

    if (!trimmedName) errors.push('Please enter your name.');
    if (trimmedPhone && !/^[\d\s\-+()]+$/.test(trimmedPhone)) {
      errors.push('Please enter a valid phone number.');
    }
    if (!rsvpAttendance) errors.push('Please select your attendance confirmation.');
    if (rsvpAttendance === 'yes' && !rsvpGuests) {
      errors.push('Please select the number of guests.');
    }

    if (errors.length > 0) {
      setRsvpError(errors.join(' '));
      return;
    }

    setRsvpError('');
    setRsvpModalOpen(true);
  };

  const handleRsvpConfirm = async () => {
    if (!rsvpAttendance) return;
    const payload = {
      name: rsvpName.trim(),
      phone: rsvpPhone.trim(),
      attendance: rsvpAttendance,
      guests: rsvpAttendance === 'yes' ? rsvpGuests || '1' : null,
      createdAt: new Date().toISOString(),
    };
    try {
      await addDoc(collection(db, 'rsvps'), payload);
    } catch (err) {
      console.error('Gagal simpan RSVP ke Firebase:', err);
    }
    setRsvpConfirmed({
      name: payload.name,
      phone: payload.phone,
      attendance: payload.attendance,
      guests: payload.guests,
    });
    setRsvpModalOpen(false);
  };

  // Bank copy handler
  const handleCopyAccount = async (id: string, number: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(number);
      } else {
        const ta = document.createElement('textarea');
        ta.value = number;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-999px';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      setCopiedAccountId(id);
      window.setTimeout(() => setCopiedAccountId(null), 1800);
    } catch {
      setCopiedAccountId(null);
    }
  };

  // Wishlist reserve / cancel handlers
  const saveReservedIds = (ids: string[]) => {
    setReservedGiftIds(ids);
    try {
      window.localStorage.setItem(CLAIMS_STORAGE_KEY, JSON.stringify(ids));
    } catch {
      // ignore storage errors
    }
  };

  const handleConfirmReserveGift = () => {
    if (!selectedGift) return;
    if (!claimName.trim()) {
      setClaimStatus('Please enter your name to reserve this gift.');
      return;
    }
    if (!reservedGiftIds.includes(selectedGift.id)) {
      saveReservedIds([...reservedGiftIds, selectedGift.id]);
    }
    setClaimStatus('Gift reserved — thank you so much!');
    window.setTimeout(() => {
      setSelectedGift(null);
      setClaimName('');
      setClaimStatus('');
    }, 900);
  };

  const handleCancelReservation = (giftId: string) => {
    saveReservedIds(reservedGiftIds.filter((id) => id !== giftId));
  };

  // Wishes submit handler (simpan ke Firebase Firestore)
  const handleWishSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = wishName.trim();
    const message = wishMessage.trim();
    if (!name || !message) {
      setWishStatus('Please fill in both your name and wish.');
      return;
    }

    const now = new Date();
    try {
      await addDoc(collection(db, 'wishes'), {
        name,
        message,
        createdAt: now.toISOString(),
        createdAtLabel: formatWishDate(now),
      });
      setWishName('');
      setWishMessage('');
      setWishStatus('Thank you. Your wish has been added.');
    } catch (err) {
      console.error('Gagal kirim ucapan ke Firebase:', err);
      setWishStatus('Oops, gagal mengirim ucapan. Coba lagi ya.');
    }
    window.setTimeout(() => setWishStatus(''), 3000);
  };

  const previewClass = [
    'aurelle-preview',
    !reducedMotion ? 'has-motion' : '',
    isReady ? 'is-aurelle-ready' : '',
    isOpen ? 'is-open' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <audio ref={audioRef} className="invitation-music-audio" preload="none" loop playsInline>
        <source src={WEDDING_DATA.musicUrl} type="audio/mpeg" />
      </audio>

      <button
        type="button"
        className={`invitation-music-control${isPlaying ? ' is-playing' : ''}`}
        onClick={toggleMusic}
        title={`${WEDDING_DATA.musicTitle} - ${WEDDING_DATA.musicArtist}`}
        aria-label={isPlaying ? 'Pause invitation music' : 'Play invitation music'}
      >
        <span className="invitation-music-icon invitation-music-icon-play" aria-hidden="true">
          <svg viewBox="0 0 24 24" focusable="false">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
        <span className="invitation-music-icon invitation-music-icon-pause" aria-hidden="true">
          <svg viewBox="0 0 24 24" focusable="false">
            <path d="M7 5h4v14H7zM13 5h4v14h-4z" />
          </svg>
        </span>
      </button>

      <main ref={rootRef} className={previewClass}>
        {/* Desktop Left Sticky Stage */}
        <aside className="aurelle-preview__stage" aria-label="Ilham & Winda desktop cover">
          <img
            src={WEDDING_DATA.couple.heroPhoto}
            alt="Ilham & Winda"
            className="aurelle-preview__stage-image"
            referrerPolicy="no-referrer"
          />
          <div className="aurelle-preview__stage-shade" />
          <div className="aurelle-preview__stage-copy">
            <p>{WEDDING_DATA.wording}</p>
            <h1>
              <span>{WEDDING_DATA.couple.shortGroom}</span>
              <small>&amp;</small>
              <span>{WEDDING_DATA.couple.shortBride}</span>
            </h1>
            <span>{WEDDING_DATA.coverDate}</span>
          </div>
        </aside>

        {/* Right Mobile Frame */}
        <section className="aurelle-preview__phone-wrap" aria-label="Wedding invitation preview">
          <div className="aurelle-phone">
            {/* 1. Cover Overlay */}
            <section className="aurelle-cover" aria-label="Invitation cover">
              <div className="aurelle-cover__content">
                <p className="aurelle-cover__guest">{guestGreeting}</p>

                <div className="aurelle-card" aria-label="Ilham & Winda wedding cover">
                  <div className="aurelle-card__asset" aria-hidden="true" />
                  <div className="aurelle-card__inner">
                    <p className="aurelle-card__invite">You are invited to</p>
                    <p className="aurelle-card__wording">{WEDDING_DATA.wording}</p>
                    <h2>
                      <span>{WEDDING_DATA.couple.shortGroom}</span>
                      <small>&amp;</small>
                      <span>{WEDDING_DATA.couple.shortBride}</span>
                    </h2>
                    <p className="aurelle-card__date">{WEDDING_DATA.coverDate}</p>
                  </div>
                </div>

                <button
                  type="button"
                  className="aurelle-cover__button"
                  onClick={handleOpenInvitation}
                >
                  Open Invitation
                </button>
              </div>
            </section>

            {/* Scrollable Invitation Content */}
            <div ref={scrollContainerRef} className="aurelle-scroll">
              {/* 2. Scripture */}
              <section
                className="aurelle-verse"
                aria-label="Wedding scripture section"
                data-aurelle-verse
              >
                <div className="aurelle-verse__background" aria-hidden="true" />
                <img
                  src="/assets/bismillah.png"
                  alt="Bismillahirrahmanirrahim"
                  className="aurelle-verse__bismillah-img"
                />
                <div className="aurelle-verse__arch" aria-hidden="true" />
                <div className="aurelle-verse__paper" aria-hidden="true" />
                <div className="aurelle-verse__content">
                  <div className="aurelle-verse__leaf aurelle-verse__leaf--top" aria-hidden="true" />
                  <blockquote>
                    <p>&ldquo;{WEDDING_DATA.scripture.text}&rdquo;</p>
                  </blockquote>
                  <div className="aurelle-verse__leaf aurelle-verse__leaf--middle" aria-hidden="true" />
                  <p className="aurelle-verse__reference">{WEDDING_DATA.scripture.reference}</p>
                </div>
              </section>

              {/* 3A. The Bride */}
              <section
                className="aurelle-bride"
                aria-label="The Bride section"
                data-aurelle-bride
              >
                <div className="aurelle-bride__background" aria-hidden="true" />
                <div className="aurelle-bride__wave" aria-hidden="true" />
                <h2>The Bride</h2>

                <div className="aurelle-bride__portrait">
                  <div className="aurelle-bride__frame-shell" aria-hidden="true" />
                  <img
                    src={WEDDING_DATA.couple.bride.photo}
                    alt={WEDDING_DATA.couple.bride.fullName}
                    className="aurelle-bride__photo"
                    referrerPolicy="no-referrer"
                  />
                  <div className="aurelle-bride__frame-line" aria-hidden="true" />
                </div>

                <div className="aurelle-bride__copy">
                  <h3>
                    <span>
                      Winda Amelia
                      <br />
                      Utami, S. Pd.
                    </span>
                  </h3>
                  <div className="aurelle-profile-parent-group">
                    <p>{WEDDING_DATA.couple.bride.childLabel}</p>
                    <strong>
                      <span>{WEDDING_DATA.couple.bride.parentsLine1}</span>
                      <span>{WEDDING_DATA.couple.bride.parentsLine2}</span>
                    </strong>
                  </div>
                  <div className="aurelle-bride__leaf" aria-hidden="true" />
                </div>
              </section>

              {/* 3B. The Groom */}
              <section
                className="aurelle-groom"
                aria-label="The Groom section"
                data-aurelle-groom
              >
                <div className="aurelle-groom__background" aria-hidden="true" />
                <div className="aurelle-groom__wave" aria-hidden="true" />
                <div className="aurelle-groom__flower aurelle-groom__flower--bottom" aria-hidden="true" />
                <div className="aurelle-groom__flower aurelle-groom__flower--right-bottom" aria-hidden="true" />
                <h2>The Groom</h2>

                <div className="aurelle-groom__portrait">
                  <div className="aurelle-groom__frame-shell" aria-hidden="true" />
                  <img
                    src={WEDDING_DATA.couple.groom.photo}
                    alt={WEDDING_DATA.couple.groom.fullName}
                    className="aurelle-groom__photo"
                    referrerPolicy="no-referrer"
                  />
                  <div className="aurelle-groom__frame-line" aria-hidden="true" />
                </div>

                <div className="aurelle-groom__copy">
                  <h3>
                    <span>{WEDDING_DATA.couple.groom.fullName}</span>
                  </h3>
                  <div className="aurelle-profile-parent-group">
                    <p>{WEDDING_DATA.couple.groom.childLabel}</p>
                    <strong>
                      <span>{WEDDING_DATA.couple.groom.parentsLine1}</span>
                      <span>{WEDDING_DATA.couple.groom.parentsLine2}</span>
                    </strong>
                  </div>
                  <div className="aurelle-groom__leaf" aria-hidden="true" />
                </div>
              </section>

              {/* 4. Our Story */}
              <section
                className="aurelle-story"
                aria-label="Our Story section"
                data-aurelle-story
              >
                <div className="aurelle-story__background" aria-hidden="true" />
                <div className="aurelle-story__line aurelle-story__line--one" aria-hidden="true" />
                <div className="aurelle-story__line aurelle-story__line--two" aria-hidden="true" />
                <div className="aurelle-story__line aurelle-story__line--three" aria-hidden="true" />

                <h2>{WEDDING_DATA.story.title}</h2>

                <div className="aurelle-story__items">
                  {WEDDING_DATA.story.items.map((item, idx) => {
                    const modifier = idx === 0 ? 'one' : idx === 1 ? 'two' : 'three';
                    return (
                      <article
                        key={item.date}
                        className={`aurelle-story__item aurelle-story__item--${modifier}`}
                      >
                        <time>{item.date}</time>
                        <h3>{item.title}</h3>
                        <p>{item.body}</p>
                      </article>
                    );
                  })}
                </div>

                <figure className="aurelle-story__photo">
                  <img
                    src={WEDDING_DATA.couple.storyEndingPhoto}
                    alt="Ilham & Winda romantic moment together"
                    referrerPolicy="no-referrer"
                  />
                </figure>
              </section>

              {/* 5. Event Details */}
              <section className="aurelle-event" aria-label="Wedding event section">
                <div className="aurelle-event__background" aria-hidden="true" />
                <CountdownTimer targetDate="2027-06-12T07:30:00+07:00" />
                {WEDDING_DATA.events.map((event, idx) => (
                  <React.Fragment key={event.id}>
                    <article className="aurelle-event__card">
                      <p className="aurelle-event__eyebrow">{event.title}</p>
                      <p className="aurelle-event__date">{event.dateDisplay}</p>
                      <p className="aurelle-event__day">{event.day}</p>
                      {event.note && <p className="aurelle-event__note">{event.note}</p>}

                      <div
                        className="aurelle-calendar"
                        aria-label={`${event.calendar.monthLabel} calendar, day ${event.calendar.markedDay} marked`}
                      >
                        <div className="aurelle-calendar__month">{event.calendar.monthLabel}</div>
                        <div className="aurelle-calendar__weekdays" aria-hidden="true">
                          {WEEKDAYS.map((d, i) => (
                            <span key={`${d}-${i}`}>{d}</span>
                          ))}
                        </div>
                        <div className="aurelle-calendar__days">
                          {Array.from({ length: event.calendar.startOffset }).map((_, i) => (
                            <span key={`empty-${i}`} />
                          ))}
                          {Array.from({ length: event.calendar.daysInMonth }).map((_, i) => {
                            const dayNum = i + 1;
                            const isMarked = dayNum === event.calendar.markedDay;
                            return (
                              <span
                                key={dayNum}
                                className={isMarked ? 'aurelle-calendar__marked' : ''}
                              >
                                {dayNum}
                              </span>
                            );
                          })}
                        </div>
                      </div>

                      <p className="aurelle-event__time">
                        <span className="aurelle-event__clock" aria-hidden="true" />
                        <span>{event.timeDisplay}</span>
                      </p>
                      <h3>{event.venue}</h3>
                      <address>{event.address}</address>
                      <a
                        className="aurelle-event__button"
                        href={event.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Open in Google Maps
                      </a>
                    </article>

                    {idx === 0 && <div className="aurelle-event__separator" aria-hidden="true" />}
                  </React.Fragment>
                ))}
              </section>

              {/* 6. RSVP */}
              <section className="aurelle-rsvp" aria-label="RSVP section" data-aurelle-rsvp>
                <div className="aurelle-rsvp__background" aria-hidden="true" />
                <div className="aurelle-rsvp__wave aurelle-rsvp__wave--top" aria-hidden="true" />
                <div className="aurelle-rsvp__wave aurelle-rsvp__wave--bottom" aria-hidden="true" />

                <div className="aurelle-rsvp__content">
                  {!rsvpConfirmed ? (
                    <>
                      <p className="aurelle-rsvp__intro">
                        We kindly request your presence at our wedding celebration. Please confirm
                        your attendance by filling out the form below.
                      </p>
                      <h2>Will You Be There?</h2>

                      <form className="aurelle-rsvp__form" onSubmit={handleRsvpSubmit} noValidate>
                        <label>
                          <span>Name</span>
                          <input
                            type="text"
                            value={rsvpName}
                            onChange={(e) => setRsvpName(e.target.value)}
                            placeholder="Your name"
                            required
                          />
                        </label>

                        <label>
                          <span>Phone Number (Optional)</span>
                          <input
                            type="tel"
                            value={rsvpPhone}
                            onChange={(e) => setRsvpPhone(e.target.value)}
                            placeholder="Your phone number"
                          />
                        </label>

                        <fieldset>
                          <legend>Confirmation attendance:</legend>
                          <label
                            className={`aurelle-rsvp__choice${
                              rsvpAttendance === 'yes' ? ' is-selected' : ''
                            }`}
                          >
                            <input
                              type="radio"
                              name="attendance"
                              value="yes"
                              checked={rsvpAttendance === 'yes'}
                              onChange={() => setRsvpAttendance('yes')}
                            />
                            <span>Yes, I Will</span>
                          </label>
                          <label
                            className={`aurelle-rsvp__choice${
                              rsvpAttendance === 'no' ? ' is-selected' : ''
                            }`}
                          >
                            <input
                              type="radio"
                              name="attendance"
                              value="no"
                              checked={rsvpAttendance === 'no'}
                              onChange={() => {
                                setRsvpAttendance('no');
                                setRsvpGuests('');
                              }}
                            />
                            <span>Sorry, I Won&apos;t</span>
                          </label>
                        </fieldset>

                        {rsvpAttendance !== 'no' && (
                          <label>
                            <span>Number of guest</span>
                            <select
                              value={rsvpGuests}
                              onChange={(e) => setRsvpGuests(e.target.value)}
                            >
                              <option value="">Select number of guest</option>
                              {[1, 2, 3, 4].map((n) => (
                                <option key={n} value={String(n)}>
                                  {n} {n === 1 ? 'Guest' : 'Guests'}
                                </option>
                              ))}
                            </select>
                          </label>
                        )}

                        {rsvpError && (
                          <p className="aurelle-rsvp__error" role="alert">
                            {rsvpError}
                          </p>
                        )}

                        <button type="submit">Confirm RSVP</button>
                      </form>
                    </>
                  ) : (
                    <div className="aurelle-rsvp__confirmed-card">
                      <h3>
                        {rsvpConfirmed.attendance === 'yes'
                          ? 'Attendance Confirmed'
                          : 'Response Received'}
                      </h3>
                      <p>
                        {rsvpConfirmed.attendance === 'yes'
                          ? `Thank you, ${rsvpConfirmed.name}. We look forward to celebrating with you${
                              rsvpConfirmed.guests ? ` (${rsvpConfirmed.guests} guest${rsvpConfirmed.guests === '1' ? '' : 's'})` : ''
                            }.`
                          : `Thank you for letting us know, ${rsvpConfirmed.name}. You will be dearly missed in our prayers and celebration.`}
                      </p>
                      <button
                        type="button"
                        className="aurelle-rsvp__ticket-link"
                        onClick={() => setRsvpConfirmed(null)}
                      >
                        Update RSVP
                      </button>
                    </div>
                  )}
                </div>
              </section>

              {/* 7. Photo Gallery */}
              <section
                className="aurelle-gallery"
                aria-label="Photo gallery section"
                data-aurelle-gallery
              >
                <div className="aurelle-gallery__background" aria-hidden="true" />
                <h2>Photo Gallery</h2>

                <div className="aurelle-gallery__frame">
                  <figure className="aurelle-gallery__feature">
                    <img
                      src={WEDDING_DATA.gallery[activeSlide].src}
                      alt={WEDDING_DATA.gallery[activeSlide].alt}
                      referrerPolicy="no-referrer"
                    />
                  </figure>

                  <div className="aurelle-gallery__controls">
                    <button
                      type="button"
                      aria-label="Previous gallery photos"
                      onClick={handleGalleryPrev}
                    >
                      <span aria-hidden="true">&lsaquo;</span>
                    </button>

                    <div className="aurelle-gallery__thumb-viewport">
                      <div
                        className="aurelle-gallery__thumb-track"
                        style={{
                          transform: `translateX(calc(-${thumbOffset} * (50% + 6px)))`,
                        }}
                      >
                        {WEDDING_DATA.gallery.map((photo, idx) => (
                          <button
                            key={photo.src}
                            type="button"
                            className={`aurelle-gallery__thumb${
                              idx === activeSlide ? ' is-active' : ''
                            }`}
                            onClick={() => goToSlide(idx)}
                            aria-label={`View gallery photo ${idx + 1}`}
                          >
                            <img src={photo.src} alt={photo.alt} referrerPolicy="no-referrer" />
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      aria-label="Next gallery photos"
                      onClick={handleGalleryNext}
                    >
                      <span aria-hidden="true">&rsaquo;</span>
                    </button>
                  </div>
                </div>
              </section>

              <div className="aurelle-gallery-gift-divider" aria-hidden="true" />

              {/* 8. Wedding Gift */}
              <section
                className="aurelle-gift"
                aria-label="Wedding gift section"
                data-aurelle-gift
              >
                <div className="aurelle-gift__background" aria-hidden="true" />
                <div className="aurelle-gift__content">
                  <p className="aurelle-gift__intro">{WEDDING_DATA.gift.wording}</p>
                  <h2>{WEDDING_DATA.gift.title}</h2>
                  <p className="aurelle-gift__headline">{WEDDING_DATA.gift.headline}</p>

                  <div className="aurelle-gift__panel">
                    {/* Tombol 1: Detail Rekening Bank */}
                    <details className="aurelle-gift__details">
                      <summary>View Bank Detail</summary>
                      <div className="aurelle-gift__accounts">
                        {WEDDING_DATA.gift.accounts.map((acc) => {
                          const isCopied = copiedAccountId === acc.id;
                          return (
                            <div key={acc.id} className="aurelle-gift__account">
                              <span>{acc.bankName}</span>
                              <div className="aurelle-gift__account-number">
                                <strong>{acc.accountNumber}</strong>
                                <button
                                  type="button"
                                  className={`aurelle-gift__copy${isCopied ? ' is-copied' : ''}`}
                                  onClick={() => void handleCopyAccount(acc.id, acc.accountNumber)}
                                  aria-label={`Copy ${acc.bankName} account number`}
                                  title={isCopied ? 'Copied!' : 'Copy Number'}
                                >
                                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                                    {isCopied ? (
                                      <path d="M5 12l5 5L20 7" />
                                    ) : (
                                      <>
                                        <path d="M9 9h10v10H9z" />
                                        <path d="M5 15H4V4h11v1" />
                                      </>
                                    )}
                                  </svg>
                                </button>
                              </div>
                              <p>a.n. {acc.accountHolder}</p>
                              {isCopied && (
                                <small className="aurelle-gift__copied-label">
                                  Account number copied
                                </small>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </details>

                    {/* Tombol 2: Detail Alamat Pengiriman (Item Gift) */}
                    <details className="aurelle-gift__details" style={{ marginTop: '1rem' }}>
                      <summary>Gift Delivery Detail</summary>
                      <div className="aurelle-gift__accounts">
                        <div className="aurelle-gift__account">
                          <span>{WEDDING_DATA.gift.giftAddress.label}</span>
                          <strong style={{ display: 'block', margin: '0.5rem 0' }}>
                            {WEDDING_DATA.gift.giftAddress.recipient}
                          </strong>
                          <p style={{ lineHeight: 1.6, marginBottom: '1rem' }}>
                            {WEDDING_DATA.gift.giftAddress.address}
                          </p>
                          <button
                            type="button"
                            className="aurelle-gift__copy"
                            style={{
                              width: 'auto',
                              padding: '0.6rem 1.25rem',
                              borderRadius: '999px',
                              fontSize: '0.75rem',
                              letterSpacing: '0.1em',
                              textTransform: 'uppercase',
                            }}
                            onClick={() => {
                              navigator.clipboard.writeText(
                                `${WEDDING_DATA.gift.giftAddress.recipient}\n${WEDDING_DATA.gift.giftAddress.address}`
                              );
                              alert('Alamat berhasil disalin!');
                            }}
                          >
                            Copy Address
                          </button>
                        </div>
                      </div>
                    </details>
                  </div>
                </div>
              </section>

              {/* 9. Wedding Wishes */}
              <section
                className="aurelle-wishes"
                aria-label="Wedding wishes section"
                data-aurelle-wishes
              >
                <div
                  className="aurelle-wishes__photo"
                  aria-hidden="true"
                  style={{ backgroundImage: `url(${WEDDING_DATA.couple.wishesPhoto})` }}
                />
                <div className="aurelle-wishes__shade" aria-hidden="true" />
                <div className="aurelle-wishes__card">
                  <h2>Wedding Wishes</h2>
                  <p className="aurelle-wishes__intro">
                    Leave a prayer and warm wish for our new journey.
                  </p>

                  <form className="aurelle-wishes__form" onSubmit={handleWishSubmit}>
                    <label>
                      <span>Your Name</span>
                      <input
                        type="text"
                        value={wishName}
                        onChange={(e) => setWishName(e.target.value)}
                        placeholder="Enter your name"
                        required
                      />
                    </label>
                    <label>
                      <span>Your Wish</span>
                      <textarea
                        rows={4}
                        maxLength={300}
                        value={wishMessage}
                        onChange={(e) => setWishMessage(e.target.value)}
                        placeholder="Share your wedding wishes..."
                        required
                      />
                    </label>
                    <button type="submit">Send Wishes</button>
                    {wishStatus && <p className="aurelle-wishes__status">{wishStatus}</p>}
                  </form>

                  <div className="aurelle-wishes__display">
                    <h3>Warm Wishes</h3>
                    <div className="aurelle-wishes__list" aria-label="Guest wishes">
                      {wishes.map((w) => (
                        <article key={w.id} className="aurelle-wishes__item">
                          <strong>{w.name}</strong>
                          <p>{w.message}</p>
                          <time dateTime={w.createdAt}>{w.createdAtLabel}</time>
                        </article>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* 10. Closing */}
              <section
                className="aurelle-closing"
                aria-label="Thank you section"
                data-aurelle-closing
              >
                <div className="aurelle-closing__envelope" aria-hidden="true" />
                <div className="aurelle-closing__note">
                  <h2>{WEDDING_DATA.closing.title}</h2>
                  <p>{WEDDING_DATA.closing.text}</p>
                </div>
                <div className="aurelle-closing__footer">
                  <p>{WEDDING_DATA.couple.displayNames}</p>
                  <div className="aurelle-closing__hearts" aria-hidden="true">
                    <span>&#9829;</span>
                    <span>&#9829;</span>
                    <span>&#9829;</span>
                  </div>
                  <small>{WEDDING_DATA.copyright}</small>
                  <small style={{ display: 'block', marginTop: '4px', opacity: 0.85 }}>
                    Personally Designed with Love
                  </small>
                </div>
              </section>
            </div>
          </div>
        </section>
      </main>

      {/* RSVP Confirmation Modal */}
      {rsvpModalOpen && (
        <div
          className="aurelle-rsvp-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="rsvp-confirm-title"
        >
          <div className="aurelle-rsvp-modal__card">
            <h3 id="rsvp-confirm-title">
              {rsvpAttendance === 'yes' ? 'Confirm Attendance' : 'Confirm RSVP'}
            </h3>
            <div className="aurelle-rsvp-modal__summary">
              <p>
                <strong>Name:</strong> {rsvpName.trim()}
              </p>
              {rsvpPhone.trim() && (
                <p>
                  <strong>Phone:</strong> {rsvpPhone.trim()}
                </p>
              )}
              <p>
                <strong>Attendance:</strong>{' '}
                {rsvpAttendance === 'yes' ? 'Yes, I Will Attend' : 'Unable to Attend'}
              </p>
              {rsvpAttendance === 'yes' && (
                <p>
                  <strong>Guests:</strong> {rsvpGuests || '1'}
                </p>
              )}
            </div>
            <div className="aurelle-rsvp-modal__actions">
              <button
                type="button"
                className="aurelle-rsvp-modal__button aurelle-rsvp-modal__button--primary"
                onClick={handleRsvpConfirm}
              >
                Confirm
              </button>
              <button
                type="button"
                className="aurelle-rsvp-modal__button"
                onClick={() => setRsvpModalOpen(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Gift Wishlist Reserve Modal */}
      {selectedGift && (
        <div className="aurelle-gift-claim-modal" role="dialog" aria-modal="true">
          <button
            type="button"
            className="aurelle-gift-claim-modal__backdrop"
            aria-label="Close gift reservation"
            onClick={() => setSelectedGift(null)}
          />
          <div className="aurelle-gift-claim-modal__card">
            <button
              type="button"
              className="aurelle-gift-claim-modal__close"
              aria-label="Close gift reservation"
              onClick={() => setSelectedGift(null)}
            >
              &times;
            </button>
            <span>Gift Wishlist</span>
            <h3>Reserve Gift</h3>
            <p>Reserve {selectedGift.title} for Ilham &amp; Winda?</p>
            <div className="aurelle-gift-claim-modal__identity">
              <label>
                <span>Your Name</span>
                <input
                  type="text"
                  maxLength={120}
                  autoComplete="name"
                  value={claimName}
                  onChange={(e) => setClaimName(e.target.value)}
                  placeholder="Enter your name"
                />
              </label>
            </div>
            <div className="aurelle-gift-claim-modal__actions">
              <button type="button" onClick={handleConfirmReserveGift}>
                Reserve Gift
              </button>
              <button type="button" onClick={() => setSelectedGift(null)}>
                Cancel
              </button>
            </div>
            {claimStatus && <p className="aurelle-gift-claim-modal__status">{claimStatus}</p>}
          </div>
        </div>
      )}
    </>
  );
}