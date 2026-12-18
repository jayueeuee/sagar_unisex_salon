export interface ServiceItem {
  id: string;
  title: string;
  bookingValue: string;
  duration: string;
  description: string;
  image: string;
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
  mapsUrl: 'https://maps.app.goo.gl/oLSUCHWVTTSkGZodA',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=19.577151,74.200300&z=16&output=embed',
  coordinates: '19.577151, 74.200300',
};

export const BRAND_ASSETS = {
  logo: '/assets/aistudio/logo1_f338a61c.PNG',
  heroBanner:
    'https://lh3.googleusercontent.com/aida/ALJJyrCB-81nq-nOIZrEo9quxyxCGIVR2DoGzssfgzE60q83ALdmWCFt2L0GvMkILVmAvMuEerQ1vLNE6GXnM57po6rFXaiyNYoZYU2D61pNbEN4n6kjDKeMPDIEOkR9kks8dpyE5qnBjH1fK94b27BtGcqckiOgRP5Z2SjA06ToFOs0PhHLIWs24hj3lVBQezfCP-Pqo-_0zj7HsQrRGl46A8WnkvHaScVN45ga_bSS-zVORrfmwy6SstS5Gw',
  founderCertification:
    'https://lh3.googleusercontent.com/aida/ALJJyrDJ01_F3_BZKHuCkuxV789aZYOOTMORUwPvyz8uEUGAI7g8XBkX2OFY0CzMIJiKCFnfDSezKaYDYswITECviUiN2SQUQmMTbNi7wX7BmQd8AUd8r1I5QvNo5x4AqJrmtJnST8gw8jrlW1b-mBYD0vPAHL_jPsmMM72z3sVW8CgnO8tqOOW7gH9E0IYFAin0_QOiApAp0Y0vpm1aEUPZVjeicB75B8AKjX6GovFaSCG3DmIHAuuXaPkVeJY',
};

export const MENS_SERVICES: ServiceItem[] = [
  {
    id: 'men-haircut',
    title: 'Haircut & Precision Fade',
    bookingValue: 'Haircut & Styling',
    duration: '40 min',
    description:
      'Tailored scissor cuts, sharp skin fades, and executive blowout styling crafted for your face structure.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDakBOVsFh8-ANkUanKrBQIJcNtS2JT-OsgETePX8nbyKDUSr17PdK39cVErUmbwD6x7LWVbN2l_dv0Rn_n8ZPvKTfYgjsjeipw2754-Bu5GZZSIRlBdhdxUdqhr9La9hQ1ea1-D_DMooRBvOdUhIlNKPb1pR5MPEQUzO6hTEan6CS3UvIYqU_pg8D6GCw8NwjFFV6_K6uodMFgOy0KbKr2l4AFKPPIbCkgMS4LxQmIYx2tgepsqNExwyc',
    alt: "Men's Textured Crop Fade and Beard Grooming at Sagar's Unisex Salon",
  },
  {
    id: 'men-beard',
    title: 'Beard Grooming & Ritual',
    bookingValue: 'Beard Grooming',
    duration: '30 min',
    description:
      'Sculpted beard shaping, crisp straight-razor line-ups, aromatic hot towels, and nourishing beard oils.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAFgQxG8ALTjzz1BR1l8Lmw4Ujcl2-TcGfSgRta1SfIHmM3bKyWITkQ0IWkIvsczvCcdsgF_rbCgc5m34fAv0DGorwIcnzlu_UMnEOH-GNdRZzKZ1407q_MUIOdgPhcedFKYo_0lRkIp-nFdRmaq32QqJxl6_vmMLHe0mcqfsm203aJTbZt8-VWo-jOtmIh1mcjiwhgLCyfueWZpejXf_mPjag8gUAK8SG7gON-SeS31V8ip_19u0fmsffyob4',
    alt: "Men's Luxury Beard Grooming and Hot Towel Ritual at Sagar's Unisex Salon",
  },
  {
    id: 'men-color',
    title: "Men's Color & Camo",
    bookingValue: 'Hair Color & Highlights',
    duration: '55 min',
    description:
      'Ammonia-free global color, natural grey blending, and subtle dimension for a fresh, effortless finish.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrD8eoZ3fCcO6adC6uNekk2GfE0DxZTGdeZO58I5k5BS2IHr5QK51lPuBc_w-EnYwzqkmqOwnPeMcvKLjCt5O8fUko3cM0SZsiCgR0STeLbqYaKKgEHbcT1SoWUyaKEAoihjT81wd9eSyt_dKyFQK0YovC537-xpwGShBMcoBx_wzWnVgbiBlLKF6OPDXzVpRyQeShO5V3HwkT5407dKByB41j77rxgpSr--UWCyESGwoBqV2maNnSE0Q_4',
    alt: "Men's Textured Hair Color and Dimension at Sagar's Unisex Salon",
  },
  {
    id: 'men-facial',
    title: "Men's Facial & Detox",
    bookingValue: 'Facial & Skin Care',
    duration: '50 min',
    description:
      'Deep-pore charcoal cleansing, de-tanning therapy, and hydrating skin renewal tailored for men.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDyExsoJB8KI4KeVMjRoYeFsi3kxTftM2iSJO7UUwVLaycM702-vN5Kqb9KfeqXBSWtUSL4IGndWPtT7H73qScadw0uIuF-DcwcIfHoHm4ftYNMDKDH9BbwonZlU7cSzo0xyaIZpJ1OYgQoMQUOglp7lhv4kNzgBNEEBuYNxgyzI_anM_YCMZZHUz_ufFSuFPc-ddJ5b_GgHh8fpS0oFOeidVR3XXrhmkLh1lBcKIzt6GGbP1eOq5S81lrc6HQ',
    alt: "Men's Detox Facial and Skin Care at Sagar's Unisex Salon",
  },
  {
    id: 'men-scalp',
    title: 'Scalp Spa & Therapy',
    bookingValue: 'Hair Spa & Treatment',
    duration: '45 min',
    description:
      'Stress-relieving head massage, revitalizing scalp detox, and steam hydration to strengthen roots.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrD8-0v4pt4JeGE9jnaC1D0_3cKC5M4rOAM6h-oqs4Stv8THi3JaAtDMV1EO_kstGUvfC01-FLJZJrryzGFqs1zcCT5ApArKieO28Uih4Y-IdPyBzFA4zMwBX-RDJBIpmcFlBuWYkgq8stM59_0SckFmbujOKwWmU_6r1_uOtndpz_uRmTllRqOyglBSrok03RnA3MgfKg6pK75Sf6dRB8jOC2MPaH5dNluOzb-j3Ax0G1curDAChpCn',
    alt: "Men's Scalp Spa and Hair Nourishment at Sagar's Unisex Salon",
  },
  {
    id: 'men-groom',
    title: 'Groom Luxury Package',
    bookingValue: 'Bridal & Groom Makeup',
    duration: '120 min',
    description:
      'Complete wedding-ready grooming with signature hairstyling, beard sculpting, and radiant glow facial.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAA3E1FTCRYPK20y9Pc-H6dRGS-1UVZqiFZMwnwwXfK6Pqu4NJOvWFLmtY353-iiZZax_-w8e96YoVL5LTAxziAkU9GxlUAJgqOk0Ez6DaSzqOe3UlCGtWYk6EkMyzKROzaQrF9VB8B9nSwb646-SqHye_X-llFnc-WxWEkyp4JwLer2t4ubR2_OsOIsALCj0pGwPdHrpm_t1ZYLsVmHG9-hekKhM6n_FT6JEKDdce4amrxrNMIeV_2w0dCwg',
    alt: "Groom Luxury Pre-Wedding Package at Sagar's Unisex Salon",
  },
  {
    id: 'men-drop-fade',
    title: 'Drop Fade & V-Nape Cut',
    bookingValue: 'Haircut & Styling',
    duration: '45 min',
    description:
      'Clean temple-to-nape drop fade with sculpted V-neckline detailing and seamless beard blending.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBEMbg_H9X-H83ykGXFqO5nRPd1UxsMVdn6_IHwn5at0HI6uNvhrNrdLoOHqP2lB781SnusE3MuBWNUYirsAjNxnM8ix0E1ZRO7hum-njhwYkugjNzFFtY-txc6FJmyEpmtpOA8weDVNaB-uXwayOV19KGlmR32h_cJqeRClHMqqILh6SN-V72X9BK3u8BFmvo34rSrqWF1wYFlv-kOK2qg_6kL2kkRhJ-B9LUavk2kQkbUu9MXPutD5aw',
    alt: "Men's Drop Fade and V-Nape Styling at Sagar's Unisex Salon",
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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDUkSloBJhcmQRntJGrWIaXBDEIiWI1dz1yOu7_2XgoFx7d3V7r8PqErCWB5E0vAsMEgPWXmFaz35LZgfOP472o3DnsNm1dSCBwGa_N_iyjBCRudT-rlrpgLP_7RaC1AO968-C0YppcYGDpqQ9H5wg2OT4fSfDHsY0O7L4XzOVjq_cGFWGwRmhnR6fTFy84XNKdS86PfPGUx5MgqfBGUjnLYWCOb3JC4BQv902m4T14lZ7wfFDyjYo8p_s',
    alt: "Women's Layered Haircut and Voluminous Blowout at Sagar's Unisex Salon",
  },
  {
    id: 'women-protein',
    title: 'Protein Hair Treatment',
    bookingValue: 'Hair Treatments',
    duration: '120 min',
    description:
      'Intensive protein infusion that restores strength, reduces frizz and dryness, and leaves mirror-like shine.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCSjNKUR3JRT9rUDHHIcmWiBd7OCBv0eJAF5dYEUHw4Pr2WAPacaJo2W7VoMlUio0mrEqWiQwGKR8lQ4MkXJMA_C_N4lFYtFglZvXoeJiG0KrKpTxAUL_b25Xwl5glfOrc3KGdj3tOwiCd2HB6EZSDyMfUwwBLYg9-hrKt9ySRZWrRIU9QWZRMOF540wdDrHm9O_nlQ2kjW6xZVqhG-i3zQBcWqxXccmJxoOt5hjeSx5fVKBMC5z58S_S4',
    alt: "Protein Hair Treatment for Smooth and Shiny Hair at Sagar's Unisex Salon",
  },
  {
    id: 'women-keratin',
    title: 'Keratin & Hair Botox',
    bookingValue: 'Hair Spa & Treatment',
    duration: '150 min',
    description:
      'Advanced smoothing and bond-repair therapy transforming dry, frizzy curls into sleek, manageable silk.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCY3IVl0xnPrAPEpObQpyVZt3iKoNsMvHv0IG1xo6Dn43bsLIyxny1VstVkXTWRM53dOlmccwHNUhhaRmo36I5tEvNBhcLgVRfq6YoZbEkcsy7wCwKexjhbI2D8FW2Siygp-T1PVEk7gDF8qwmrqIiQW3mITimJ7LZgkOrKDlL_fhm2KHoT1Smr8NwEvfmQuvRLgpAbKLX_lyasF_gWBM1EtjMSjhZPu68A0N1BDkRW7L1viTIK5bPMBDc',
    alt: "Keratin and Hair Botox Smoothing Transformation at Sagar's Unisex Salon",
  },
  {
    id: 'women-bridal',
    title: 'Traditional Bridal Makeup',
    bookingValue: 'Bridal & Groom Makeup',
    duration: '180 min',
    description:
      'HD and airbrush bridal artistry, floral hairstyling, and precision saree draping built to last all day.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBIAqX8Sj06Z1zjatmSX5Zu_XdQFGqRgoVKC8VAhLrIiun2MFh3KfsiW4BcvFH8FzOlJQdGDpbS_qbXkY7rDnRtx94036o9LACpUNgCuq8nGsj7x0TQ7RLfkHGDEpt5GWW5oW9ckFosCHokEDmBvqi7fGWwSXWQsfNnra5wmm7wS5_PtA3jOH2n0csRuVzqYbkAJnoFVT6XOa6Wp6QqW8vHGdVWvwog-ys4RGCixUFiHdQXsgDZD2tpGwc',
    alt: "Traditional Bridal Makeup and Draping at Sagar's Unisex Salon",
  },
  {
    id: 'women-reception',
    title: 'Royal Glam & Reception',
    bookingValue: 'Bridal & Groom Makeup',
    duration: '150 min',
    description:
      'Luminous reception glam, sculpted updos, and custom eye artistry designed for evening spotlight.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCUN6mwP6w7JgAUL85Q04FkwE1naAUpD8xm2J0j1IxjfcChYpez1s_eOKinMm9z85G9tAfnrFBcyuZDUNxykRiJOwhBT1d0g-JdXmD68ErlRs5qCnv6KtcvpgyNUIkJEJsBxQZ8mP4D3FH19A5mdObsV2-F5iZ8vszKRirSRMK4nXvSGoqu5t-e0VaVeYDk6nRorPgEophUeidv58b_zK2JXMq-854UQF3uhH1Q8Wo-7oeEvRYMENKWJ3E',
    alt: "Royal Bridal Glam and Hair Artistry at Sagar's Unisex Salon",
  },
  {
    id: 'women-festive',
    title: 'Festive Makeover & Glow',
    bookingValue: 'Facial & Skin Care',
    duration: '90 min',
    description:
      'Radiant party makeup, glow facials, and occasion hairstyling for sangeet, engagements, and celebrations.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrADNB2wJIbbtKjtI4Z7U8py0D7aNu8bGAxNZMzxSHhS1neLmSV9MmPdMQNhRGL-G9rO4gEFizvvVY7yAdT-QqNUphvzd4j9LtviOWaKcSYeuB-KCWHl-jn4jOFXr_sVavBKxyVKV4Ql2iK4ao7KHb-PLi0idGfdEou3LWq4ICpxda8vii9zKaJp5fWZpXWhEPY08nCoVGaFcOEKQ2pT0tXQpLb6nqDoScQR9r9zKlRhPfaYVgX5_YWKmg',
    alt: "Festive Makeover and Skin Glow at Sagar's Unisex Salon",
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
  {
    id: 'men-reel-2',
    category: 'videos',
    group: 'mens-reels',
    type: 'video',
    title: 'Groom Makeup & Royal Styling',
    caption: 'Groom Makeup, Hair Blowout & Traditional Turban Styling',
    src: '/assets/aistudio/AQN2bvMa79n4BLX8I2TohDjoZU0nK_J7LyaW6JyMDg_GpzBgXFcbHIoovq4vZcAn6JHimLRS4Icar-ByqmPDnBKuHx-ME8dosuwnxOM_003c34c8.mp4',
    alt: "Groom makeup and wedding styling reel at Sagar's Unisex Salon",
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
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrBIAqX8Sj06Z1zjatmSX5Zu_XdQFGqRgoVKC8VAhLrIiun2MFh3KfsiW4BcvFH8FzOlJQdGDpbS_qbXkY7rDnRtx94036o9LACpUNgCuq8nGsj7x0TQ7RLfkHGDEpt5GWW5oW9ckFosCHokEDmBvqi7fGWwSXWQsfNnra5wmm7wS5_PtA3jOH2n0csRuVzqYbkAJnoFVT6XOa6Wp6QqW8vHGdVWvwog-ys4RGCixUFiHdQXsgDZD2tpGwc',
    alt: "Traditional Bridal Styling and Makeup at Sagar's Unisex Salon",
  },
  {
    id: 'photo-2',
    category: 'photos',
    group: 'photography',
    type: 'image',
    title: 'Royal Bridal Glam',
    caption: 'Royal Bridal Glam & Hair Artistry',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrCUN6mwP6w7JgAUL85Q04FkwE1naAUpD8xm2J0j1IxjfcChYpez1s_eOKinMm9z85G9tAfnrFBcyuZDUNxykRiJOwhBT1d0g-JdXmD68ErlRs5qCnv6KtcvpgyNUIkJEJsBxQZ8mP4D3FH19A5mdObsV2-F5iZ8vszKRirSRMK4nXvSGoqu5t-e0VaVeYDk6nRorPgEophUeidv58b_zK2JXMq-854UQF3uhH1Q8Wo-7oeEvRYMENKWJ3E',
    alt: "Royal Bridal Glam and Hair Artistry at Sagar's Unisex Salon",
  },
  {
    id: 'photo-3',
    category: 'photos',
    group: 'photography',
    type: 'image',
    title: 'Signature Bridal Artistry',
    caption: 'Signature Bridal Makeup & Draping',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrCGpTAMw8Xfkrzqqw8djW6mCqOwzTUWKsMsrdFWmi2xLfpK_-WUwWUxEJ69-jGp-2GLKdBcv5MPdMsmWwiwVxCphwxAaFj3t8JpuMjKacCE7vei1xXCmID7OeQ3a7yPFhsp-DtFMI45V0656ik17DSSGB0pHlS_p4yBZvCkMy1s2zaKIre6TYamrvcOqI9Ywp5u_1dxNWapcEcAKfCN1m-GdzpvJ0zaubUdYgS7a3cGdNt1f_aEIgqIGBQ',
    alt: "Signature Bridal Makeup and Hair Styling at Sagar's Unisex Salon",
  },
  {
    id: 'photo-4',
    category: 'photos',
    group: 'photography',
    type: 'image',
    title: 'Festive & Bridal Glow',
    caption: 'Festive & Bridal Makeover',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrADNB2wJIbbtKjtI4Z7U8py0D7aNu8bGAxNZMzxSHhS1neLmSV9MmPdMQNhRGL-G9rO4gEFizvvVY7yAdT-QqNUphvzd4j9LtviOWaKcSYeuB-KCWHl-jn4jOFXr_sVavBKxyVKV4Ql2iK4ao7KHb-PLi0idGfdEou3LWq4ICpxda8vii9zKaJp5fWZpXWhEPY08nCoVGaFcOEKQ2pT0tXQpLb6nqDoScQR9r9zKlRhPfaYVgX5_YWKmg',
    alt: "Festive and Bridal Makeover at Sagar's Unisex Salon",
  },
  {
    id: 'photo-5',
    category: 'photos',
    group: 'photography',
    type: 'image',
    title: 'Protein Treatment Result',
    caption: 'Protein Treatment — Smooth, Shiny & Healthy Hair Transformation',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrCY3IVl0xnPrAPEpObQpyVZt3iKoNsMvHv0IG1xo6Dn43bsLIyxny1VstVkXTWRM53dOlmccwHNUhhaRmo36I5tEvNBhcLgVRfq6YoZbEkcsy7wCwKexjhbI2D8FW2Siygp-T1PVEk7gDF8qwmrqIiQW3mITimJ7LZgkOrKDlL_fhm2KHoT1Smr8NwEvfmQuvRLgpAbKLX_lyasF_gWBM1EtjMSjhZPu68A0N1BDkRW7L1viTIK5bPMBDc',
    alt: "Protein Treatment before and after hair transformation at Sagar's Unisex Salon",
  },
  {
    id: 'photo-6',
    category: 'photos',
    group: 'photography',
    type: 'image',
    title: 'Layered Cut & Styling',
    caption: 'Precision Layered Haircut & Voluminous Styling',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDUkSloBJhcmQRntJGrWIaXBDEIiWI1dz1yOu7_2XgoFx7d3V7r8PqErCWB5E0vAsMEgPWXmFaz35LZgfOP472o3DnsNm1dSCBwGa_N_iyjBCRudT-rlrpgLP_7RaC1AO968-C0YppcYGDpqQ9H5wg2OT4fSfDHsY0O7L4XzOVjq_cGFWGwRmhnR6fTFy84XNKdS86PfPGUx5MgqfBGUjnLYWCOb3JC4BQv902m4T14lZ7wfFDyjYo8p_s',
    alt: "Layered haircut and voluminous blowout styling at Sagar's Unisex Salon",
  },
  {
    id: 'photo-7',
    category: 'photos',
    group: 'photography',
    type: 'image',
    title: 'Silk Protein Finish',
    caption: 'Protein Hair Treatment — Smoother Texture & Natural Shine',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrCSjNKUR3JRT9rUDHHIcmWiBd7OCBv0eJAF5dYEUHw4Pr2WAPacaJo2W7VoMlUio0mrEqWiQwGKR8lQ4MkXJMA_C_N4lFYtFglZvXoeJiG0KrKpTxAUL_b25Xwl5glfOrc3KGdj3tOwiCd2HB6EZSDyMfUwwBLYg9-hrKt9ySRZWrRIU9QWZRMOF540wdDrHm9O_nlQ2kjW6xZVqhG-i3zQBcWqxXccmJxoOt5hjeSx5fVKBMC5z58S_S4',
    alt: "Protein hair treatment sleek finish at Sagar's Unisex Salon",
  },
];

export const WHY_CHOOSE_US: WhyChooseItem[] = [
  {
    id: 'staff',
    title: 'Experienced Staff',
    description:
      'Certified stylists and makeup artists trained in modern hair science and traditional bridal craft.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAu6ixZwstxBv3Lgqd8-yALkF5SLwS_X3jtmYy2-o_qm8RSTg2f7pEu_dUeAMOgon2pSud_5UXU2Jqmq4haKyftNYOyqSuiHqeicTkerh68FAqWXHdMiwiqp2tNCXIisPSSBTVfJwIvyZRBrioJ7A3JcMD3lZMZMpsDXMVYkwZE8UwFzZyPCI_9_c-0ZCix73T9n8ZN04XaqH750gWbLtifg9K66F2CprKUAiccJUJyyw2_SkdbA9EFzm6vvUKSSQ',
    alt: "Experienced hairstylist cutting hair with precision scissors and comb at Sagar's Unisex Salon",
    icon: 'verified',
  },
  {
    id: 'hygiene',
    title: 'Strict Hygiene',
    description:
      'Sanitized tools, single-use grooming essentials, and spotless stations before every client visit.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCS6Rh2K3nrij2m7loV_ZS_dSQaew8wJCo8P-aTNUBR6Oh8J2IaTeaVkm_lu0t5RvMsZ9hDKRYZthx9oTrnS6xc1IoSusfBLCbhPHomRSCUAnoU1zwNQHJkoQVf-6b56Rbkg56h6TOVRz0fr_Ks2qns0piYEva0dlpVilbbFlI87uoqPioZNyqyd0NpGwHI9avam7ypemekWBawIPa1CbUlbsKC1RIJk2aILhvwLzFHsVdTI6eDsKGBeIrSag',
    alt: 'Sanitized stainless steel salon shears, combs, and brushes on a clean station mat',
    icon: 'sanitizer',
  },
  {
    id: 'products',
    title: 'Premium Products',
    description:
      'Authentic salon-grade formulations for lasting color vibrancy, scalp health, and luminous skin.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCosFKBQ5Fk2mn9-UfEUZAmJzkE05z1lqVDpIYal_-WU8pefF6wOXIz-EIjgBWX03rRaur-Fn1QzPN3bIIpGRo7pnHlopSrcs400Vm7Vmu5ZExBonQ9PYdLmHUCM_QRcfx3lbA4XLSu0XGZo_z067gq5Wx3X0aGXUFpm5xjzyg0sot8TjGZfDx3Go6bEgTeatZTj8C_PvAOlM6RG5NYrIaE0OzrOCYCkvXGpLQUfGYkzHks1cpwzM0UwmjoyNpY',
    alt: 'Authentic salon-grade professional hair care formulation bottle',
    icon: 'diamond',
  },
  {
    id: 'experience',
    title: 'Luxury Experience',
    description:
      'Warm hospitality, unhurried consultations, and a serene ambiance designed for total relaxation.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDXZAphexnWuhX8HQ7GrIpATLpFihBGrsyVtsUPuGR7NVSSBsvN7JY5wzhUlbH47eaO5EjdQty-3lXHxVQrbxSDIvDLtzpURZ1qBxcB_eHpQXPC563E8Ju4ZPvokT5LepEk-iTgqwimqQrnRNmt5h-hy_8A9qDvKs4jJI8z2IxpOOLuuuMQmKxuPFeuczbUrlCL-pqSupzVXsjqjjFd8kMyPn2gUa6t4ONPxbM61lMMwXgfx9fdjB3icIY23wB3aw',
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
