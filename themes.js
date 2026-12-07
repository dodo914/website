// ============================================================
// نظام الثيمات - LAVA Store Themes System
// كل ثيم بيحتوي على:
//   - id: معرّف فريد
//   - name: اسم الثيم (عربي + إنجليزي)
//   - preview: لون معاينة سريعة (hex)
//   - nav: إعدادات شكل الناف
//   - categories: إعدادات شكل قسم الأقسام
//   - colors: ألوان الثيم الأساسية
//   - fonts: خطوط الثيم
//   - buttons: شكل الأزرار
// ============================================================

// ============================================================
// خطوط جاهزة (عربي + إنجليزي) — تتطبق على كل الموقع
// كل فونط بيغطي عربي وإنجليزي مع بعض عشان الاسم/المنتجات تفضل متناسقة
// ============================================================
export const FONT_OPTIONS = [
  {
    id: 'system',
    name: { ar: 'افتراضي', en: 'System Default' },
    google: null, // مفيش تحميل — فونط النظام
    stack: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Tahoma, sans-serif",
  },
  {
    id: 'cairo',
    name: { ar: 'القاهرة', en: 'Cairo' },
    google: 'Cairo:wght@300;400;600;700;800',
    stack: "'Cairo', ui-sans-serif, sans-serif",
  },
  {
    id: 'tajawal',
    name: { ar: 'تجول', en: 'Tajawal' },
    google: 'Tajawal:wght@300;400;500;700;800',
    stack: "'Tajawal', ui-sans-serif, sans-serif",
  },
  {
    id: 'almarai',
    name: { ar: 'المراعي', en: 'Almarai' },
    google: 'Almarai:wght@300;400;700;800',
    stack: "'Almarai', ui-sans-serif, sans-serif",
  },
  {
    id: 'ibm-plex-arabic',
    name: { ar: 'آي بي إم بلكس', en: 'IBM Plex Sans Arabic' },
    google: 'IBM+Plex+Sans+Arabic:wght@300;400;500;600;700',
    stack: "'IBM Plex Sans Arabic', ui-sans-serif, sans-serif",
  },
  {
    id: 'el-messiri',
    name: { ar: 'المسيري (أنيق)', en: 'El Messiri' },
    google: 'El+Messiri:wght@400;500;600;700',
    stack: "'El Messiri', ui-sans-serif, sans-serif",
  },
  {
    id: 'changa',
    name: { ar: 'تشانجا (جريء)', en: 'Changa' },
    google: 'Changa:wght@300;400;600;700;800',
    stack: "'Changa', ui-sans-serif, sans-serif",
  },
];

export const DEFAULT_FONT_ID = 'system';

export const getFontOption = (id) => FONT_OPTIONS.find(f => f.id === id) || FONT_OPTIONS[0];

export const THEMES = {

  // ==============================
  // ثيم 1 - Classic (الأصلي الحالي)
  // ==============================
  classic: {
    id: 'classic',
    name: { ar: 'كلاسيك', en: 'Classic' },
    preview: '#000000',
    description: { ar: 'الثيم الأصلي - ناف علوي بسيط، أقسام شبكة', en: 'Original theme - simple top nav, grid categories' },
    emoji: '🖤',
    vibe: { ar: 'الافتراضي - أنيق وبسيط يناسب أي متجر', en: 'Default — clean and simple, fits any store' },

    colors: {
      primary: '#000000',
      primaryFg: '#ffffff',
      secondary: '#f3f4f6',
      secondaryFg: '#111827',
      accent: '#dc2626',
      bg: '#ffffff',
      // ===== لون النص الأساسي على خلفية الصفحة (عناوين زي "الأقسام" وأي نص افتراضي) =====
      text: '#111827',
      navBg: '#ffffff',
      navFg: '#374151',
      navBorder: 'rgba(0,0,0,0.08)',
      footerBg: '#111827',
      footerFg: '#ffffff',
      cardBg: '#ffffff',
      cardShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
      badgeBg: '#f3f4f6',
      badgeFg: '#4b5563',
      // ===== لون زرار "تسوق الآن" في صورة الهيرو الرئيسية =====
      heroButtonBg: '#ffffff',
      heroButtonText: '#000000',
    },

    nav: {
      style: 'top',           // top | bottom-mobile | split
      layout: 'classic',      // classic | centered-logo | mega | minimal
      height: 'h-16',
      sticky: true,
      showSearch: false,
      searchStyle: 'inline',  // inline | overlay | sidebar
      mobileMenu: 'dropdown', // dropdown | fullscreen | drawer-right | drawer-left
      mobileBottom: false,    // هل في ناف تحت على موبايل؟
      mobileBottomItems: [],  // الأيقونات في الناف التحتاني
      mobileTopItems: [],  // أيقونات (حساب/مفضلة/عربة) تفضل ظاهرة فوق مع الناف التحتاني
      logoPosition: 'center', // center | left | right
      linksPosition: 'right', // right | left | center
      iconsPosition: 'left',  // left | right
      borderBottom: true,
      transparent: false,     // شفاف فوق الهيرو؟
    },

    categories: {
      style: 'masonry',       // masonry | carousel | grid | list | scroll
      columns: 2,
      showLabel: 'hover',     // always | hover | none
      labelStyle: 'overlay',  // overlay | below | pill
      shape: 'rounded',       // square | rounded | circle
      aspectRatio: 'auto',    // square | landscape | portrait | auto
      gap: 'gap-6',
      firstItemFull: true,    // الأول بيأخد العرض كامل
    },

    buttons: {
      radius: 'rounded-full',  // rounded-none | rounded-md | rounded-lg | rounded-full
      size: 'px-8 py-3',
      style: 'filled',         // filled | outline | ghost
      font: 'font-bold',
    },

    card: {
      radius: 'rounded-lg',
      shadow: 'shadow-md',
      hoverEffect: 'scale',   // scale | lift | glow | none
      imageHeight: 'h-48 md:h-80',
      padding: 'p-3 md:p-5',
      // ===== عدد الكروت في الصف والمسافة بينهم — منفصل بين الموبايل والكمبيوتر =====
      colsMobile: 'grid-cols-2',
      colsDesktop: 'md:grid-cols-3',
      gapMobile: 'gap-4',
      gapDesktop: 'md:gap-8',
      nameFontSize: 'text-sm md:text-xl',
      priceFontSize: 'text-xs md:text-lg',
      priceEmphasis: 'price', // price | name — مين يبقى أبرز في الكارت
      saleColor: '#dc2626',
      showQuickAdd: false, // إظهار زرار الإضافة السريعة للسلة فوق الكارت
      quickAddBg: '#000000',   // خلفية زرار الإضافة السريعة
      quickAddText: '#ffffff', // لون كتابة زرار الإضافة السريعة
      // ===== شارة نسبة الخصم على صورة الكارت =====
      discountBadgeBg: '#dc2626',   // خلفية شارة نسبة الخصم (-XX%)
      discountBadgeText: '#ffffff', // لون كتابة شارة نسبة الخصم
      // ===== نقط الألوان المتاحة تحت الكارت =====
      showColorDots: false, // إظهار نقط الألوان المتاحة للمنتج تحت الكارت
      // ===== شارة "كمية محدودة" على صورة الكارت =====
      showLowStockBadge: false, // إظهار شارة "كمية محدودة" على صورة الكارت لما المخزون منخفض
      // ===== عدد الكروت/المسافة في أقسام الصفحة الرئيسية بس — منفصلة عن إعدادات صفحة المتجر فوق =====
      homeColsMobile: '',   // فاضي = يستخدم إعداد المتجر (colsMobile) تلقائياً
      homeColsDesktop: '',
      homeGapMobile: '',
      homeGapDesktop: '',
    },

    font: {
      body: 'font-sans',
      heading: 'font-extrabold',
      tracking: 'tracking-normal',
    },
    fontFamily: 'system',
  },

  // ==============================
  // ثيم 2 - Luxe Dark (فاخر داكن)
  // ==============================
  luxe: {
    id: 'luxe',
    name: { ar: 'لوكس - داكن', en: 'Luxe Dark' },
    preview: '#1a1a2e',
    description: { ar: 'ثيم فاخر داكن - ناف شفاف فوق الهيرو، أقسام كاروسيل', en: 'Luxury dark theme - transparent nav, carousel categories' },
    emoji: '👑',
    vibe: { ar: 'فخامة وأناقة في الظلام', en: 'Dark luxury and elegance' },

    colors: {
      primary: '#c9a96e',       // ذهبي
      primaryFg: '#1a1a2e',
      secondary: '#16213e',
      secondaryFg: '#e8d5b7',
      accent: '#c9a96e',
      bg: '#0f0f1a',
      text: '#e8d5b7',
      navBg: 'rgba(15,15,26,0.95)',
      navFg: '#e8d5b7',
      navBorder: 'rgba(201,169,110,0.2)',
      footerBg: '#0a0a12',
      footerFg: '#e8d5b7',
      cardBg: '#16213e',
      cardShadow: '0 8px 32px rgba(201,169,110,0.1)',
      badgeBg: 'rgba(201,169,110,0.15)',
      badgeFg: '#c9a96e',
      heroButtonBg: '#0f0f1a',
      heroButtonText: '#c9a96e',
    },

    nav: {
      style: 'top',
      layout: 'centered-logo',
      height: 'h-20',
      sticky: true,
      showSearch: false,
      searchStyle: 'overlay',
      mobileMenu: 'fullscreen',
      mobileBottom: false,
      mobileBottomItems: [],
      mobileTopItems: [],  // أيقونات (حساب/مفضلة/عربة) تفضل ظاهرة فوق مع الناف التحتاني
      logoPosition: 'center',
      linksPosition: 'left',
      iconsPosition: 'right',
      borderBottom: false,
      transparent: true,
    },

    categories: {
      style: 'carousel',
      columns: 1,
      showLabel: 'always',
      labelStyle: 'overlay',
      shape: 'rounded',
      aspectRatio: 'landscape',
      gap: 'gap-4',
      firstItemFull: false,
    },

    buttons: {
      radius: 'rounded-none',
      size: 'px-10 py-3',
      style: 'outline',
      font: 'font-bold tracking-widest uppercase text-xs',
    },

    card: {
      radius: 'rounded-none',
      shadow: 'shadow-none',
      hoverEffect: 'glow',
      imageHeight: 'h-56 md:h-96',
      padding: 'p-4 md:p-6',
      // ===== عدد الكروت في الصف والمسافة بينهم — منفصل بين الموبايل والكمبيوتر =====
      colsMobile: 'grid-cols-2',
      colsDesktop: 'md:grid-cols-3',
      gapMobile: 'gap-4',
      gapDesktop: 'md:gap-8',
      nameFontSize: 'text-sm md:text-xl',
      priceFontSize: 'text-xs md:text-lg',
      priceEmphasis: 'price', // price | name — مين يبقى أبرز في الكارت
      saleColor: '#dc2626',
      showQuickAdd: false, // إظهار زرار الإضافة السريعة للسلة فوق الكارت
      quickAddBg: '#000000',   // خلفية زرار الإضافة السريعة
      quickAddText: '#ffffff', // لون كتابة زرار الإضافة السريعة
      // ===== شارة نسبة الخصم على صورة الكارت =====
      discountBadgeBg: '#dc2626',   // خلفية شارة نسبة الخصم (-XX%)
      discountBadgeText: '#ffffff', // لون كتابة شارة نسبة الخصم
      // ===== نقط الألوان المتاحة تحت الكارت =====
      showColorDots: false, // إظهار نقط الألوان المتاحة للمنتج تحت الكارت
      // ===== شارة "كمية محدودة" على صورة الكارت =====
      showLowStockBadge: false, // إظهار شارة "كمية محدودة" على صورة الكارت لما المخزون منخفض
      // ===== عدد الكروت/المسافة في أقسام الصفحة الرئيسية بس — منفصلة عن إعدادات صفحة المتجر فوق =====
      homeColsMobile: '',   // فاضي = يستخدم إعداد المتجر (colsMobile) تلقائياً
      homeColsDesktop: '',
      homeGapMobile: '',
      homeGapDesktop: '',
    },

    font: {
      body: 'font-sans',
      heading: 'font-bold tracking-widest uppercase',
      tracking: 'tracking-widest',
    },
    fontFamily: 'el-messiri',
  },

  // ==============================
  // ثيم 3 - Street (ستريت وير)
  // ==============================
  street: {
    id: 'street',
    name: { ar: 'ستريت', en: 'Street' },
    preview: '#ff3c00',
    description: { ar: 'ثيم ستريت وير - ناف سفلي موبايل، أقسام سكرول', en: 'Streetwear theme - mobile bottom nav, scrollable categories' },
    emoji: '🧢',
    vibe: { ar: 'طاقة الشارع والستريت وير', en: 'Street energy and streetwear vibes' },

    colors: {
      primary: '#ff3c00',       // برتقالي نار
      primaryFg: '#ffffff',
      secondary: '#1a1a1a',
      secondaryFg: '#f5f5f5',
      accent: '#ff3c00',
      bg: '#ffffff',
      text: '#1a1a1a',
      navBg: '#1a1a1a',
      navFg: '#ffffff',
      navBorder: 'transparent',
      footerBg: '#1a1a1a',
      footerFg: '#f5f5f5',
      cardBg: '#f5f5f5',
      cardShadow: 'none',
      badgeBg: '#ff3c00',
      badgeFg: '#ffffff',
      heroButtonBg: '#ff3c00',
      heroButtonText: '#ffffff',
    },

    nav: {
      style: 'top',
      layout: 'minimal',
      height: 'h-14',
      sticky: true,
      showSearch: true,
      searchStyle: 'overlay',
      mobileMenu: 'drawer-right',
      mobileBottom: true,
      mobileBottomItems: ['home', 'shop', 'cart', 'wishlist', 'account'],
      mobileTopItems: [],  // أيقونات (حساب/مفضلة/عربة) تفضل ظاهرة فوق مع الناف التحتاني
      logoPosition: 'center',
      linksPosition: 'right',
      iconsPosition: 'left',
      borderBottom: false,
      transparent: false,
    },

    categories: {
      style: 'scroll',          // أقسام على نفس خط أفقي سكرول
      columns: 1,
      showLabel: 'always',
      labelStyle: 'below',
      shape: 'square',
      aspectRatio: 'portrait',
      gap: 'gap-3',
      firstItemFull: false,
    },

    buttons: {
      radius: 'rounded-sm',
      size: 'px-6 py-2.5',
      style: 'filled',
      font: 'font-black uppercase tracking-wider text-sm',
    },

    card: {
      radius: 'rounded-none',
      shadow: 'shadow-none',
      hoverEffect: 'lift',
      imageHeight: 'h-52 md:h-80',
      padding: 'p-3',
      // ===== عدد الكروت في الصف والمسافة بينهم — منفصل بين الموبايل والكمبيوتر =====
      colsMobile: 'grid-cols-2',
      colsDesktop: 'md:grid-cols-3',
      gapMobile: 'gap-4',
      gapDesktop: 'md:gap-8',
      nameFontSize: 'text-sm md:text-xl',
      priceFontSize: 'text-xs md:text-lg',
      priceEmphasis: 'price', // price | name — مين يبقى أبرز في الكارت
      saleColor: '#dc2626',
      showQuickAdd: false, // إظهار زرار الإضافة السريعة للسلة فوق الكارت
      quickAddBg: '#000000',   // خلفية زرار الإضافة السريعة
      quickAddText: '#ffffff', // لون كتابة زرار الإضافة السريعة
      // ===== شارة نسبة الخصم على صورة الكارت =====
      discountBadgeBg: '#dc2626',   // خلفية شارة نسبة الخصم (-XX%)
      discountBadgeText: '#ffffff', // لون كتابة شارة نسبة الخصم
      // ===== نقط الألوان المتاحة تحت الكارت =====
      showColorDots: false, // إظهار نقط الألوان المتاحة للمنتج تحت الكارت
      // ===== شارة "كمية محدودة" على صورة الكارت =====
      showLowStockBadge: false, // إظهار شارة "كمية محدودة" على صورة الكارت لما المخزون منخفض
      // ===== عدد الكروت/المسافة في أقسام الصفحة الرئيسية بس — منفصلة عن إعدادات صفحة المتجر فوق =====
      homeColsMobile: '',   // فاضي = يستخدم إعداد المتجر (colsMobile) تلقائياً
      homeColsDesktop: '',
      homeGapMobile: '',
      homeGapDesktop: '',
    },

    font: {
      body: 'font-sans',
      heading: 'font-black uppercase',
      tracking: 'tracking-tight',
    },
    fontFamily: 'changa',
  },

  // ==============================
  // ثيم 4 - Minimal Rose (مينيمال وردي)
  // ==============================
  minimal: {
    id: 'minimal',
    name: { ar: 'مينيمال روز', en: 'Minimal Rose' },
    preview: '#f9a8d4',
    description: { ar: 'ثيم مينيمال ناعم - ناف مع سيرش كبير، أقسام شبكة مربعة', en: 'Soft minimal theme - search-forward nav, grid categories' },
    emoji: '🌸',
    vibe: { ar: 'نعومة ومينيمال وردي', en: 'Soft pink minimalism' },

    colors: {
      primary: '#be185d',       // وردي داكن
      primaryFg: '#ffffff',
      secondary: '#fdf2f8',
      secondaryFg: '#831843',
      accent: '#f472b6',
      bg: '#fffbfd',
      text: '#4a1d3a',
      navBg: '#fffbfd',
      navFg: '#831843',
      navBorder: 'rgba(190,24,93,0.1)',
      footerBg: '#fdf2f8',
      footerFg: '#831843',
      cardBg: '#ffffff',
      cardShadow: '0 2px 8px rgba(190,24,93,0.08)',
      badgeBg: '#fdf2f8',
      badgeFg: '#be185d',
      heroButtonBg: '#ffffff',
      heroButtonText: '#be185d',
    },

    nav: {
      style: 'top',
      layout: 'mega',          // ناف مع شريط بحث كبير بيطلع في الوسط
      height: 'h-16',
      sticky: true,
      showSearch: true,
      searchStyle: 'inline',
      mobileMenu: 'drawer-left',
      mobileBottom: false,
      mobileBottomItems: [],
      mobileTopItems: [],  // أيقونات (حساب/مفضلة/عربة) تفضل ظاهرة فوق مع الناف التحتاني
      logoPosition: 'left',
      linksPosition: 'right',
      iconsPosition: 'right',
      borderBottom: true,
      transparent: false,
    },

    categories: {
      style: 'grid',
      columns: 3,
      showLabel: 'always',
      labelStyle: 'below',
      shape: 'circle',
      aspectRatio: 'square',
      gap: 'gap-4',
      firstItemFull: false,
    },

    buttons: {
      radius: 'rounded-full',
      size: 'px-8 py-3',
      style: 'filled',
      font: 'font-semibold',
    },

    card: {
      radius: 'rounded-2xl',
      shadow: 'shadow-sm',
      hoverEffect: 'scale',
      imageHeight: 'h-48 md:h-72',
      padding: 'p-4',
      // ===== عدد الكروت في الصف والمسافة بينهم — منفصل بين الموبايل والكمبيوتر =====
      colsMobile: 'grid-cols-2',
      colsDesktop: 'md:grid-cols-3',
      gapMobile: 'gap-4',
      gapDesktop: 'md:gap-8',
      nameFontSize: 'text-sm md:text-xl',
      priceFontSize: 'text-xs md:text-lg',
      priceEmphasis: 'price', // price | name — مين يبقى أبرز في الكارت
      saleColor: '#dc2626',
      showQuickAdd: false, // إظهار زرار الإضافة السريعة للسلة فوق الكارت
      quickAddBg: '#000000',   // خلفية زرار الإضافة السريعة
      quickAddText: '#ffffff', // لون كتابة زرار الإضافة السريعة
      // ===== شارة نسبة الخصم على صورة الكارت =====
      discountBadgeBg: '#dc2626',   // خلفية شارة نسبة الخصم (-XX%)
      discountBadgeText: '#ffffff', // لون كتابة شارة نسبة الخصم
      // ===== نقط الألوان المتاحة تحت الكارت =====
      showColorDots: false, // إظهار نقط الألوان المتاحة للمنتج تحت الكارت
      // ===== شارة "كمية محدودة" على صورة الكارت =====
      showLowStockBadge: false, // إظهار شارة "كمية محدودة" على صورة الكارت لما المخزون منخفض
      // ===== عدد الكروت/المسافة في أقسام الصفحة الرئيسية بس — منفصلة عن إعدادات صفحة المتجر فوق =====
      homeColsMobile: '',   // فاضي = يستخدم إعداد المتجر (colsMobile) تلقائياً
      homeColsDesktop: '',
      homeGapMobile: '',
      homeGapDesktop: '',
    },

    font: {
      body: 'font-sans',
      heading: 'font-bold',
      tracking: 'tracking-normal',
    },
    fontFamily: 'tajawal',
  },

  // ==============================
  // ثيم 5 - Retro (ريترو)
  // ==============================
  retro: {
    id: 'retro',
    name: { ar: 'ريترو', en: 'Retro' },
    preview: '#f59e0b',
    description: { ar: 'ثيم ريترو - ناف علوي مع سبليت ناف موبايل، قوائم قسم كلاسيكية', en: 'Retro theme - split mobile nav, classic category list' },
    emoji: '📻',
    vibe: { ar: 'حنين ريترو كلاسيكي', en: 'Classic retro nostalgia' },

    colors: {
      primary: '#92400e',       // بني ريترو
      primaryFg: '#fef3c7',
      secondary: '#fef3c7',
      secondaryFg: '#78350f',
      accent: '#f59e0b',
      bg: '#fffbeb',
      text: '#451a03',
      navBg: '#78350f',
      navFg: '#fef3c7',
      navBorder: '#92400e',
      footerBg: '#451a03',
      footerFg: '#fef3c7',
      cardBg: '#ffffff',
      cardShadow: '2px 2px 0px #92400e',
      badgeBg: '#fef3c7',
      badgeFg: '#92400e',
      heroButtonBg: '#ffffff',
      heroButtonText: '#92400e',
    },

    nav: {
      style: 'top',
      layout: 'classic',
      height: 'h-16',
      sticky: true,
      showSearch: false,
      searchStyle: 'inline',
      mobileMenu: 'dropdown',
      // ===== موبايل بوتوم ناف - ناف تحتاني كامل على الموبايل مع أيقونات =====
      mobileBottom: true,
      mobileBottomItems: ['home', 'shop', 'cart', 'wishlist', 'account'],
      mobileTopItems: [],  // أيقونات (حساب/مفضلة/عربة) تفضل ظاهرة فوق مع الناف التحتاني
      logoPosition: 'center',
      linksPosition: 'right',
      iconsPosition: 'left',
      borderBottom: false,
      transparent: false,
    },

    categories: {
      style: 'list',
      columns: 1,
      showLabel: 'always',
      labelStyle: 'overlay',
      shape: 'rounded',
      aspectRatio: 'landscape',
      gap: 'gap-3',
      firstItemFull: false,
    },

    buttons: {
      radius: 'rounded-sm',
      size: 'px-6 py-2.5',
      style: 'filled',
      font: 'font-bold uppercase tracking-wide',
    },

    card: {
      radius: 'rounded-sm',
      shadow: 'shadow-none',
      hoverEffect: 'none',
      imageHeight: 'h-48 md:h-72',
      padding: 'p-3 md:p-4',
      // ===== عدد الكروت في الصف والمسافة بينهم — منفصل بين الموبايل والكمبيوتر =====
      colsMobile: 'grid-cols-2',
      colsDesktop: 'md:grid-cols-3',
      gapMobile: 'gap-4',
      gapDesktop: 'md:gap-8',
      nameFontSize: 'text-sm md:text-xl',
      priceFontSize: 'text-xs md:text-lg',
      priceEmphasis: 'price', // price | name — مين يبقى أبرز في الكارت
      saleColor: '#dc2626',
      showQuickAdd: false, // إظهار زرار الإضافة السريعة للسلة فوق الكارت
      quickAddBg: '#000000',   // خلفية زرار الإضافة السريعة
      quickAddText: '#ffffff', // لون كتابة زرار الإضافة السريعة
      // ===== شارة نسبة الخصم على صورة الكارت =====
      discountBadgeBg: '#dc2626',   // خلفية شارة نسبة الخصم (-XX%)
      discountBadgeText: '#ffffff', // لون كتابة شارة نسبة الخصم
      // ===== نقط الألوان المتاحة تحت الكارت =====
      showColorDots: false, // إظهار نقط الألوان المتاحة للمنتج تحت الكارت
      // ===== شارة "كمية محدودة" على صورة الكارت =====
      showLowStockBadge: false, // إظهار شارة "كمية محدودة" على صورة الكارت لما المخزون منخفض
      // ===== عدد الكروت/المسافة في أقسام الصفحة الرئيسية بس — منفصلة عن إعدادات صفحة المتجر فوق =====
      homeColsMobile: '',   // فاضي = يستخدم إعداد المتجر (colsMobile) تلقائياً
      homeColsDesktop: '',
      homeGapMobile: '',
      homeGapDesktop: '',
    },

    font: {
      body: 'font-serif',
      heading: 'font-bold',
      tracking: 'tracking-wide',
    },
    fontFamily: 'almarai',
  },

  // ==============================
  // ثيم 6 - Electronics (تكنولوجيا)
  // ==============================
  electronics: {
    id: 'electronics',
    name: { ar: 'تكنولوجيا', en: 'Tech' },
    preview: '#2563eb',
    description: { ar: 'ثيم تكنولوجي داكن - ناف مع بحث، كروت حادة بتوهج عند التحويم', en: 'Dark tech theme - search-forward nav, sharp glowing cards' },
    emoji: '💻',
    vibe: { ar: 'مثالي لمتاجر الإلكترونيات والأجهزة', en: 'Perfect for electronics & gadget stores' },

    colors: {
      primary: '#2563eb',
      primaryFg: '#ffffff',
      secondary: '#111827',
      secondaryFg: '#e5e7eb',
      accent: '#22d3ee',
      bg: '#0b1220',
      text: '#e5e7eb',
      navBg: '#0b1220',
      navFg: '#e5e7eb',
      navBorder: 'rgba(34,211,238,0.15)',
      footerBg: '#070b14',
      footerFg: '#9ca3af',
      cardBg: '#111827',
      cardShadow: '0 4px 20px rgba(37,99,235,0.2)',
      badgeBg: 'rgba(34,211,238,0.12)',
      badgeFg: '#22d3ee',
      heroButtonBg: '#0b1220',
      heroButtonText: '#22d3ee',
    },

    nav: {
      style: 'top',
      layout: 'classic',
      height: 'h-16',
      sticky: true,
      showSearch: true,
      searchStyle: 'inline',
      mobileMenu: 'drawer-right',
      mobileBottom: false,
      mobileBottomItems: [],
      mobileTopItems: [],
      logoPosition: 'left',
      linksPosition: 'right',
      iconsPosition: 'right',
      borderBottom: true,
      transparent: false,
    },

    categories: {
      style: 'grid',
      columns: 3,
      showLabel: 'always',
      labelStyle: 'below',
      shape: 'square',
      aspectRatio: 'square',
      gap: 'gap-4',
      firstItemFull: false,
    },

    buttons: {
      radius: 'rounded-md',
      size: 'px-8 py-3',
      style: 'filled',
      font: 'font-bold',
    },

    card: {
      radius: 'rounded-md',
      shadow: 'shadow-md',
      hoverEffect: 'glow',
      imageHeight: 'h-48 md:h-72',
      padding: 'p-4',
      colsMobile: 'grid-cols-2',
      colsDesktop: 'md:grid-cols-4',
      gapMobile: 'gap-4',
      gapDesktop: 'md:gap-6',
      nameFontSize: 'text-sm md:text-xl',
      priceFontSize: 'text-xs md:text-lg',
      priceEmphasis: 'price',
      saleColor: '#22d3ee',
      showQuickAdd: true,
      quickAddBg: '#2563eb',
      quickAddText: '#ffffff',
      discountBadgeBg: '#2563eb',
      discountBadgeText: '#ffffff',
      showColorDots: false,
      showLowStockBadge: true,
      homeColsMobile: '',
      homeColsDesktop: '',
      homeGapMobile: '',
      homeGapDesktop: '',
    },

    font: {
      body: 'font-sans',
      heading: 'font-bold',
      tracking: 'tracking-normal',
    },
    fontFamily: 'ibm-plex-arabic',
  },

  // ==============================
  // ثيم 7 - Jewelry (مجوهرات فاخرة)
  // ==============================
  jewelry: {
    id: 'jewelry',
    name: { ar: 'مجوهرات فاخرة', en: 'Luxury Jewelry' },
    preview: '#9c7a28',
    description: { ar: 'ثيم فاخر هادئ - مساحات واسعة، لمسة ذهبية', en: 'Elegant luxury theme - generous whitespace, gold accents' },
    emoji: '💎',
    vibe: { ar: 'مثالي لمتاجر المجوهرات والإكسسوارات الفاخرة', en: 'Perfect for jewelry & luxury accessories' },

    colors: {
      primary: '#9c7a28',
      primaryFg: '#ffffff',
      secondary: '#faf7f0',
      secondaryFg: '#3f3421',
      accent: '#d4af37',
      bg: '#fffdf8',
      text: '#2b2416',
      navBg: '#fffdf8',
      navFg: '#3f3421',
      navBorder: 'rgba(212,175,55,0.2)',
      footerBg: '#1c1810',
      footerFg: '#e8dfc8',
      cardBg: '#ffffff',
      cardShadow: '0 4px 24px rgba(212,175,55,0.12)',
      badgeBg: '#faf7f0',
      badgeFg: '#9c7a28',
      heroButtonBg: '#ffffff',
      heroButtonText: '#9c7a28',
    },

    nav: {
      style: 'top',
      layout: 'centered-logo',
      height: 'h-20',
      sticky: true,
      showSearch: false,
      searchStyle: 'overlay',
      mobileMenu: 'fullscreen',
      mobileBottom: false,
      mobileBottomItems: [],
      mobileTopItems: [],
      logoPosition: 'center',
      linksPosition: 'left',
      iconsPosition: 'right',
      borderBottom: false,
      transparent: true,
    },

    categories: {
      style: 'carousel',
      columns: 1,
      showLabel: 'always',
      labelStyle: 'below',
      shape: 'rounded',
      aspectRatio: 'portrait',
      gap: 'gap-6',
      firstItemFull: false,
    },

    buttons: {
      radius: 'rounded-none',
      size: 'px-10 py-3',
      style: 'outline',
      font: 'font-bold tracking-widest uppercase text-xs',
    },

    card: {
      radius: 'rounded-none',
      shadow: 'shadow-none',
      hoverEffect: 'lift',
      imageHeight: 'h-56 md:h-96',
      padding: 'p-4 md:p-6',
      colsMobile: 'grid-cols-2',
      colsDesktop: 'md:grid-cols-3',
      gapMobile: 'gap-6',
      gapDesktop: 'md:gap-10',
      nameFontSize: 'text-sm md:text-xl',
      priceFontSize: 'text-xs md:text-lg',
      priceEmphasis: 'name',
      saleColor: '#9c7a28',
      showQuickAdd: false,
      quickAddBg: '#000000',
      quickAddText: '#ffffff',
      discountBadgeBg: '#9c7a28',
      discountBadgeText: '#ffffff',
      showColorDots: false,
      showLowStockBadge: false,
      homeColsMobile: '',
      homeColsDesktop: '',
      homeGapMobile: '',
      homeGapDesktop: '',
    },

    font: {
      body: 'font-serif',
      heading: 'font-semibold tracking-wide',
      tracking: 'tracking-wide',
    },
    fontFamily: 'el-messiri',
  },

  // ==============================
  // ثيم 8 - Cosmetics (بيوتي)
  // ==============================
  cosmetics: {
    id: 'cosmetics',
    name: { ar: 'بيوتي', en: 'Beauty' },
    preview: '#db2777',
    description: { ar: 'ثيم ناعم - ألوان باستيل، كروت دائرية ناعمة', en: 'Soft pastel theme - rounded dreamy cards' },
    emoji: '💄',
    vibe: { ar: 'مثالي لمتاجر مستحضرات التجميل والعناية بالبشرة', en: 'Perfect for beauty & skincare stores' },

    colors: {
      primary: '#db2777',
      primaryFg: '#ffffff',
      secondary: '#fdf2f8',
      secondaryFg: '#831843',
      accent: '#fb7185',
      bg: '#fffafb',
      text: '#4a1d2f',
      navBg: '#fffafb',
      navFg: '#831843',
      navBorder: 'rgba(219,39,119,0.1)',
      footerBg: '#fce7f3',
      footerFg: '#831843',
      cardBg: '#ffffff',
      cardShadow: '0 4px 16px rgba(219,39,119,0.08)',
      badgeBg: '#fce7f3',
      badgeFg: '#db2777',
      heroButtonBg: '#ffffff',
      heroButtonText: '#db2777',
    },

    nav: {
      style: 'top',
      layout: 'centered-logo',
      height: 'h-16',
      sticky: true,
      showSearch: true,
      searchStyle: 'inline',
      mobileMenu: 'drawer-left',
      mobileBottom: false,
      mobileBottomItems: [],
      mobileTopItems: [],
      logoPosition: 'left',
      linksPosition: 'right',
      iconsPosition: 'right',
      borderBottom: true,
      transparent: false,
    },

    categories: {
      style: 'grid',
      columns: 3,
      showLabel: 'always',
      labelStyle: 'below',
      shape: 'circle',
      aspectRatio: 'square',
      gap: 'gap-4',
      firstItemFull: false,
    },

    buttons: {
      radius: 'rounded-full',
      size: 'px-8 py-3',
      style: 'filled',
      font: 'font-semibold',
    },

    card: {
      radius: 'rounded-2xl',
      shadow: 'shadow-sm',
      hoverEffect: 'scale',
      imageHeight: 'h-48 md:h-72',
      padding: 'p-4',
      colsMobile: 'grid-cols-2',
      colsDesktop: 'md:grid-cols-3',
      gapMobile: 'gap-4',
      gapDesktop: 'md:gap-8',
      nameFontSize: 'text-sm md:text-xl',
      priceFontSize: 'text-xs md:text-lg',
      priceEmphasis: 'price',
      saleColor: '#db2777',
      showQuickAdd: true,
      quickAddBg: '#db2777',
      quickAddText: '#ffffff',
      discountBadgeBg: '#fb7185',
      discountBadgeText: '#ffffff',
      showColorDots: true,
      showLowStockBadge: false,
      homeColsMobile: '',
      homeColsDesktop: '',
      homeGapMobile: '',
      homeGapDesktop: '',
    },

    font: {
      body: 'font-sans',
      heading: 'font-semibold',
      tracking: 'tracking-normal',
    },
    fontFamily: 'tajawal',
  },

  // ==============================
  // ثيم 9 - Kids & Toys (أطفال وألعاب)
  // ==============================
  kids: {
    id: 'kids',
    name: { ar: 'أطفال وألعاب', en: 'Kids & Toys' },
    preview: '#f97316',
    description: { ar: 'ثيم مرح ملوّن - ناف تحتاني، أزرار كبيرة مدورة', en: 'Playful colorful theme - bottom nav, big rounded buttons' },
    emoji: '🧸',
    vibe: { ar: 'مثالي لمتاجر الألعاب ومنتجات الأطفال', en: 'Perfect for toy & kids stores' },

    colors: {
      primary: '#f97316',
      primaryFg: '#ffffff',
      secondary: '#fef9c3',
      secondaryFg: '#7c2d12',
      accent: '#8b5cf6',
      bg: '#fffbeb',
      text: '#422006',
      navBg: '#ffffff',
      navFg: '#7c2d12',
      navBorder: 'rgba(249,115,22,0.15)',
      footerBg: '#7c2d12',
      footerFg: '#fff7ed',
      cardBg: '#ffffff',
      cardShadow: '0 6px 16px rgba(249,115,22,0.15)',
      badgeBg: '#fef9c3',
      badgeFg: '#c2410c',
      heroButtonBg: '#ffffff',
      heroButtonText: '#f97316',
    },

    nav: {
      style: 'top',
      layout: 'centered-logo',
      height: 'h-16',
      sticky: true,
      showSearch: true,
      searchStyle: 'overlay',
      mobileMenu: 'fullscreen',
      mobileBottom: true,
      mobileBottomItems: ['home', 'shop', 'cart', 'wishlist', 'account'],
      mobileTopItems: [],
      logoPosition: 'center',
      linksPosition: 'left',
      iconsPosition: 'right',
      borderBottom: false,
      transparent: false,
    },

    categories: {
      style: 'scroll',
      columns: 1,
      showLabel: 'always',
      labelStyle: 'pill',
      shape: 'circle',
      aspectRatio: 'square',
      gap: 'gap-3',
      firstItemFull: false,
    },

    buttons: {
      radius: 'rounded-full',
      size: 'px-8 py-3',
      style: 'filled',
      font: 'font-extrabold',
    },

    card: {
      radius: 'rounded-2xl',
      shadow: 'shadow-md',
      hoverEffect: 'scale',
      imageHeight: 'h-44 md:h-64',
      padding: 'p-3',
      colsMobile: 'grid-cols-2',
      colsDesktop: 'md:grid-cols-4',
      gapMobile: 'gap-3',
      gapDesktop: 'md:gap-6',
      nameFontSize: 'text-sm md:text-xl',
      priceFontSize: 'text-xs md:text-lg',
      priceEmphasis: 'price',
      saleColor: '#8b5cf6',
      showQuickAdd: true,
      quickAddBg: '#8b5cf6',
      quickAddText: '#ffffff',
      discountBadgeBg: '#8b5cf6',
      discountBadgeText: '#ffffff',
      showColorDots: true,
      showLowStockBadge: false,
      homeColsMobile: '',
      homeColsDesktop: '',
      homeGapMobile: '',
      homeGapDesktop: '',
    },

    font: {
      body: 'font-sans',
      heading: 'font-extrabold',
      tracking: 'tracking-normal',
    },
    fontFamily: 'almarai',
  },

  // ==============================
  // ثيم 10 - Furniture & Home (أثاث ومنزل)
  // ==============================
  furniture: {
    id: 'furniture',
    name: { ar: 'أثاث ومنزل', en: 'Furniture & Home' },
    preview: '#78350f',
    description: { ar: 'ثيم دافئ ترابي - صور عريضة، مساحات واسعة', en: 'Warm earthy theme - wide imagery, generous spacing' },
    emoji: '🛋️',
    vibe: { ar: 'مثالي لمتاجر الأثاث والمفروشات المنزلية', en: 'Perfect for furniture & home decor stores' },

    colors: {
      primary: '#78350f',
      primaryFg: '#fdf6ec',
      secondary: '#f5efe3',
      secondaryFg: '#5c4420',
      accent: '#a16207',
      bg: '#fdfaf4',
      text: '#3a2e1a',
      navBg: '#fdfaf4',
      navFg: '#5c4420',
      navBorder: 'rgba(120,53,15,0.12)',
      footerBg: '#3a2e1a',
      footerFg: '#f5efe3',
      cardBg: '#ffffff',
      cardShadow: '0 4px 14px rgba(120,53,15,0.1)',
      badgeBg: '#f5efe3',
      badgeFg: '#78350f',
      heroButtonBg: '#ffffff',
      heroButtonText: '#78350f',
    },

    nav: {
      style: 'top',
      layout: 'classic',
      height: 'h-18',
      sticky: true,
      showSearch: true,
      searchStyle: 'inline',
      mobileMenu: 'dropdown',
      mobileBottom: false,
      mobileBottomItems: [],
      mobileTopItems: [],
      logoPosition: 'left',
      linksPosition: 'right',
      iconsPosition: 'right',
      borderBottom: true,
      transparent: false,
    },

    categories: {
      style: 'masonry',
      columns: 2,
      showLabel: 'hover',
      labelStyle: 'overlay',
      shape: 'rounded',
      aspectRatio: 'landscape',
      gap: 'gap-6',
      firstItemFull: true,
    },

    buttons: {
      radius: 'rounded-sm',
      size: 'px-8 py-3',
      style: 'filled',
      font: 'font-semibold',
    },

    card: {
      radius: 'rounded-lg',
      shadow: 'shadow-sm',
      hoverEffect: 'lift',
      imageHeight: 'h-48 md:h-80',
      padding: 'p-4',
      colsMobile: 'grid-cols-1',
      colsDesktop: 'md:grid-cols-3',
      gapMobile: 'gap-4',
      gapDesktop: 'md:gap-8',
      nameFontSize: 'text-sm md:text-xl',
      priceFontSize: 'text-xs md:text-lg',
      priceEmphasis: 'name',
      saleColor: '#a16207',
      showQuickAdd: false,
      quickAddBg: '#78350f',
      quickAddText: '#ffffff',
      discountBadgeBg: '#78350f',
      discountBadgeText: '#ffffff',
      showColorDots: false,
      showLowStockBadge: false,
      homeColsMobile: '',
      homeColsDesktop: '',
      homeGapMobile: '',
      homeGapDesktop: '',
    },

    font: {
      body: 'font-serif',
      heading: 'font-semibold',
      tracking: 'tracking-normal',
    },
    fontFamily: 'cairo',
  },

  // ==============================
  // ثيم 11 - Grocery (سوبر ماركت)
  // ==============================
  grocery: {
    id: 'grocery',
    name: { ar: 'سوبر ماركت', en: 'Grocery' },
    preview: '#16a34a',
    description: { ar: 'ثيم حيوي - كروت مدمجة، تركيز على العروض', en: 'Vibrant theme - compact cards, deal-focused' },
    emoji: '🛒',
    vibe: { ar: 'مثالي لمتاجر المواد الغذائية والسوبر ماركت', en: 'Perfect for grocery & supermarket stores' },

    colors: {
      primary: '#16a34a',
      primaryFg: '#ffffff',
      secondary: '#f0fdf4',
      secondaryFg: '#14532d',
      accent: '#f97316',
      bg: '#ffffff',
      text: '#1c1917',
      navBg: '#16a34a',
      navFg: '#ffffff',
      navBorder: 'rgba(255,255,255,0.15)',
      footerBg: '#14532d',
      footerFg: '#f0fdf4',
      cardBg: '#ffffff',
      cardShadow: '0 2px 8px rgba(0,0,0,0.08)',
      badgeBg: '#fff7ed',
      badgeFg: '#f97316',
      heroButtonBg: '#ffffff',
      heroButtonText: '#16a34a',
    },

    nav: {
      style: 'top',
      layout: 'classic',
      height: 'h-14',
      sticky: true,
      showSearch: true,
      searchStyle: 'inline',
      mobileMenu: 'dropdown',
      mobileBottom: true,
      mobileBottomItems: ['home', 'shop', 'cart', 'wishlist', 'account'],
      mobileTopItems: [],
      logoPosition: 'left',
      linksPosition: 'right',
      iconsPosition: 'right',
      borderBottom: false,
      transparent: false,
    },

    categories: {
      style: 'grid',
      columns: 4,
      showLabel: 'always',
      labelStyle: 'below',
      shape: 'rounded',
      aspectRatio: 'square',
      gap: 'gap-2',
      firstItemFull: false,
    },

    buttons: {
      radius: 'rounded-md',
      size: 'px-6 py-2.5',
      style: 'filled',
      font: 'font-bold',
    },

    card: {
      radius: 'rounded-md',
      shadow: 'shadow-sm',
      hoverEffect: 'none',
      imageHeight: 'h-36 md:h-56',
      padding: 'p-2',
      colsMobile: 'grid-cols-3',
      colsDesktop: 'md:grid-cols-5',
      gapMobile: 'gap-2',
      gapDesktop: 'md:gap-4',
      nameFontSize: 'text-xs md:text-base',
      priceFontSize: 'text-xs md:text-lg',
      priceEmphasis: 'price',
      saleColor: '#dc2626',
      showQuickAdd: true,
      quickAddBg: '#16a34a',
      quickAddText: '#ffffff',
      discountBadgeBg: '#dc2626',
      discountBadgeText: '#ffffff',
      showColorDots: false,
      showLowStockBadge: true,
      homeColsMobile: '',
      homeColsDesktop: '',
      homeGapMobile: '',
      homeGapDesktop: '',
    },

    font: {
      body: 'font-sans',
      heading: 'font-bold',
      tracking: 'tracking-normal',
    },
    fontFamily: 'changa',
  },

  // ==============================
  // ثيم 12 - Sports & Fitness (رياضة ولياقة)
  // ==============================
  sports: {
    id: 'sports',
    name: { ar: 'رياضة ولياقة', en: 'Sports & Fitness' },
    preview: '#111827',
    description: { ar: 'ثيم قوي وجريء - ناف تحتاني، أزرار حادة', en: 'Bold energetic theme - bottom nav, sharp buttons' },
    emoji: '🏋️',
    vibe: { ar: 'مثالي لمتاجر الأدوات الرياضية والملابس الرياضية', en: 'Perfect for sports gear & athletic wear stores' },

    colors: {
      primary: '#111827',
      primaryFg: '#ffffff',
      secondary: '#fef08a',
      secondaryFg: '#111827',
      accent: '#eab308',
      bg: '#ffffff',
      text: '#111827',
      navBg: '#111827',
      navFg: '#ffffff',
      navBorder: 'rgba(234,179,8,0.25)',
      footerBg: '#000000',
      footerFg: '#f3f4f6',
      cardBg: '#f9fafb',
      cardShadow: 'none',
      badgeBg: '#111827',
      badgeFg: '#eab308',
      heroButtonBg: '#eab308',
      heroButtonText: '#111827',
    },

    nav: {
      style: 'top',
      layout: 'minimal',
      height: 'h-14',
      sticky: true,
      showSearch: true,
      searchStyle: 'overlay',
      mobileMenu: 'drawer-right',
      mobileBottom: true,
      mobileBottomItems: ['home', 'shop', 'cart', 'wishlist', 'account'],
      mobileTopItems: [],
      logoPosition: 'center',
      linksPosition: 'right',
      iconsPosition: 'left',
      borderBottom: false,
      transparent: false,
    },

    categories: {
      style: 'scroll',
      columns: 1,
      showLabel: 'always',
      labelStyle: 'below',
      shape: 'square',
      aspectRatio: 'portrait',
      gap: 'gap-3',
      firstItemFull: false,
    },

    buttons: {
      radius: 'rounded-sm',
      size: 'px-6 py-2.5',
      style: 'filled',
      font: 'font-black uppercase tracking-wider text-sm',
    },

    card: {
      radius: 'rounded-none',
      shadow: 'shadow-none',
      hoverEffect: 'lift',
      imageHeight: 'h-52 md:h-80',
      padding: 'p-3',
      colsMobile: 'grid-cols-2',
      colsDesktop: 'md:grid-cols-3',
      gapMobile: 'gap-4',
      gapDesktop: 'md:gap-8',
      nameFontSize: 'text-sm md:text-xl',
      priceFontSize: 'text-xs md:text-lg',
      priceEmphasis: 'price',
      saleColor: '#eab308',
      showQuickAdd: false,
      quickAddBg: '#111827',
      quickAddText: '#eab308',
      discountBadgeBg: '#eab308',
      discountBadgeText: '#111827',
      showColorDots: false,
      showLowStockBadge: true,
      homeColsMobile: '',
      homeColsDesktop: '',
      homeGapMobile: '',
      homeGapDesktop: '',
    },

    font: {
      body: 'font-sans',
      heading: 'font-black uppercase',
      tracking: 'tracking-tight',
    },
    fontFamily: 'changa',
  },
};

// الثيم الافتراضي
export const DEFAULT_THEME_ID = 'classic';

/**
 * getTheme(id, adminSettingsRef?)
 *
 * الأولوية:
 *  1. لو ThemeBuilder شغال وعامل _liveTheme → يتطبق فوراً (live preview)
 *  2. لو id === 'custom' وفيه customTheme محفوظ → نرجعه
 *  3. لو id موجود في THEMES → نرجع الثيم الجاهز
 *  4. fallback → classic
 *
 * adminSettingsRef هو adminSettings (useRef) من App.jsx — اختياري
 */
export const getTheme = (id, adminSettingsRef = null) => {
  const settings = adminSettingsRef?.current ?? null;

  // Live preview من ThemeBuilder (بييجي لحظة التعديل قبل الحفظ)
  if (settings?._liveTheme?.colors) return settings._liveTheme;

  // ثيم مخصص محفوظ في DB
  if (id === 'custom' && settings?.customTheme?.colors) return settings.customTheme;

  // ثيم جاهز
  return THEMES[id] || THEMES[DEFAULT_THEME_ID];
};

// للـ ThemeBuilder (نفس الـ THEMES بـ alias)
export const PRESETS = THEMES;

// قائمة الثيمات للعرض في الأدمن
export const THEME_LIST = Object.values(THEMES);