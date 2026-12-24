import menBeardImg from '../assets/images/men_beard_1797869537611.jpg';
import menColorImg from '../assets/images/men_color_1797869541083.jpg';
import menDropFadeImg from '../assets/images/men_drop_fade_1797869537751.jpg';
import menFacialImg from '../assets/images/men_facial_1797869538138.jpg';
import menGroomImg from '../assets/images/men_groom_1797869541114.jpg';
import menHaircutImg from '../assets/images/men_haircut_1797869536397.jpg';
import menScalpImg from '../assets/images/men_scalp_1797869538196.jpg';
import whyExperienceImg from '../assets/images/why_experience_1797869587048.jpg';
import whyHygieneImg from '../assets/images/why_hygiene_1797869588176.jpg';
import whyProductsImg from '../assets/images/why_products_1797869585657.jpg';
import whyStaffImg from '../assets/images/why_staff_1797869587054.jpg';
import womenFestiveImg from '../assets/images/women_festive_1797869587047.jpg';
import womenProteinImg from '../assets/images/women_protein_1797869585283.jpg';

export interface ServiceItem {
  id: string;
  title: string;
  bookingValue: string;
  duration: string;
  description: string;
  image: string;
  video?: string;
  alt: string;
}

export interface GalleryItem {
  id: string;
  category: 'photos' | 'videos';
  group: 'photography' | 'mens-reels' | 'womens-reels';
  type: 'image' | 'video';
  title: string;
  caption: string;
  src: string;
  alt: string;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  icon: 'verified' | 'sanitizer' | 'diamond' | 'chair';
}

export interface ReviewItem {
  id: string;
  author: string;
  service: string;
  rating: number;
  text: string;
  date: string;
}

export interface SavedBooking {
  id: string;
  name: string;
  phone: string;
  service: string;
  date: string;
  slot: string;
  message: string;
  createdAt: string;
}

export const SALON_CONTACT = {
  brandName: "Sagar's Unisex Salon",
  tagline: 'Look Good... Feel Great...',
  subtitle: 'For Men & Women',
  address: 'Sangamner, Maharashtra 422605',
  hours: 'Daily · 10:00 AM – 9:00 PM',
  phoneDisplay: '+91 88068 07937',
  phoneDigits: '918806807937',
  instagramHandle: 'sagars_unisex_salon',
  instagramUrl:
    'https://www.instagram.com/sagars_unisex_salon?utm_source=ig_web_button_share_sheet&bqrl=ZDNlZDc0MzIxNw==',
  mapsUrl: 'https://maps.app.goo.gl/rxzkuLr6Zj1Avq1i8',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=19.5771867,74.2003287&z=17&output=embed',
  coordinates: '19.577187, 74.200329',
};

export const BRAND_ASSETS = {
  logo: '/assets/aistudio/logo1_f338a61c.PNG',
  heroBanner: '/assets/aistudio/Cover_page_bc4bcb7c.png',
  founderCertification: '/assets/aistudio/Screenshot_2026-12-18_211711_83ee84e2.png',
};

export const MENS_SERVICES: ServiceItem[] = [
  {
    id: 'men-haircut',
    title: 'Haircut & Precision Fade',
    bookingValue: 'Haircut & Styling',
    duration: '40 min',
    description:
      'Tailored scissor cuts, sharp skin fades, and executive blowout styling crafted for your face structure.',
    image: menHaircutImg,
    alt: "Men's Textured Crop Fade and Beard Grooming at Sagar's Unisex Salon",
  },
  {
    id: 'men-beard',
    title: 'Beard Grooming & Ritual',
    bookingValue: 'Beard Grooming',
    duration: '30 min',
    description:
      'Sculpted beard shaping, crisp straight-razor line-ups, aromatic hot towels, and nourishing beard oils.',
    image: menBeardImg,
    alt: "Men's Luxury Beard Grooming and Hot Towel Ritual at Sagar's Unisex Salon",
  },
  {
    id: 'men-color',
    title: "Men's Color & Camo",
    bookingValue: 'Hair Color & Highlights',
    duration: '55 min',
    description:
      'Ammonia-free global color, natural grey blending, and subtle dimension for a fresh, effortless finish.',
    image: menColorImg,
    alt: "Men's Textured Hair Color and Dimension at Sagar's Unisex Salon",
  },
  {
    id: 'men-facial',
    title: "Men's Facial & Detox",
    bookingValue: 'Facial & Skin Care',
    duration: '50 min',
    description:
      'Deep-pore charcoal cleansing, de-tanning therapy, and hydrating skin renewal tailored for men.',
    image: menFacialImg,
    alt: "Men's Detox Facial and Skin Care at Sagar's Unisex Salon",
  },
  {
    id: 'men-scalp',
    title: 'Scalp Spa & Therapy',
    bookingValue: 'Hair Spa & Treatment',
    duration: '45 min',
    description:
      'Stress-relieving head massage, revitalizing scalp detox, and steam hydration to strengthen roots.',
    image: menScalpImg,
    alt: "Men's Scalp Spa and Hair Nourishment at Sagar's Unisex Salon",
  },
  {
    id: 'men-groom',
    title: 'Groom Luxury Package',
    bookingValue: 'Bridal & Groom Makeup',
    duration: '120 min',
    description:
      'Complete wedding-ready grooming with signature hairstyling, beard sculpting, and radiant glow facial.',
    image: menGroomImg,
    alt: "Groom Luxury Pre-Wedding Package at Sagar's Unisex Salon",
  },
  {
    id: 'men-drop-fade',
    title: 'Drop Fade & V-Nape Cut',
    bookingValue: 'Haircut & Styling',
    duration: '45 min',
    description:
      'Clean temple-to-nape drop fade with sculpted V-neckline detailing and seamless beard blending.',
    image: menDropFadeImg,
    alt: "Men's Drop Fade and V-Nape Styling at Sagar's Unisex Salon",
  },
  {
    id: 'men-video-hydra-led',
    title: "Men's Hydra & LED Facial",
    bookingValue: 'Facial & Skin Care',
    duration: '60 min',
    description:
      'Deep-cleansing hydra facial paired with alternating green and red LED light therapy to soothe skin, calm redness, and restore natural radiance.',
    image: '',
    video: '/assets/aistudio/men_hydra_c87efa47.mp4',
    alt: "Men's hydra and LED dome light therapy facial video at Sagar's Unisex Salon",
  },
  {
    id: 'men-video-studio-grooming',
    title: 'In-Studio Grooming & Styling',
    bookingValue: 'Haircut & Styling',
    duration: '45 min',
    description:
      'Live look inside our men’s styling floor featuring tailored haircuts, hair care prep, and precision finishing at every chair.',
    image: '',
    video: '/assets/aistudio/WhatsApp_Video_2026-12-21_at_8.24.28_PM_0c23942a.mp4',
    alt: "Men's in-studio haircut and grooming session video at Sagar's Unisex Salon",
  },
  {
    id: 'men-video-led-mask',
    title: 'LED Mask Glow Therapy',
    bookingValue: 'Facial & Skin Care',
    duration: '45 min',
    description:
      'Targeted multi-color LED face mask treatment designed to revitalize dull skin, refine texture, and boost post-facial glow.',
    image: '',
    video: '/assets/aistudio/WhatsApp_Video_2026-12-21_at_8.25.36_PM_5621967e.mp4',
    alt: "Men's LED mask glow therapy facial video at Sagar's Unisex Salon",
  },
];

export const WOMENS_SERVICES: ServiceItem[] = [
  {
    id: 'women-layered',
    title: 'Layered Cut & Blowout',
    bookingValue: 'Haircut & Styling',
    duration: '60 min',
    description:
      'Bespoke feathered layers, bounce-filled blowouts, and effortless movement tailored to your hair texture.',
    image: '/assets/aistudio/Screenshot_2026-12-18_214749_c4a7e178.png',
    alt: "Women's Layered Haircut and Voluminous Blowout at Sagar's Unisex Salon",
  },
  {
    id: 'women-protein',
    title: 'Protein Hair Treatment',
    bookingValue: 'Hair Treatments',
    duration: '120 min',
    description:
      'Intensive protein infusion that restores strength, reduces frizz and dryness, and leaves mirror-like shine.',
    image: womenProteinImg,
    alt: "Protein Hair Treatment for Smooth and Shiny Hair at Sagar's Unisex Salon",
  },
  {
    id: 'women-keratin',
    title: 'Protein & Keratin Smoothing',
    bookingValue: 'Hair Spa & Treatment',
    duration: '150 min',
    description:
      'Advanced smoothing and bond-repair therapy transforming dry, frizzy curls into sleek, shiny, manageable hair.',
    image: '/assets/aistudio/Screenshot_2026-12-18_214609_2396f34c.png',
    alt: "Protein and keratin smoothing before and after transformation at Sagar's Unisex Salon",
  },
  {
    id: 'women-bridal',
    title: 'Traditional Bridal Makeup',
    bookingValue: 'Bridal & Groom Makeup',
    duration: '180 min',
    description:
      'HD and airbrush bridal artistry, floral hairstyling, and precision saree draping built to last all day.',
    image: '/assets/aistudio/Screenshot_2026-12-18_211456_a33bc81e.png',
    alt: "Traditional Bridal Makeup and Draping at Sagar's Unisex Salon",
  },
  {
    id: 'women-reception',
    title: 'Royal Glam & Reception',
    bookingValue: 'Bridal & Groom Makeup',
    duration: '150 min',
    description:
      'Luminous reception glam, sculpted updos, and custom eye artistry designed for evening spotlight.',
    image: '/assets/aistudio/Screenshot_2026-12-18_211536_dc3cc812.png',
    alt: "Royal Bridal Glam and Hair Artistry at Sagar's Unisex Salon",
  },
  {
    id: 'women-haldi-bridal',
    title: 'Signature Bridal & Haldi Look',
    bookingValue: 'Bridal & Groom Makeup',
    duration: '150 min',
    description:
      'Vibrant haldi and traditional Maharashtrian bridal styling with floral jewelry placement, flawless finish, and saree draping.',
    image: '/assets/aistudio/Screenshot_2026-12-18_211621_4049a091.png',
    alt: "Signature Bridal and Haldi Makeup at Sagar's Unisex Salon",
  },
  {
    id: 'women-festive',
    title: 'Festive Makeover & Glow',
    bookingValue: 'Facial & Skin Care',
    duration: '90 min',
    description:
      'Radiant party makeup, glow facials, and occasion hairstyling for sangeet, engagements, and celebrations.',
    image: womenFestiveImg,
    alt: "Festive Makeover and Skin Glow at Sagar's Unisex Salon",
  },
  {
    id: 'women-video-smoothing',
    title: 'Silky Hair Smoothing',
    bookingValue: 'Hair Spa & Treatment',
    duration: '150 min',
    description:
      'Advanced smoothing and frizz-control therapy that transforms dry hair into sleek, glossy, manageable silk with lasting shine.',
    image: '',
    video:
      '/assets/aistudio/AQOH-mSbYRPbMvI3ddZ92UGLJjllr_S6IwwQlDY6MSMt7HFXc-rrzIuAWZBojDQscPrJf4RVfV3y_CSsKb_9haaxNW8vM0dlKWXps0k_60101564.mp4',
    alt: "Silky hair smoothing transformation video at Sagar's Unisex Salon",
  },
  {
    id: 'women-video-layered-cut',
    title: 'Layered Cut & Volume Bounce',
    bookingValue: 'Haircut & Styling',
    duration: '60 min',
    description:
      'Precision feathered layers paired with a bouncy salon blowout for natural volume, movement, and effortless everyday styling.',
    image: '',
    video:
      '/assets/aistudio/AQOrEML5l-aLowIRaeFVCSCglXzbOCNxTPylIPPCB-hkHgM-eW5Du_Yz8OBI7JmRlnHri0iNkboNu1MRO9bAg7gYl1bdeSTswqqqrKg_baef5453.mp4',
    alt: "Women's layered haircut and volume blowout video at Sagar's Unisex Salon",
  },
  {
    id: 'women-video-protein',
    title: 'Protein Hair Therapy',
    bookingValue: 'Hair Treatments',
    duration: '120 min',
    description:
      'Deep protein infusion that strengthens fragile strands, tames frizz, and delivers smooth, mirror-like shine from root to tip.',
    image: '',
    video: '/assets/aistudio/protain_8c3287ce.mp4',
    alt: "Protein hair treatment video showcase at Sagar's Unisex Salon",
  },
  {
    id: 'women-video-hydra-facial',
    title: 'Hydra Facial Therapy',
    bookingValue: 'Facial & Skin Care',
    duration: '60 min',
    description:
      'Deep-cleansing hydration facial that removes blackheads and whiteheads, boosts instant radiance, softens fine lines, and suits all skin types.',
    image: '',
    video: '/assets/aistudio/hydra_facial__39e3f76f.mp4',
    alt: "Hydra facial benefits video at Sagar's Unisex Salon",
  },
  {
    id: 'women-video-led-therapy',
    title: 'LED Light Therapy Facial',
    bookingValue: 'Facial & Skin Care',
    duration: '45 min',
    description:
      'Targeted multi-color LED skin therapy — red for anti-aging, purple for acne healing, green for dark spots and even tone, and blue for breakout control.',
    image: '',
    video: '/assets/aistudio/hydra_f2de3c5f.mp4',
    alt: "LED light therapy facial video at Sagar's Unisex Salon",
  },
];

export const MENS_REELS: GalleryItem[] = [
  {
    id: 'men-reel-1',
    category: 'videos',
    group: 'mens-reels',
    type: 'video',
    title: 'Precision Fade & Styling',
    caption: "Men's Precision Fade, Scissor Work & Blowout Transformation",
    src: '/assets/aistudio/AQMIaGRL1kFwdyxcQewOfEBHdDTRzRrfQRut0IhvaeuCgzLVlwqHv7LlYSFJ_q6d6tLeFv3v4IURrrPLVBzI3eJCIaasyFoXiVGUu68_02fe6ee0.mp4',
    alt: "Men's precision fade haircut and styling reel at Sagar's Unisex Salon",
  },
];

export const WOMENS_REELS: GalleryItem[] = [
  {
    id: 'women-reel-1',
    category: 'videos',
    group: 'womens-reels',
    type: 'video',
    title: 'Makeup & Hair Styling Session',
    caption: 'Makeup Time — Bridal Hair & Makeup Session at the Studio',
    src: '/assets/aistudio/AQOCfMU0wWo5e9saaL8NeZZe4dsloS9PjvsY3CrPF56qv643zAYtDg6pdwXBqXjMFTAzHlANh-_xm9qd_n9O2wiKFMOnnDMwzgiWLeM_b6fbae32.mp4',
    alt: "Women's makeup and hair styling session reel at Sagar's Unisex Salon",
  },
  {
    id: 'women-reel-2',
    category: 'videos',
    group: 'womens-reels',
    type: 'video',
    title: 'Silky Smoothing Transformation',
    caption: 'Protein & Keratin Smoothing — Mirror-Shine Finish',
    src: '/assets/aistudio/AQOH-mSbYRPbMvI3ddZ92UGLJjllr_S6IwwQlDY6MSMt7HFXc-rrzIuAWZBojDQscPrJf4RVfV3y_CSsKb_9haaxNW8vM0dlKWXps0k_60101564.mp4',
    alt: "Women's silky smooth hair transformation reel at Sagar's Unisex Salon",
  },
  {
    id: 'women-reel-3',
    category: 'videos',
    group: 'womens-reels',
    type: 'video',
    title: 'Layered Cut & Volume Bounce',
    caption: 'Precision Layered Haircut — Voluminous Blowout Reveal',
    src: '/assets/aistudio/AQOrEML5l-aLowIRaeFVCSCglXzbOCNxTPylIPPCB-hkHgM-eW5Du_Yz8OBI7JmRlnHri0iNkboNu1MRO9bAg7gYl1bdeSTswqqqrKg_baef5453.mp4',
    alt: "Women's layered haircut and bounce blowout reel at Sagar's Unisex Salon",
  },
  {
    id: 'women-reel-4',
    category: 'videos',
    group: 'womens-reels',
    type: 'video',
    title: 'Nauvari Bridal Transformation',
    caption: 'Traditional Maharashtrian Nauvari Bridal Makeup & Draping',
    src: '/assets/aistudio/AQPcilpZ8irlmswhrMXMGUDvAutByT-ffEpFBbrdIIU5z0l2k1UAgL06y3wvs1PrQYHg36N05-TTsNKtG3tHew60NqbqrMd35qZBezQ_1fcda039.mp4',
    alt: "Traditional bridal makeup transformation reel at Sagar's Unisex Salon",
  },
];

export const GALLERY_PHOTOS: GalleryItem[] = [
  {
    id: 'photo-1',
    category: 'photos',
    group: 'photography',
    type: 'image',
    title: 'Traditional Bridal Look',
    caption: 'Traditional Bridal Styling & Makeup',
    src: '/assets/aistudio/Screenshot_2026-12-18_211456_a33bc81e.png',
    alt: "Traditional Bridal Styling and Makeup at Sagar's Unisex Salon",
  },
  {
    id: 'photo-2',
    category: 'photos',
    group: 'photography',
    type: 'image',
    title: 'Royal Bridal Glam',
    caption: 'Royal Bridal Glam & Hair Artistry',
    src: '/assets/aistudio/Screenshot_2026-12-18_211536_dc3cc812.png',
    alt: "Royal Bridal Glam and Hair Artistry at Sagar's Unisex Salon",
  },
  {
    id: 'photo-3',
    category: 'photos',
    group: 'photography',
    type: 'image',
    title: 'Signature Bridal Artistry',
    caption: 'Signature Bridal Makeup & Draping',
    src: '/assets/aistudio/Screenshot_2026-12-18_211621_4049a091.png',
    alt: "Signature Bridal Makeup and Hair Styling at Sagar's Unisex Salon",
  },
  {
    id: 'photo-4',
    category: 'photos',
    group: 'photography',
    type: 'image',
    title: 'Festive & Bridal Glow',
    caption: 'Festive & Bridal Makeover',
    src: womenFestiveImg,
    alt: "Festive and Bridal Makeover at Sagar's Unisex Salon",
  },
  {
    id: 'photo-5',
    category: 'photos',
    group: 'photography',
    type: 'image',
    title: 'Protein Treatment Result',
    caption: 'Protein Treatment — Smooth, Shiny & Healthy Hair Transformation',
    src: '/assets/aistudio/Screenshot_2026-12-18_214609_2396f34c.png',
    alt: "Protein Treatment before and after hair transformation at Sagar's Unisex Salon",
  },
  {
    id: 'photo-6',
    category: 'photos',
    group: 'photography',
    type: 'image',
    title: 'Layered Cut & Styling',
    caption: 'Precision Layered Haircut & Voluminous Styling',
    src: '/assets/aistudio/Screenshot_2026-12-18_214749_c4a7e178.png',
    alt: "Layered haircut and voluminous blowout styling at Sagar's Unisex Salon",
  },
  {
    id: 'photo-7',
    category: 'photos',
    group: 'photography',
    type: 'image',
    title: 'Silk Protein Finish',
    caption: 'Protein Hair Treatment — Smoother Texture & Natural Shine',
    src: womenProteinImg,
    alt: "Protein hair treatment sleek finish at Sagar's Unisex Salon",
  },
];

export const WHY_CHOOSE_US: WhyChooseItem[] = [
  {
    id: 'staff',
    title: 'Experienced Staff',
    description:
      'Certified stylists and makeup artists trained in modern hair science and traditional bridal craft.',
    image: whyStaffImg,
    alt: "Experienced hairstylist cutting hair with precision scissors and comb at Sagar's Unisex Salon",
    icon: 'verified',
  },
  {
    id: 'hygiene',
    title: 'Strict Hygiene',
    description:
      'Sanitized tools, single-use grooming essentials, and spotless stations before every client visit.',
    image: whyHygieneImg,
    alt: 'Sanitized stainless steel salon shears, combs, and brushes on a clean station mat',
    icon: 'sanitizer',
  },
  {
    id: 'products',
    title: 'Premium Products',
    description:
      'Authentic salon-grade formulations for lasting color vibrancy, scalp health, and luminous skin.',
    image: whyProductsImg,
    alt: 'Authentic salon-grade professional hair care formulation bottle',
    icon: 'diamond',
  },
  {
    id: 'experience',
    title: 'Luxury Experience',
    description:
      'Warm hospitality, unhurried consultations, and a serene ambiance designed for total relaxation.',
    image: whyExperienceImg,
    alt: 'Modern luxury salon interior with sleek styling chairs and illuminated round vanity mirror',
    icon: 'chair',
  },
];

export const CLIENT_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Priya Kulkarni',
    service: 'Bridal Makeup & Draping',
    rating: 5,
    text: 'My wedding look stayed fresh and radiant from the morning ceremony through the evening reception. The team listened carefully to every detail of my saree drape and hairstyling.',
    date: 'Nov 2026',
  },
  {
    id: 'rev-2',
    author: 'Rohan Deshmukh',
    service: 'Precision Fade & Beard Ritual',
    rating: 5,
    text: 'Easily the sharpest skin fade and beard line-up in town. Clean stations, warm towels, and zero rushing—my go-to studio every three weeks.',
    date: 'Oct 2026',
  },
  {
    id: 'rev-3',
    author: 'Snehal Joshi',
    service: 'Protein Hair Treatment',
    rating: 5,
    text: 'My frizzy hair felt like silk right after the protein therapy. Sagar explained the aftercare step-by-step and the shine has lasted weeks.',
    date: 'Dec 2026',
  },
  {
    id: 'rev-4',
    author: 'Aditya Pawar',
    service: 'Groom Luxury Package',
    rating: 5,
    text: 'Booked the groom package before my wedding and everyone loved the haircut, beard sculpting, and glow facial. Calm atmosphere and genuinely experienced stylists.',
    date: 'Nov 2026',
  },
  {
    id: 'rev-5',
    author: 'Aishwarya Shinde',
    service: 'Keratin & Hair Botox',
    rating: 5,
    text: 'Transformed my dry, damaged curls into smooth, healthy hair without losing natural bounce. Hygienic setup and polite staff throughout the appointment.',
    date: 'Oct 2026',
  },
  {
    id: 'rev-6',
    author: 'Omkar Jadhav',
    service: "Men's Facial & Detox",
    rating: 5,
    text: 'Tried the charcoal detox facial and scalp spa after a long week. Super relaxing head massage and my skin looked noticeably brighter right away.',
    date: 'Sep 2026',
  },
  {
    id: 'rev-7',
    author: 'Neha Patil',
    service: 'Layered Cut & Blowout',
    rating: 5,
    text: 'Best layered haircut I have had in Sangamner. They matched the cut to my face shape and finished with a soft, bouncy blowout that held all day.',
    date: 'Dec 2026',
  },
];

export const BOOKING_SERVICES = [
  'Haircut & Styling',
  'Beard Grooming',
  'Hair Color & Highlights',
  'Facial & Skin Care',
  'Hair Spa & Treatment',
  'Bridal & Groom Makeup',
  'Hair Treatments',
  'Other Salon Services',
];

export const TIME_SLOTS = [
  '10:00 AM',
  '11:30 AM',
  '01:00 PM',
  '02:30 PM',
  '04:00 PM',
  '05:30 PM',
  '07:00 PM',
];
