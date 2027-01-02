export interface StoryItem {
  date: string;
  title: string;
  body: string;
}

export interface EventItem {
  id: 'ceremony' | 'reception';
  title: string;
  dateDisplay: string;
  day: string;
  note?: string;
  timeDisplay: string;
  venue: string;
  address: string;
  mapsUrl: string;
  calendar: {
    monthLabel: string;
    startOffset: number; // 0 = Sun, 1 = Mon, 2 = Tue... June 1, 2027 is Tuesday (2)
    daysInMonth: number;
    markedDay: number;
  };
}

export interface BankAccount {
  id: string;
  bankName: string;
  accountNumber: string;
  accountHolder: string;
}

export interface WishlistItem {
  id: string;
  title: string;
  priceLabel: string;
  description: string;
  quantityNeeded: number;
  illustration: 'airfryer' | 'bedsheet' | 'tea';
}

export interface WishEntry {
  id: string;
  name: string;
  message: string;
  createdAt: string;
  createdAtLabel: string;
}

export const WEDDING_DATA = {
  title: 'Ilham & Winda Wedding Invitation',
  wording: 'THE WEDDING OF',
  coverDate: '13 JUNE 2027',
  defaultGuest: 'DEAR MR. OKATVIAWAN ARIF',
  musicUrl: '/assets/music-romance.mp3',
  musicTitle: 'Romance Piano',
  musicArtist: 'Wedding Instrumental',
  copyright: '© I & W Project',
  couple: {
    shortGroom: 'Ilham',
    shortBride: 'Winda',
    displayNames: 'Ilham & Winda',
    bride: {
      fullName: 'Winda Amelia Utami, S. Pd.',
      childLabel: 'Daughter of',
      parentsLine1: 'Mr. Subarna &',
      parentsLine2: 'Mrs. Nendah',
      photo: '/assets/memoir-gallery-8.jpg',
    },
    groom: {
      fullName: 'Ilham Nurkholis Majid, S. Pd., Gr.',
      childLabel: 'Son of',
      parentsLine1: 'Mr. Asro &',
      parentsLine2: 'Mrs. Ratminah',
      photo: '/assets/memoir-gallery-2.jpg',
    },
    heroPhoto: '/assets/memoir-gallery-hero-2.jpg',
    storyEndingPhoto: '/assets/memoir-gallery-1.jpg',
    wishesPhoto: '/assets/memoir-gallery-8.jpg',
  },
  scripture: {
    text: "And of His (Allah's) signs is that He created for you from yourselves mates, that you may find tranquility in them, and He placed between you affection and mercy. Indeed, in that are signs for a people who give thought.",
    reference: 'QS. Ar-Rum: 21',
  },
  story: {
    title: 'Our Story',
    items: [
      {
        date: 'Feb 2025',
        title: 'The First Hello',
        body: 'Perhaps it was never just a coincidence. Within the walls of Ar-Rahmah, two paths quietly crossed, as destiny began writing a beautiful story neither heart knew would one day become their forever.',
      },
      {
        date: 'Dec 2026',
        title: 'Growing Together',
        body: 'What began as a simple encounter slowly blossomed into something beautiful. Through time, love, and every little journey, two hearts grew closer, until a simple feeling became a promise of forever.',
      },
      {
        date: 'Jun 2027',
        title: 'A New Chapter',
        body: 'And what destiny once brought together, love has now chosen to unite. With grateful hearts and faith in forever, two souls turn the page, embracing a lifetime of love, their hearts forever intertwined.',
      },
    ] as StoryItem[],
  },
  events: [
    {
      id: 'ceremony',
      title: 'Akad Ceremony',
      dateDisplay: '12 . 06 . 27',
      day: 'Saturday',
      note: 'Family only',
      timeDisplay: '07.30 - 10.00 WIB',
      venue: "Bride's Home",
      address: 'Desa Sasagaran, Kec. Kebonpedes, Kabupaten Sukabumi, Jawa Barat 43194',
      mapsUrl: 'https://share.google/kZelQA626bk1tS6sl',
      calendar: {
        monthLabel: 'June 2027',
        startOffset: 2, // June 1, 2027 is Tuesday
        daysInMonth: 30,
        markedDay: 12, // June 12, 2027 is Saturday
      },
    },
    {
      id: 'reception',
      title: 'Wedding Reception',
      dateDisplay: '12 . 06 . 27',
      day: 'Saturday',
      timeDisplay: '11.00 - 14.30 WIB',
      venue: "Bride's Home",
      address: 'Desa Sasagaran, Kec. Kebonpedes, Kabupaten Sukabumi, Jawa Barat 43194',
      mapsUrl: 'https://share.google/kZelQA626bk1tS6sl',
      calendar: {
        monthLabel: 'June 2027',
        startOffset: 2,
        daysInMonth: 30,
        markedDay: 12,
      },
    },
  ] as EventItem[],
  gallery: [
    {
      src: '/assets/memoir-gallery-hero-2.jpg',
      alt: 'Ilham & Winda portrait together',
    },
    {
      src: '/assets/memoir-gallery-1.jpg',
      alt: 'Ilham & Winda romantic moment together',
    },
    {
      src: '/assets/memoir-gallery-3.jpg',
      alt: 'Ilham & Winda sharing a warm smile',
    },
    {
      src: '/assets/memoir-gallery-8.jpg',
      alt: 'Winda Amelia Utami solo portrait',
    },
    {
      src: '/assets/memoir-gallery-2.jpg',
      alt: 'Ilham Nurkholis Majid solo portrait',
    },
    {
      src: '/assets/memoir-gallery-4.jpg',
      alt: 'Ilham & Winda timeless portrait',
    },
    {
      src: '/assets/memoir-gallery-5.jpg',
      alt: 'Ilham & Winda walking hand in hand',
    },
    {
      src: '/assets/memoir-gallery-6.jpg',
      alt: 'Ilham & Winda serene pre-wedding portrait',
    },
    {
      src: '/assets/memoir-gallery-7.jpg',
      alt: 'Ilham & Winda classic editorial moment',
    },
    {
      src: '/assets/memoir-gallery-9.jpg',
      alt: 'Ilham & Winda intimate close-up',
    },
    {
      src: '/assets/memoir-gallery-10.jpg',
      alt: 'Ilham & Winda cherished memory together',
    },
  ],
  gift: {
    title: 'Wedding Gift',
    headline: 'With Love and Gratitude',
    wording: 'Your presence at our wedding is the greatest gift we could ask for. For those who wish to send a token of love, this section is provided for your convenience.',
    accounts: [
      {
        id: 'muamalat-winda',
        bankName: 'Bank Muamalat',
        accountNumber: '3360014686',
        accountHolder: 'Winda Amelia Utami',
      },
      {
        id: 'seabank-ilham',
        bankName: 'Bank Seabank',
        accountNumber: '901747155367',
        accountHolder: 'Ilham Nurkholis Majid',
      },
    ] as BankAccount[],
  giftAddress: {
    label: 'ITEM GIFT',
    recipient: 'Warung Bu Nendah (Winda)',
    address: 'Jl. Babakan Terep, Gg. Babakan Teurep, RT.1/RW.2, Kp Cikaret Hilir, Sasagaran',
  },  
  },
  initialWishes: [] as WishEntry[],
  closing: {
    title: 'Thank You',
    text: 'We look forward to celebrating this joyful moment with you. Your presence and prayers mean so much to us as we begin this beautiful new chapter together.',
  },
};
