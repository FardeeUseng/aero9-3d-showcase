import type {
  ColorwayId,
  CushionStyle,
  FinishType,
  HotspotId,
  SectionId,
} from '@/lib/constants';

export type Locale = 'en' | 'th';

export interface HotspotTranslation {
  title: string;
  shortLabel: string;
  specBadge: string;
  description: string;
}

export interface FeatureCardTranslation {
  title: string;
  description: string;
  metric: string;
}

export interface TranslationDictionary {
  meta: {
    title: string;
    description: string;
  };
  loader: {
    label: string;
  };
  nav: Record<SectionId, string> & {
    preOrder: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    explore: string;
    preOrder: string;
    scrollIndicator: string;
  };
  features: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    explodeButton: string;
    assembleButton: string;
    clickPinsBadge: string;
    interiorEyebrow: string;
    interiorBody: string;
    inspectCutaway: string;
    closeCutaway: string;
    hint: string;
    interiorBadge: string;
    hardwareBadge: string;
    closeDetails: string;
    cards: Record<'anc' | 'drivers' | 'gestures', FeatureCardTranslation>;
    hotspots: Record<HotspotId, HotspotTranslation>;
  };
  customizer: {
    eyebrow: string;
    headline: string;
    orbitBadge: string;
    dragHint: string;
    reset: string;
    resetTitle: string;
    colorLabel: string;
    materialLabel: string;
    cushionLabel: string;
    priceFormatted: string;
    unitPrice: number;
    currencySymbol: string;
    shipping: string;
    preOrderCta: string;
    wishlistAdd: string;
    wishlistSaved: string;
    colors: Record<ColorwayId, string>;
    finishes: Record<FinishType, string>;
    cushions: Record<CushionStyle, string>;
  };
  specs: {
    eyebrow: string;
    liveFinish: string;
    hiResTitle: string;
    hiResSubtitle: string;
    hrsUnit: string;
    batteryFootnote: string;
    ancTitle: string;
    ambientNoise: string;
    ancCancelled: string;
    btTitle: string;
    btBody: string;
    btBadge: string;
    driverTitle: string;
  };
  footer: {
    headlineLine1: string;
    headlineLine2: string;
    orderPrefix: string;
    compareModels: string;
    siteMapTitle: string;
    specsTitle: string;
    supportTitle: string;
    newsletterTitle: string;
    newsletterBody: string;
    emailPlaceholder: string;
    emailAria: string;
    join: string;
    subscribed: string;
    emailError: string;
    links: {
      overview: string;
      features: string;
      anatomy: string;
      customizer: string;
      hiRes: string;
      battery: string;
      compare: string;
      warranty: string;
      care: string;
      lab: string;
    };
    copyright: string;
    tag: string;
  };
  modals: {
    preOrderEyebrow: string;
    preOrderTitle: string;
    close: string;
    colorway: string;
    material: string;
    cushion: string;
    decreaseQty: string;
    increaseQty: string;
    emailLabel: string;
    emailPlaceholder: string;
    emailError: string;
    reservePrefix: string;
    demoNote: string;
    confirmedTitle: string;
    confirmedBody: (params: {
      color: string;
      finish: string;
      cushion: string;
      qty: number;
      email: string;
    }) => string;
    returnBtn: string;
    compareEyebrow: string;
    compareTitle: string;
    specColumn: string;
    compareRows: Record<
      | 'driver'
      | 'freq'
      | 'anc'
      | 'battery'
      | 'charge'
      | 'codec'
      | 'price',
      { label: string; aero9: string; studioAir: string; acousticOne: string }
    >;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationDictionary> = {
  en: {
    meta: {
      title: 'AERO-9 — Sound, Refined.',
      description:
        'Active Noise Cancelling / Hi-Res Audio. Experience the AERO-9 brushed titanium wireless over-ear headphones in real-time interactive 3D.',
    },
    loader: {
      label: 'Loading AERO-9',
    },
    nav: {
      overview: 'Overview',
      features: 'Features',
      customizer: 'Customizer',
      specs: 'Specs',
      preOrder: 'Pre-Order',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      eyebrow: '01 // HERO',
      headline: 'SOUND, REFINED.',
      subtitle: 'Active Noise Cancelling / Hi-Res Audio',
      explore: 'EXPLORE',
      preOrder: 'PRE-ORDER',
      scrollIndicator: '01 — 04 // SCROLL TO DISCOVER',
    },
    features: {
      eyebrow: '02 // PRECISION ACOUSTICS',
      headline: 'Engineered to disappear.',
      subtitle:
        'Designed to be felt, not just heard. Explore the acoustic chambers, micro-mesh vents, and capacitive faceplate up close.',
      explodeButton: 'Exploded Anatomy',
      assembleButton: 'Assemble Exterior',
      clickPinsBadge: 'Click 3D pins to inspect',
      interiorEyebrow: 'Interior Stack',
      interiorBody:
        'Separate the memory-foam cushion, baffle plate, beryllium driver, neodymium motor, and ANC DSP processor.',
      inspectCutaway: 'Inspect Cutaway →',
      closeCutaway: 'Close Cutaway →',
      hint: '[Click Hotspots to Inspect Interior Components]',
      interiorBadge: 'Interior Component',
      hardwareBadge: 'Hardware Hotspot',
      closeDetails: 'Close hotspot details',
      cards: {
        anc: {
          title: 'Adaptive Noise Cancelling',
          description:
            'Real-time feedforward and feedback calibration isolates studio acoustics anywhere.',
          metric: '-42 dB',
        },
        drivers: {
          title: '40mm Beryllium Drivers',
          description:
            'Pure beryllium domes deliver effortless transient speed and wide stereo clarity.',
          metric: '5 Hz – 40 kHz',
        },
        gestures: {
          title: 'Smart Gestures',
          description:
            'Fluid capacitive swipes and taps across the outer bezel control playback with precision.',
          metric: 'Touch + Tactile',
        },
      },
      hotspots: {
        touch: {
          title: 'Touch Control Area',
          shortLabel: 'Touch Control Area',
          specBadge: 'Capacitive Surface',
          description:
            'Capacitive glass-matte outer faceplate supports swipe volume, track skipping, and single-tap ANC transparency switching.',
        },
        anc_mic: {
          title: '4x Hybrid ANC Mic Array',
          shortLabel: '4x Hybrid ANC Mic Array',
          specBadge: '-42 dB Hybrid ANC',
          description:
            'Dual recessed micro-mesh acoustic chambers house feedforward and feedback MEMS microphones tuned to suppress up to 42 dB.',
        },
        usbc: {
          title: 'USB-C Quick Charge',
          shortLabel: 'USB-C Quick Charge',
          specBadge: '10 min → 6 hrs',
          description:
            'Lossless USB-C digital audio and rapid charging deliver 6 hours of playback from a 10-minute charge, up to 45 hours total.',
        },
        driver: {
          title: '40mm Beryllium Driver',
          shortLabel: '40mm Beryllium Driver',
          specBadge: '5 Hz – 40 kHz',
          description:
            'Ultra-rigid beryllium dome diaphragm paired with an oxygen-free copper voice coil and N52 neodymium motor assembly.',
        },
        pcb: {
          title: 'ANC DSP Processor',
          shortLabel: 'ANC DSP & BT 5.3 SoC',
          specBadge: 'BT 5.3 Low-Latency',
          description:
            'Dedicated low-latency digital signal processor runs real-time adaptive noise profiling alongside multipoint Bluetooth 5.3.',
        },
      },
    },
    customizer: {
      eyebrow: '03 // CUSTOMIZER',
      headline: 'Customize your AERO-9',
      orbitBadge: '[OrbitControls Enabled · Interactive Material Swap]',
      dragHint: '360° Drag to Rotate',
      reset: 'Reset',
      resetTitle: 'Reset camera angle',
      colorLabel: 'Color',
      materialLabel: 'Material',
      cushionLabel: 'Cushion',
      priceFormatted: '$299',
      unitPrice: 299,
      currencySymbol: '$',
      shipping: 'Free Express Shipping',
      preOrderCta: 'Pre-Order Now',
      wishlistAdd: 'Add to Wishlist',
      wishlistSaved: 'Saved to Wishlist',
      colors: {
        matte_black: 'Matte Black',
        titanium_silver: 'Titanium Silver',
        sage_green: 'Sage Green',
        solar_amber: 'Solar Amber',
      },
      finishes: {
        anodized_metal: 'Anodized Metal',
        matte_polymer: 'Matte Polymer',
      },
      cushions: {
        perforated_leather: 'Perforated Leather',
        mesh_fabric: 'Mesh Fabric',
      },
    },
    specs: {
      eyebrow: '04 // TECH SPECS',
      liveFinish: 'Live Studio Finish',
      hiResTitle: 'HI-RES AUDIO CERTIFIED',
      hiResSubtitle: 'Lossless USB-C & LDAC wireless pipeline',
      hrsUnit: 'HRS',
      batteryFootnote: 'ANC On · 10 min charge → 6 hrs',
      ancTitle: 'ACTIVE NOISE CANCELLING',
      ambientNoise: 'Ambient Noise',
      ancCancelled: '-42 dB Cancelled',
      btTitle: 'BLUETOOTH 5.3',
      btBody:
        'Low-latency multipoint wireless audio engineered for seamless switching between studio workstation and mobile listening.',
      btBadge: 'Low-Latency Wireless · 28 ms',
      driverTitle: '40MM BERYLLIUM DRIVERS',
    },
    footer: {
      headlineLine1: 'Experience the',
      headlineLine2: 'future of audio.',
      orderPrefix: 'Order Now —',
      compareModels: 'Compare Models',
      siteMapTitle: 'Site Map',
      specsTitle: 'Specs',
      supportTitle: 'Support',
      newsletterTitle: 'Newsletter',
      newsletterBody:
        'Receive firmware updates, acoustic notes, and limited colorway drops.',
      emailPlaceholder: 'you@domain.com',
      emailAria: 'Email address',
      join: 'Join',
      subscribed: 'Subscribed to AERO-9',
      emailError: 'Please enter a valid email address.',
      links: {
        overview: 'Overview',
        features: 'Features',
        anatomy: 'Anatomy',
        customizer: 'Customizer',
        hiRes: 'Hi-Res Audio',
        battery: '45H Battery',
        compare: 'Compare Models',
        warranty: 'Warranty',
        care: 'Finishes Care',
        lab: 'Acoustic Lab',
      },
      copyright: '© 2026 AERO-9 Acoustics Lab. All rights reserved.',
      tag: '01 — 04 // Interactive 3D Showcase',
    },
    modals: {
      preOrderEyebrow: 'Batch 01 Reservation',
      preOrderTitle: 'PRE-ORDER AERO-9',
      close: 'Close modal',
      colorway: 'Colorway',
      material: 'Material',
      cushion: 'Cushion',
      decreaseQty: 'Decrease quantity',
      increaseQty: 'Increase quantity',
      emailLabel: 'Confirmation Email',
      emailPlaceholder: 'name@company.com',
      emailError: 'Enter a valid email to reserve your build.',
      reservePrefix: 'Reserve Build —',
      demoNote: 'Demo reservation flow — no payment is charged.',
      confirmedTitle: 'Reservation Confirmed',
      confirmedBody: ({ color, finish, cushion, qty, email }) =>
        `Your ${color} AERO-9 (${finish}, ${cushion}) × ${qty} is reserved for ${email}.`,
      returnBtn: 'Return to Showcase',
      compareEyebrow: 'Acoustic Lineup',
      compareTitle: 'COMPARE MODELS',
      specColumn: 'Specification',
      compareRows: {
        driver: {
          label: 'Driver Architecture',
          aero9: '40mm Beryllium Dome',
          studioAir: '40mm Titanium',
          acousticOne: '35mm Dynamic',
        },
        freq: {
          label: 'Frequency Response',
          aero9: '5 Hz – 40 kHz',
          studioAir: '10 Hz – 32 kHz',
          acousticOne: '20 Hz – 20 kHz',
        },
        anc: {
          label: 'Noise Cancellation',
          aero9: '4x Hybrid (-42 dB)',
          studioAir: 'Dual-Mic (-32 dB)',
          acousticOne: 'Passive Seal',
        },
        battery: {
          label: 'Battery Life (ANC On)',
          aero9: '45 Hours',
          studioAir: '32 Hours',
          acousticOne: '26 Hours',
        },
        charge: {
          label: 'Fast Charge',
          aero9: '10 min → 6 hrs',
          studioAir: '15 min → 4 hrs',
          acousticOne: '15 min → 3 hrs',
        },
        codec: {
          label: 'Wireless Codec',
          aero9: 'BT 5.3 · LDAC / aptX',
          studioAir: 'BT 5.2 · AAC',
          acousticOne: 'BT 5.0 · SBC',
        },
        price: {
          label: 'Price',
          aero9: '$299',
          studioAir: '$249',
          acousticOne: '$179',
        },
      },
    },
  },
  th: {
    meta: {
      title: 'AERO-9 — นิยามใหม่แห่งความบริสุทธิ์ของเสียง',
      description:
        'ระบบตัดเสียงรบกวนอัจฉริยะและเสียงความละเอียดสูง Hi-Res Audio สัมผัสหูฟังไร้สาย AERO-9 โครงไทเทเนียมขัดลายในรูปแบบ 3 มิติแบบเรียลไทม์',
    },
    loader: {
      label: 'กำลังโหลด AERO-9',
    },
    nav: {
      overview: 'ภาพรวม',
      features: 'คุณสมบัติ',
      customizer: 'ปรับแต่ง',
      specs: 'สเปก',
      preOrder: 'สั่งจองล่วงหน้า',
      openMenu: 'เปิดเมนู',
      closeMenu: 'ปิดเมนู',
    },
    hero: {
      eyebrow: '01 // ภาพรวม',
      headline: 'นิยามใหม่แห่งความบริสุทธิ์ของเสียง',
      subtitle: 'ตัดเสียงรบกวนอัจฉริยะ / เสียงความละเอียดสูง Hi-Res Audio',
      explore: 'สำรวจประสบการณ์',
      preOrder: 'สั่งจองล่วงหน้า',
      scrollIndicator: '01 — 04 // เลื่อนลงเพื่อค้นพบ',
    },
    features: {
      eyebrow: '02 // วิศวกรรมเสียงแม่นยำ',
      headline: 'ออกแบบให้กลมกลืนจนลืมการสวมใส่',
      subtitle:
        'สร้างขึ้นเพื่อให้สัมผัสได้มากกว่าแค่การได้ยิน สำรวจห้องอะคูสติก ช่องระบายอากาศไมโครเมช และแผงควบคุมสัมผัสอย่างใกล้ชิด',
      explodeButton: 'แยกชิ้นส่วนภายใน',
      assembleButton: 'ประกอบกลับคืน',
      clickPinsBadge: 'คลิกจุด 3 มิติเพื่อดูรายละเอียด',
      interiorEyebrow: 'โครงสร้างภายใน',
      interiorBody:
        'แยกชั้นฟองน้ำเมมโมรีโฟม แผ่นบัฟเฟิล ไดรเวอร์เบริลเลียม มอเตอร์นีโอดิเมียม และชิปประมวลผล ANC DSP',
      inspectCutaway: 'ดูโครงสร้างภายใน →',
      closeCutaway: 'ปิดมุมมองแยกชิ้น →',
      hint: '[คลิกจุดอินเตอร์แอคทีฟเพื่อสำรวจชิ้นส่วนภายใน]',
      interiorBadge: 'ชิ้นส่วนภายใน',
      hardwareBadge: 'จุดฮาร์ดแวร์',
      closeDetails: 'ปิดรายละเอียดจุดนี้',
      cards: {
        anc: {
          title: 'ตัดเสียงรบกวนแบบปรับตามสภาพแวดล้อม',
          description:
            'ปรับเทียบเสียงแบบ feedforward และ feedback เรียลไทม์ เพื่อความเงียบระดับสตูดิโอในทุกที่',
          metric: '-42 dB',
        },
        drivers: {
          title: 'ไดรเวอร์เบริลเลียม 40 มม.',
          description:
            'โดมเบริลเลียมบริสุทธิ์ตอบสนองฉับไว ถ่ายทอดมิติเสียงสเตอริโอกว้างและคมชัดเป็นธรรมชาติ',
          metric: '5 Hz – 40 kHz',
        },
        gestures: {
          title: 'การควบคุมอัจฉริยะ',
          description:
            'ปัดและแตะอย่างลื่นไหลบนแผงสัมผัสด้านนอกเพื่อปรับเสียง เปลี่ยนเพลง และสลับโหมด ANC',
          metric: 'สัมผัส + ปุ่มกด',
        },
      },
      hotspots: {
        touch: {
          title: 'พื้นที่ควบคุมแบบสัมผัส',
          shortLabel: 'แผงควบคุมสัมผัส',
          specBadge: 'ผิวสัมผัสคาปาซิทีฟ',
          description:
            'แผ่นด้านนอกผิวกระจกด้านรองรับการปัดเพิ่ม-ลดเสียง ข้ามเพลง และแตะเพื่อสลับโหมดตัดเสียงรบกวนได้ทันที',
        },
        anc_mic: {
          title: 'ไมโครโฟนตัดเสียงรบกวนไฮบริด 4 ตัว',
          shortLabel: 'ไมค์ ANC ไฮบริด 4x',
          specBadge: 'Hybrid ANC -42 dB',
          description:
            'ห้องอะคูสติกไมโครเมชคู่บรรจุไมค์ MEMS แบบ feedforward และ feedback ลดเสียงรบกวนรอบข้างได้สูงสุด 42 dB',
        },
        usbc: {
          title: 'พอร์ต USB-C ชาร์จเร็ว',
          shortLabel: 'ชาร์จเร็ว USB-C',
          specBadge: '10 นาที → 6 ชม.',
          description:
            'รองรับเสียงดิจิทัลแบบ Lossless และชาร์จเพียง 10 นาที ใช้งานต่อเนื่องได้ 6 ชั่วโมง รวมสูงสุด 45 ชั่วโมง',
        },
        driver: {
          title: 'ไดรเวอร์เบริลเลียม 40 มม.',
          shortLabel: 'ไดรเวอร์เบริลเลียม 40 มม.',
          specBadge: '5 Hz – 40 kHz',
          description:
            'ไดอะแฟรมโดมเบริลเลียมความแข็งแกร่งสูง จับคู่กับคอยล์เสียงทองแดงบริสุทธิ์และแม่เหล็กนีโอดิเมียม N52',
        },
        pcb: {
          title: 'ชิปประมวลผล ANC DSP',
          shortLabel: 'ชิป ANC DSP & BT 5.3',
          specBadge: 'BT 5.3 ความหน่วงต่ำ',
          description:
            'หน่วยประมวลผลสัญญาณดิจิทัลความหน่วงต่ำ วิเคราะห์และตัดเสียงรบกวนแบบเรียลไทม์พร้อมเชื่อมต่อหลายอุปกรณ์',
        },
      },
    },
    customizer: {
      eyebrow: '03 // ปรับแต่งดีไซน์',
      headline: 'ปรับแต่ง AERO-9 ในแบบคุณ',
      orbitBadge: '[เปิดใช้งาน OrbitControls · สลับวัสดุแบบเรียลไทม์]',
      dragHint: 'ลากเพื่อหมุน 360°',
      reset: 'รีเซ็ต',
      resetTitle: 'รีเซ็ตมุมกล้อง',
      colorLabel: 'สีตัวเรือน',
      materialLabel: 'ผิววัสดุ',
      cushionLabel: 'ฟองน้ำหูฟัง',
      priceFormatted: '฿10,900',
      unitPrice: 10900,
      currencySymbol: '฿',
      shipping: 'จัดส่งด่วนฟรีทั่วประเทศ',
      preOrderCta: 'สั่งจองล่วงหน้าตอนนี้',
      wishlistAdd: 'เพิ่มในรายการโปรด',
      wishlistSaved: 'บันทึกในรายการโปรดแล้ว',
      colors: {
        matte_black: 'ดำด้าน',
        titanium_silver: 'เงินไทเทเนียม',
        sage_green: 'เขียวเสจ',
        solar_amber: 'ส้มโซลาร์แอมเบอร์',
      },
      finishes: {
        anodized_metal: 'โลหะอโนไดซ์',
        matte_polymer: 'โพลิเมอร์ด้าน',
      },
      cushions: {
        perforated_leather: 'หนังเจาะรู',
        mesh_fabric: 'ผ้าตาข่าย',
      },
    },
    specs: {
      eyebrow: '04 // ข้อมูลทางเทคนิค',
      liveFinish: 'แสดงวัสดุที่เลือกสด',
      hiResTitle: 'รับรองมาตรฐาน HI-RES AUDIO',
      hiResSubtitle: 'รองรับเสียง Lossless ผ่าน USB-C และ LDAC ไร้สาย',
      hrsUnit: 'ชม.',
      batteryFootnote: 'เปิด ANC · ชาร์จ 10 นาที → ใช้งาน 6 ชม.',
      ancTitle: 'ระบบตัดเสียงรบกวนอัจฉริยะ',
      ambientNoise: 'เสียงรบกวนรอบข้าง',
      ancCancelled: 'ลดลง -42 dB',
      btTitle: 'BLUETOOTH 5.3',
      btBody:
        'การเชื่อมต่อไร้สายความหน่วงต่ำแบบหลายจุด สลับใช้งานระหว่างสตูดิโอเวิร์กสเตชันและสมาร์ทโฟนได้อย่างราบรื่น',
      btBadge: 'ไร้สายความหน่วงต่ำ · 28 ms',
      driverTitle: 'ไดรเวอร์เบริลเลียม 40 มม.',
    },
    footer: {
      headlineLine1: 'สัมผัสอนาคต',
      headlineLine2: 'แห่งสุนทรียศาสตร์ทางเสียง',
      orderPrefix: 'สั่งจองเลย —',
      compareModels: 'เปรียบเทียบรุ่น',
      siteMapTitle: 'แผนผังเว็บไซต์',
      specsTitle: 'สเปก',
      supportTitle: 'บริการช่วยเหลือ',
      newsletterTitle: 'รับข่าวสาร',
      newsletterBody:
        'รับข้อมูลอัปเดตเฟิร์มแวร์ บทความด้านอะคูสติก และสีลิมิเต็ดอิดิชันก่อนใคร',
      emailPlaceholder: 'name@domain.com',
      emailAria: 'อีเมลของคุณ',
      join: 'ติดตาม',
      subscribed: 'ลงทะเบียนรับข่าวสารแล้ว',
      emailError: 'กรุณากรอกอีเมลให้ถูกต้อง',
      links: {
        overview: 'ภาพรวม',
        features: 'คุณสมบัติ',
        anatomy: 'โครงสร้างภายใน',
        customizer: 'ปรับแต่ง',
        hiRes: 'เสียง Hi-Res',
        battery: 'แบตเตอรี่ 45 ชม.',
        compare: 'เปรียบเทียบรุ่น',
        warranty: 'การรับประกัน',
        care: 'การดูแลผิววัสดุ',
        lab: 'ห้องปฏิบัติการเสียง',
      },
      copyright: '© 2026 AERO-9 Acoustics Lab สงวนลิขสิทธิ์',
      tag: '01 — 04 // ประสบการณ์โชว์เคส 3 มิติ',
    },
    modals: {
      preOrderEyebrow: 'การจองล็อตแรก (Batch 01)',
      preOrderTitle: 'สั่งจอง AERO-9 ล่วงหน้า',
      close: 'ปิดหน้าต่าง',
      colorway: 'สีตัวเรือน',
      material: 'ผิววัสดุ',
      cushion: 'ฟองน้ำหูฟัง',
      decreaseQty: 'ลดจำนวน',
      increaseQty: 'เพิ่มจำนวน',
      emailLabel: 'อีเมลสำหรับยืนยันการจอง',
      emailPlaceholder: 'name@company.com',
      emailError: 'กรุณากรอกอีเมลที่ถูกต้องเพื่อยืนยันการจอง',
      reservePrefix: 'ยืนยันการจอง —',
      demoNote: 'นี่เป็นระบบจองตัวอย่าง — ไม่มีการเรียกเก็บเงินจริง',
      confirmedTitle: 'ยืนยันการจองเรียบร้อยแล้ว',
      confirmedBody: ({ color, finish, cushion, qty, email }) =>
        `หูฟัง AERO-9 สี${color} (${finish}, ${cushion}) จำนวน ${qty} ชิ้น ถูกจองไว้ให้ ${email} เรียบร้อยแล้ว`,
      returnBtn: 'กลับสู่หน้าโชว์เคส',
      compareEyebrow: 'เปรียบเทียบรุ่นในซีรีส์',
      compareTitle: 'เปรียบเทียบรุ่น',
      specColumn: 'คุณสมบัติ',
      compareRows: {
        driver: {
          label: 'โครงสร้างไดรเวอร์',
          aero9: 'โดมเบริลเลียม 40 มม.',
          studioAir: 'ไทเทเนียม 40 มม.',
          acousticOne: 'ไดนามิก 35 มม.',
        },
        freq: {
          label: 'ย่านความถี่ตอบสนอง',
          aero9: '5 Hz – 40 kHz',
          studioAir: '10 Hz – 32 kHz',
          acousticOne: '20 Hz – 20 kHz',
        },
        anc: {
          label: 'ระบบตัดเสียงรบกวน',
          aero9: 'ไฮบริด 4 ตัว (-42 dB)',
          studioAir: 'ไมค์คู่ (-32 dB)',
          acousticOne: 'กันเสียงแบบพาสซีฟ',
        },
        battery: {
          label: 'แบตเตอรี่ (เปิด ANC)',
          aero9: '45 ชั่วโมง',
          studioAir: '32 ชั่วโมง',
          acousticOne: '26 ชั่วโมง',
        },
        charge: {
          label: 'ชาร์จเร็ว',
          aero9: '10 นาที → 6 ชม.',
          studioAir: '15 นาที → 4 ชม.',
          acousticOne: '15 นาที → 3 ชม.',
        },
        codec: {
          label: 'โคเดกไร้สาย',
          aero9: 'BT 5.3 · LDAC / aptX',
          studioAir: 'BT 5.2 · AAC',
          acousticOne: 'BT 5.0 · SBC',
        },
        price: {
          label: 'ราคา',
          aero9: '฿10,900',
          studioAir: '฿8,900',
          acousticOne: '฿6,490',
        },
      },
    },
  },
};
