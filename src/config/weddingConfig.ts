export interface WeddingEvent {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  time: string;
  venue: string;
  address: string;
  attire: string;
  highlights: string[];
  description: string;
  startIso: string;
  endIso: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
  aspect: 'portrait' | 'square' | 'landscape';
}

export interface SeededWish {
  id: string;
  name: string;
  relation: string;
  message: string;
  timestamp: string;
}

export interface WeddingConfig {
  bismillah: string;
  openingPhrase: string;
  hostIntroLine: string;
  hostResidence: string;
  invitationLead: string;
  monogram: string;
  sharingHappiness: string;
  contactNumbers: string[];
  bride: {
    fullName: string;
    shortName: string;
    title: string;
    parents: string;
    hometown: string;
  };
  groom: {
    fullName: string;
    shortName: string;
    title: string;
    parents: string;
    hometown: string;
  };
  ceremony: {
    isoDateTime: string;
    displayDate: string;
    hijriDate: string;
    dayAndTime: string;
    dayName: string;
    timeOnly: string;
    venueName: string;
    venueShort: string;
  };
  couple: {
    portraitSrc: string;
    portraitAlt: string;
    quote: string;
    quoteCitation: string;
    storyTitle: string;
    storyParagraphs: string[];
    milestones: { label: string; detail: string }[];
  };
  events: WeddingEvent[];
  venue: {
    name: string;
    addressLines: string[];
    fullAddress: string;
    photoSrc: string;
    photoAlt: string;
    mapEmbedUrl: string;
    directionsUrl: string;
    parkingNote: string;
  };
  gallery: GalleryPhoto[];
  rsvp: {
    whatsappNumber: string;
    hostDisplayName: string;
    deadlineText: string;
  };
  wishes: {
    presetBlessings: string[];
    seededWishes: SeededWish[];
  };
  music: {
    title: string;
    artist: string;
    audioSrc: string;
  };
  share: {
    title: string;
    defaultMessage: string;
    hashtags: string;
    cardImageSrc: string;
  };
}

export const weddingConfig: WeddingConfig = {
  bismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  openingPhrase: 'With the blessings of Almighty Allah',
  hostIntroLine: 'We, Mrs. Sulfath T H & Late K. Nazar',
  hostResidence: 'Thoufeeque Manzil, Arayankavu, Ernakulam',
  invitationLead:
    'Together with our families, we joyfully invite you to grace the occasion of the Nikah ceremony of our beloved daughter.',
  monogram: 'N & S',
  sharingHappiness: 'Neerungal, Plambath & Tharakasseril Families',
  contactNumbers: ['9633881882', '9847071015', '9995444232'],

  bride: {
    fullName: 'Dr Nazrin Nazar',
    shortName: 'Dr Nazrin',
    title: 'D/o Mrs. Sulfath T H & Late K. Nazar',
    parents: 'Thoufeeque Manzil, Arayankavu, Ernakulam',
    hometown: 'Arayankavu, Ernakulam',
  },

  groom: {
    fullName: 'Shamnaz Syphudeen',
    shortName: 'Shamnaz',
    title: 'S/o Mr. Syphudeen M M & Mrs. Sheharban Syphudeen',
    parents: 'Mudoor House, Appanchira, Kottayam',
    hometown: 'Appanchira, Kottayam',
  },

  ceremony: {
    isoDateTime: '2027-01-10T11:30:00+05:30',
    displayDate: '10 January 2027',
    hijriDate: 'Insha Allah',
    dayAndTime: 'Sunday • 11:30 AM (IST)',
    dayName: 'Sunday',
    timeOnly: '11:30 AM (IST)',
    venueName: 'Cochin International Cruise Terminal',
    venueShort: 'Kochi, Kerala',
  },

  couple: {
    portraitSrc: '/images/couple-portrait.png',
    portraitAlt:
      'Portrait sketch of Dr Nazrin Nazar and Shamnaz Syphudeen in traditional Kerala wedding attire',
    quote: '“And We created you in pairs.”',
    quoteCitation: 'Surah An-Naba • 78:8',
    storyTitle: 'Two Hearts Guided by Grace',
    storyParagraphs: [
      'With the prayers of the Thoufeeque Manzil family in Ernakulam and Mudoor House in Kottayam, and the shared joy of the Neerungal, Plambath, and Tharakasseril families, Dr Nazrin Nazar and Shamnaz Syphudeen begin a new chapter blessed by faith and family warmth.',
      'Surrounded by loved ones along the serene waterfront of Kochi, they look forward to celebrating their Nikah with gratitude, sincere Du’as, and timeless Kerala hospitality.',
    ],
    milestones: [
      { label: 'Bride’s Home', detail: 'Arayankavu, Ernakulam' },
      { label: 'Groom’s Home', detail: 'Appanchira, Kottayam' },
      { label: 'Nikah Mubarak', detail: '10 Jan 2027 • Kochi' },
    ],
  },

  events: [
    {
      id: 'nikah',
      title: 'Nikah Ceremony',
      subtitle: 'Sacred Covenant & Blessings (Insha Allah)',
      date: 'Sunday, 10 January 2027',
      time: '11:30 AM',
      venue: 'Cochin International Cruise Terminal',
      address: 'Willingdon Island, Kochi, Ernakulam, Kerala',
      attire: 'Traditional Kerala Festive, Ivory & Soft Pastels',
      highlights: [
        'Khutbah-e-Nikah & Sacred Vows at 11:30 AM',
        'Warm Welcome by Neerungal, Plambath & Tharakasseril Families',
        'Traditional Malabar Wedding Feast',
      ],
      description:
        'Insha Allah, join Mrs. Sulfath T H and the families at Cochin International Cruise Terminal, Kochi on Sunday, 10 January 2027 at 11:30 AM to witness the blessed Nikah ceremony of Dr Nazrin Nazar & Shamnaz Syphudeen.',
      startIso: '2027-01-10T11:30:00+05:30',
      endIso: '2027-01-10T14:30:00+05:30',
    },
  ],

  venue: {
    name: 'Cochin International Cruise Terminal, Kochi',
    addressLines: [
      'Samudrika / Willingdon Island Waterfront',
      'Kochi, Ernakulam, Kerala, India',
    ],
    fullAddress: 'Cochin International Cruise Terminal, Kochi, Kerala',
    photoSrc: '/images/venue-palace.svg',
    photoAlt:
      'Illustration of the waterfront wedding pavilion for Cochin International Cruise Terminal, Kochi',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Cochin+International+Cruise+Terminal+Kochi&t=&z=14&ie=UTF8&iwloc=&output=embed',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Cochin+International+Cruise+Terminal+Kochi',
    parkingNote:
      'For assistance or directions, call 9633881882, 9847071015, or 9995444232.',
  },

  gallery: [
    {
      id: 'couple-sketch',
      src: '/images/couple-portrait.png',
      alt: 'Portrait sketch of Dr Nazrin Nazar and Shamnaz Syphudeen',
      caption: 'Dr Nazrin & Shamnaz',
      category: 'The Couple',
      aspect: 'portrait',
    },
    {
      id: 'nikah-arch',
      src: '/images/gallery-nikah.svg',
      alt: 'Scalloped Islamic arch adorned with blush roses and ivory drapes for the Nikah ceremony',
      caption: 'The Nikah Arch in Blush & Gold',
      category: 'Ceremony',
      aspect: 'portrait',
    },
    {
      id: 'mailanchi',
      src: '/images/gallery-mehendi.svg',
      alt: 'Bridal hands adorned with traditional Kerala Mailanchi henna, gold bangles, and white jasmine',
      caption: 'Mailanchi & Mullappoo Jasmine',
      category: 'Tradition',
      aspect: 'square',
    },
    {
      id: 'hospitality',
      src: '/images/gallery-hospitality.svg',
      alt: 'Traditional brass rosewater sprinkler, Medjool dates tray, and ivory calligraphy card',
      caption: 'Kerala Rosewater & Dates Welcome',
      category: 'Hospitality',
      aspect: 'square',
    },
    {
      id: 'reception-tables',
      src: '/images/gallery-reception.svg',
      alt: 'Wedding reception tablescape with fairy lights, blush roses, and gold flatware',
      caption: 'Kochi Waterfront Celebration',
      category: 'Reception',
      aspect: 'portrait',
    },
    {
      id: 'rings-flatlay',
      src: '/images/gallery-rings.svg',
      alt: 'Gold wedding bands, champagne wax seal, cotton deckle-edge stationery, and garden roses',
      caption: 'Keepsakes & Wax-Sealed Vows',
      category: 'Details',
      aspect: 'square',
    },
  ],

  rsvp: {
    whatsappNumber: '919633881882',
    hostDisplayName:
      'Mrs. Sulfath T H & Family • Neerungal, Plambath & Tharakasseril Families',
    deadlineText:
      'Kindly confirm your presence for Sunday, 10 January 2027 (Ph: 9633881882, 9847071015, 9995444232)',
  },

  wishes: {
    presetBlessings: [
      'BarakAllahu lakuma wa baraka ‘alaykuma wa jama‘a baynakuma fi khayr.',
      'May Almighty Allah bless Dr Nazrin & Shamnaz with endless barakah, warmth, and tranquility.',
      'Nikah Mubarak! Wishing both families a joyful and memorable celebration in Kochi.',
    ],
    seededWishes: [
      {
        id: 'seed-1',
        name: 'Neerungal & Plambath Families',
        relation: 'Ernakulam',
        message:
          'BarakAllahu lakuma wa baraka ‘alaykuma! Praying that Almighty Allah showers endless peace, joy, and barakah upon Dr Nazrin & Shamnaz.',
        timestamp: 'Family Blessing',
      },
      {
        id: 'seed-2',
        name: 'Tharakasseril Family',
        relation: 'Kottayam & Kochi',
        message:
          'Heartfelt Nikah Mubarak to dear Dr Nazrin & Shamnaz! Looking forward to welcoming everyone at Cochin International Cruise Terminal.',
        timestamp: 'Family Blessing',
      },
    ],
  },

  music: {
    title: 'Malabar Jasmine Harp',
    artist: 'Traditional Instrumental Loop',
    audioSrc: '/audio/wedding-melody.wav',
  },

  share: {
    title: 'Nikah Invitation — Dr Nazrin Nazar & Shamnaz Syphudeen',
    defaultMessage:
      'Assalamu Alaikum! We, Mrs. Sulfath T H & Late K. Nazar (Thoufeeque Manzil, Arayankavu, Ernakulam), cordially invite you to the Nikah ceremony of Dr Nazrin Nazar & Shamnaz Syphudeen on Sunday, 10 January 2027 at 11:30 AM at Cochin International Cruise Terminal, Kochi. View the invitation here:',
    hashtags: '#DrNazrinAndShamnaz #NikahMubarak #KochiWedding',
    cardImageSrc: '/invitation-card.png',
  },
};
