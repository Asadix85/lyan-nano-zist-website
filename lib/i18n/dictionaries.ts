export type Locale = 'fa' | 'en' | 'nl';

export const locales: { code: Locale; label: string; native: string; dir: 'rtl' | 'ltr' }[] = [
  { code: 'fa', label: 'Persian', native: 'فارسی', dir: 'rtl' },
  { code: 'en', label: 'English', native: 'English', dir: 'ltr' },
  { code: 'nl', label: 'Dutch', native: 'Nederlands', dir: 'ltr' },
];

export const defaultLocale: Locale = 'fa';

export type Dictionary = {
  nav: {
    home: string;
    about: string;
    services: string;
    products: string;
    blog: string;
    contact: string;
    consult: string;
    menu: string;
  };
  brand: {
    name: string;
    nameEn: string;
    tagline: string;
  };
  home: {
    badge: string;
    heroTitle1: string;
    heroTitle2: string;
    heroTitle3Before: string;
    heroTitle3Highlight: string;
    heroTitle3After: string;
    heroDesc: string;
    phageName: string;
    stat1Value: string;
    stat1Label: string;
    stat2Value: string;
    stat2Label: string;
    stat3Value: string;
    stat3Label: string;
    ctaPrimary: string;
    ctaSecondary: string;
    benefitsEyebrow: string;
    benefitsTitle: string;
    benefitsSubtitle: string;
    benefit1Title: string;
    benefit1Desc: string;
    benefit2Title: string;
    benefit2Desc: string;
    benefit3Title: string;
    benefit3Desc: string;
    compareEyebrow: string;
    compareTitle: string;
    compareVs: string;
    colMetric: string;
    colPhage: string;
    colAntibiotic: string;
    row1Metric: string;
    row1Phage: string;
    row1Anti: string;
    row2Metric: string;
    row2Phage: string;
    row2Anti: string;
    row3Metric: string;
    row3Phage: string;
    row3Anti: string;
    row4Metric: string;
    row4Phage: string;
    row4Anti: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    step4Title: string;
    step4Desc: string;
    consultEyebrow: string;
    consultTitle1: string;
    consultTitle2: string;
    consultDesc: string;
    consultItem1: string;
    consultItem2: string;
    consultItem3: string;
    consultItem4: string;
    formTitle: string;
    formHint: string;
    stripName: string;
    stripMeta: string;
    stripProducts: string;
    stripContact: string;
  };
  form: {
    name: string;
    phone: string;
    farmName: string;
    herdSize: string;
    herdPlaceholder: string;
    herd1: string;
    herd2: string;
    herd3: string;
    herd4: string;
    city: string;
    message: string;
    messagePlaceholder: string;
    submit: string;
    submitting: string;
    privacy: string;
    successTitle: string;
    successDesc: string;
    error: string;
  };
  footer: {
    aboutText: string;
    quickLinks: string;
    technology: string;
    contactInfo: string;
    phageWhat: string;
    diagnosticKits: string;
    foodSafety: string;
    animalHealth: string;
    address: string;
    rights: string;
    madeWith: string;
  };
  about: {
    eyebrow: string;
    title: string;
    titleHighlight: string;
    intro: string;
    storyEyebrow: string;
    storyTitle: string;
    storyP1: string;
    storyP2: string;
    missionTitle: string;
    missionText: string;
    visionTitle: string;
    visionText: string;
    valuesEyebrow: string;
    valuesTitle: string;
    v1Title: string;
    v1Desc: string;
    v2Title: string;
    v2Desc: string;
    v3Title: string;
    v3Desc: string;
    v4Title: string;
    v4Desc: string;
    ctaTitle: string;
    ctaDesc: string;
    ctaBtn: string;
  };
  products: {
    eyebrow: string;
    title: string;
    intro: string;
    stat1: string;
    stat1Label: string;
    stat2: string;
    stat2Label: string;
    stat3: string;
    stat3Label: string;
    whatTitle: string;
    whatEyebrow: string;
    whatP1: string;
    whatP2: string;
    pilotBtn: string;
    feature1: string;
    feature2: string;
    feature3: string;
    feature4: string;
    feature5: string;
    compareTitle: string;
    phageCol: string;
    antiCol: string;
    p1: string;
    p2: string;
    p3: string;
    p4: string;
    a1: string;
    a2: string;
    a3: string;
    a4: string;
    ctaTitle: string;
    ctaDesc: string;
    ctaBtn: string;
  };
  services: {
    eyebrow: string;
    title: string;
    intro: string;
    s1Title: string;
    s1Desc: string;
    s2Title: string;
    s2Desc: string;
    s3Title: string;
    s3Desc: string;
    s4Title: string;
    s4Desc: string;
    howEyebrow: string;
    howTitle: string;
    step1: string;
    step1Desc: string;
    step2: string;
    step2Desc: string;
    step3: string;
    step3Desc: string;
    step4: string;
    step4Desc: string;
    whyEyebrow: string;
    whyTitle: string;
    why1: string;
    why2: string;
    why3: string;
    ctaTitle: string;
    ctaDesc: string;
    ctaBtn: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    intro: string;
    name: string;
    email: string;
    subject: string;
    message: string;
    send: string;
    sending: string;
    success: string;
    error: string;
    infoTitle: string;
    addressLabel: string;
    address: string;
    phoneLabel: string;
    emailLabel: string;
  };
  blog: {
    eyebrow: string;
    title: string;
    intro: string;
    empty: string;
    readMore: string;
  };
};

const fa: Dictionary = {
  nav: {
    home: 'صفحه اصلی',
    about: 'درباره ما',
    services: 'خدمات',
    products: 'محصولات',
    blog: 'وبلاگ',
    contact: 'تماس با ما',
    consult: 'درخواست مشاوره',
    menu: 'منو',
  },
  brand: {
    name: 'لیان',
    nameEn: 'NANO ZIST',
    tagline: 'لیان نانو زیست',
  },
  home: {
    badge: 'نسل نوین درمان بیولوژیک · دامداری صنعتی',
    heroTitle1: 'درمان هدفمند',
    heroTitle2: 'ورم پستان',
    heroTitle3Before: 'بدون',
    heroTitle3Highlight: 'یک قطره آنتی‌بیوتیک',
    heroTitle3After: 'در شیر',
    heroDesc:
      'با فناوری باکتریوفاژهای اختصاصی «فاژپروار»، بدون دور ریختن شیر و بدون دوره پرهیز مصرف، گله را درمان کنید و راندمان تولید را حفظ کنید.',
    phageName: 'فاژپروار',
    stat1Value: '۰ روز',
    stat1Label: 'Withdrawal',
    stat2Value: '۱۰۰٪',
    stat2Label: 'تارگت پاتوژن',
    stat3Value: '+۱۵٪',
    stat3Label: 'تناژ قابل فروش',
    ctaPrimary: 'دریافت پروتکل درمانی',
    ctaSecondary: 'آشنایی با فاژپروار',
    benefitsEyebrow: 'مزیت‌های محوری',
    benefitsTitle: 'فراتر از آنتی‌بیوتیک',
    benefitsSubtitle: 'تحول در سلامت پستان دام، بدون آسیب به بافت و بدون افت راندمان کارخانه لبنی',
    benefit1Title: 'حذف رد آنتی‌بیوتیک در شیر',
    benefit1Desc:
      'باکتریوفاژها پروتئین‌های کاملاً زیستی هستند؛ هیچ پسماند شیمیایی در شیر باقی نمی‌گذارند و تداخل تستی در آزمایشگاه کارخانجات لبنی ایجاد نمی‌کنند.',
    benefit2Title: 'افزایش تولید و سودآوری',
    benefit2Desc: 'جلوگیری از حذف شیر روزانه؛ تمام شیر دوشیده‌شده در طول درمان قابل تحویل است.',
    benefit3Title: 'درمان بهینه و تخصصی',
    benefit3Desc: 'فاژها فقط باکتری عامل ورم را لیز می‌کنند؛ فلور مفید کارتیه سالم می‌ماند.',
    compareEyebrow: 'مقایسه علمی',
    compareTitle: 'فاژپروار',
    compareVs: 'در برابر',
    colMetric: 'شاخص',
    colPhage: 'فاژپروار',
    colAntibiotic: 'آنتی‌بیوتیک',
    row1Metric: 'دوره پرهیز شیر',
    row1Phage: 'صفر روز',
    row1Anti: '۳ تا ۷ روز دورریز',
    row2Metric: 'مقاومت میکروبی',
    row2Phage: 'بدون AMR',
    row2Anti: 'مقاومت پایدار',
    row3Metric: 'هدف‌گیری',
    row3Phage: 'اختصاصی پاتوژن',
    row3Anti: 'تخریب فلور مفید',
    row4Metric: 'شاخص SCC',
    row4Phage: 'کاهش سریع · گرید ممتاز',
    row4Anti: 'کاهش کند و نوسانی',
    step1Title: 'اتصال',
    step1Desc: 'فاژ به گیرنده باکتری هدف می‌چسبد',
    step2Title: 'نفوذ',
    step2Desc: 'ژنوم وارد سلول می‌شود و تکثیر می‌کند',
    step3Title: 'لیز',
    step3Desc: 'باکتری متلاشی می‌شود؛ فلور سالم می‌ماند',
    step4Title: 'پاکسازی',
    step4Desc: 'فاژها پس از درمان از بدن خارج می‌شوند',
    consultEyebrow: 'مشاوره تخصصی و سفارش پایلوت',
    consultTitle1: 'مشاوره تخصصی',
    consultTitle2: 'و سفارش پایلوت',
    consultDesc:
      'اطلاعات دامداری را ثبت کنید تا کارشناسان وتِک و بیوتکنولوژی فاژپروار برای هماهنگی تست پایلوت و ارسال کاتالوگ فنی با شما تماس بگیرند.',
    consultItem1: 'مشاوره رایگان با تیم تخصصی',
    consultItem2: 'کاتالوگ فنی فاژپروار',
    consultItem3: 'امکان اجرای پایلوت در فارم',
    consultItem4: 'صفر روز دوره پرهیز مصرف شیر',
    formTitle: 'فرم درخواست مشاوره',
    formHint: 'فیلدهای ستاره‌دار الزامی هستند · اطلاعات محرمانه می‌ماند',
    stripName: 'لیان نانو زیست',
    stripMeta: 'دانش‌بنیان · اصفهان · فاژپروار',
    stripProducts: 'محصولات',
    stripContact: 'تماس',
  },
  form: {
    name: 'نام و نام خانوادگی *',
    phone: 'شماره تماس *',
    farmName: 'نام دامداری / مجموعه',
    herdSize: 'اندازه گله',
    herdPlaceholder: 'انتخاب کنید',
    herd1: 'زیر ۵۰ رأس',
    herd2: '۵۰ تا ۲۰۰ رأس',
    herd3: '۲۰۰ تا ۵۰۰ رأس',
    herd4: 'بیش از ۵۰۰ رأس',
    city: 'شهر / استان',
    message: 'توضیحات (اختیاری)',
    messagePlaceholder: 'وضعیت فعلی گله، نیاز به پایلوت، یا سوال تخصصی...',
    submit: 'ثبت درخواست مشاوره و پایلوت',
    submitting: 'در حال ثبت...',
    privacy: 'اطلاعات شما محرمانه است و فقط برای هماهنگی مشاوره استفاده می‌شود.',
    successTitle: 'درخواست شما ثبت شد',
    successDesc: 'کارشناسان وتِک و بیوتکنولوژی فاژپروار به‌زودی با شما تماس می‌گیرند.',
    error: 'ارسال ناموفق بود. لطفاً دوباره تلاش کنید یا با ما تماس بگیرید.',
  },
  footer: {
    aboutText:
      'شرکت دانش‌بنیان فعال در حوزه زیست‌فناوری و نانوتکنولوژی با تمرکز بر کیت‌های تشخیصی مبتنی بر باکتریوفاژ.',
    quickLinks: 'دسترسی سریع',
    technology: 'فناوری',
    contactInfo: 'اطلاعات تماس',
    phageWhat: 'باکتریوفاژ چیست؟',
    diagnosticKits: 'کیت‌های تشخیصی',
    foodSafety: 'ایمنی غذایی',
    animalHealth: 'سلامت دام',
    address: 'خمینی‌شهر، استان اصفهان، کد مکانی PG98+7G3',
    rights: 'شرکت دانش‌بنیان لیان نانو زیست. تمامی حقوق محفوظ است.',
    madeWith: 'طراحی و توسعه با',
  },
  about: {
    eyebrow: 'شرکت دانش‌بنیان',
    title: 'درباره',
    titleHighlight: 'لیان نانو زیست',
    intro: 'ما با ترکیب دانش زیست‌فناوری و نانوتکنولوژی، کیت‌های تشخیصی مبتنی بر باکتریوفاژ را برای صنایع غذایی و دامداری طراحی و توسعه می‌دهیم.',
    storyEyebrow: 'داستان ما',
    storyTitle: 'از ایده تا راهکار عملی برای ایمنی غذایی',
    storyP1: 'لیان نانو زیست یک شرکت استارتاپی دانش‌بنیان در حوزه زیست‌فناوری و نانوتکنولوژی است که با تمرکز بر طراحی و توسعه کیت‌های نوین تشخیصی بر پایه باکتریوفاژها، به دنبال ارائه راهکارهای دقیق و سریع برای صنایع غذایی و دامداری‌ها است.',
    storyP2: 'توسعه راهکارهای باکتریوفاژمحور — از جمله فاژپروار برای درمان ورم پستان بدون آنتی‌بیوتیک — به‌منظور ارتقای سلامت دام، ایمنی شیر و کاهش مقاومت میکروبی.',
    missionTitle: 'مأموریت',
    missionText: 'توسعه راهکارهای باکتریوفاژمحور برای ارتقای سلامت دام، ایمنی شیر و کاهش مقاومت میکروبی.',
    visionTitle: 'چشم‌انداز',
    visionText: 'تبدیل شدن به مرجع منطقه‌ای فناوری فاژ در تشخیص و درمان بیولوژیک صنایع غذایی و دامداری.',
    valuesEyebrow: 'ارزش‌ها',
    valuesTitle: 'آنچه به آن پایبندیم',
    v1Title: 'نوآوری علمی',
    v1Desc: 'تکیه بر آخرین دستاوردهای زیست‌فناوری و نانوتکنولوژی برای خلق راهکارهای نسل جدید.',
    v2Title: 'دقت و اعتبار',
    v2Desc: 'هر کیت با استانداردهای سخت‌گیرانه اعتبارسنجی می‌شود تا نتایج قابل‌اعتماد ارائه دهد.',
    v3Title: 'تعهد به سلامت',
    v3Desc: 'هدف نهایی ما ارتقای ایمنی غذایی و سلامت دام برای حفاظت از جامعه است.',
    v4Title: 'پایداری و طبیعت',
    v4Desc: 'استفاده از قدرت طبیعی فاژها به‌جای روش‌های شیمیایی و آسیب‌زا.',
    ctaTitle: 'آماده همکاری هستید؟',
    ctaDesc: 'برای مشاوره تخصصی یا آشنایی بیشتر با محصولات با ما در تماس باشید.',
    ctaBtn: 'تماس با ما',
  },
  products: {
    eyebrow: 'محصول محوری لیان نانو زیست',
    title: 'فاژپروار',
    intro: 'سوسپانسیون درمانی مبتنی بر باکتریوفاژ برای درمان هدفمند ورم پستان — بدون یک قطره آنتی‌بیوتیک در شیر و بدون دوره پرهیز مصرف.',
    stat1: '۰ روز',
    stat1Label: 'دوره پرهیز مصرف شیر (Withdrawal)',
    stat2: '۱۰۰٪',
    stat2Label: 'تارگت اختصاصی پاتوژن عامل ورم',
    stat3: '+۱۵٪',
    stat3Label: 'حفظ تناژ شیر قابل فروش',
    whatTitle: 'فاژپروار چیست؟',
    whatEyebrow: 'سوسپانسیون درمانی',
    whatP1: 'فاژپروار یک راهکار بیولوژیک مبتنی بر باکتریوفاژهای اختصاصی است که برای درمان ورم پستان در دامداری‌های صنعتی طراحی شده. برخلاف آنتی‌بیوتیک‌های وسیع‌الطیف، فاژها فقط باکتری عامل بیماری را هدف قرار می‌دهند و فلور مفید پستان را حفظ می‌کنند.',
    whatP2: 'مهم‌ترین مزیت عملی برای دامدار: صفر روز دوره پرهیز مصرف شیر — یعنی در طول درمان نیازی به دور ریختن شیر نیست و تمام تولید قابل تحویل به کارخانه لبنی باقی می‌ماند.',
    pilotBtn: 'درخواست پایلوت فارم',
    feature1: 'بدون باقی‌مانده آنتی‌بیوتیک در شیر',
    feature2: 'بدون ایجاد مقاومت دارویی (AMR)',
    feature3: 'کاهش سریع شاخص SCC',
    feature4: 'حفظ فلور مفید کارتیه',
    feature5: 'مناسب دامداری‌های صنعتی',
    compareTitle: 'مقایسه سریع با آنتی‌بیوتیک',
    phageCol: 'فاژپروار',
    antiCol: 'آنتی‌بیوتیک رایج',
    p1: 'صفر روز Withdrawal',
    p2: 'تارگت اختصاصی پاتوژن',
    p3: 'بدون AMR',
    p4: 'کاهش سریع SCC',
    a1: '۳ تا ۷ روز دورریز شیر',
    a2: 'تخریب فلور مفید',
    a3: 'ایجاد مقاومت دارویی',
    a4: 'کاهش کند و نوسانی SCC',
    ctaTitle: 'آماده اجرای پایلوت در فارم خود هستید؟',
    ctaDesc: 'اطلاعات دامداری را ثبت کنید تا تیم فاژپروار برای هماهنگی تست پایلوت با شما تماس بگیرد.',
    ctaBtn: 'ثبت درخواست مشاوره',
  },
  services: {
    eyebrow: 'خدمات تخصصی',
    title: 'آنچه ارائه می‌دهیم',
    intro: 'از تشخیص تا درمان بیولوژیک — راهکارهای فاژمحور برای صنایع غذایی و دامداری.',
    s1Title: 'مشاوره تخصصی دامداری',
    s1Desc: 'ارزیابی وضعیت گله، تحلیل شاخص SCC و طراحی پروتکل درمانی فاژپروار متناسب با شرایط فارم شما.',
    s2Title: 'تست پایلوت در فارم',
    s2Desc: 'اجرای پایلوت کنترل‌شده برای سنجش اثربخشی و بازگشت سرمایه قبل از استقرار کامل.',
    s3Title: 'کیت‌های تشخیصی فاژ',
    s3Desc: 'توسعه و تأمین کیت‌های تشخیص سریع بر پایه باکتریوفاژ برای صنایع غذایی و دامداری.',
    s4Title: 'آموزش و پشتیبانی فنی',
    s4Desc: 'آموزش تیم دامداری و پشتیبانی مستمر در طول دوره درمان، پایش و گزارش‌دهی.',
    howEyebrow: 'فرآیند همکاری',
    howTitle: 'چگونه با هم کار می‌کنیم',
    step1: 'ثبت درخواست',
    step1Desc: 'اطلاعات فارم و نیاز خود را از طریق فرم مشاوره ارسال کنید.',
    step2: 'ارزیابی تخصصی',
    step2Desc: 'تیم وتِک وضعیت گله و داده‌های موجود را بررسی می‌کند.',
    step3: 'پایلوت میدانی',
    step3Desc: 'در صورت توافق، تست پایلوت فاژپروار در فارم اجرا می‌شود.',
    step4: 'استقرار و پشتیبانی',
    step4Desc: 'پروتکل نهایی، آموزش تیم و پشتیبانی مستمر پس از استقرار.',
    whyEyebrow: 'چرا لیان',
    whyTitle: 'مزیت همکاری با ما',
    why1: 'تیم تخصصی زیست‌فناوری و دامپزشکی',
    why2: 'تمرکز روی نتیجه عملی در فارم، نه فقط آزمایشگاه',
    why3: 'مسیر شفاف از مشاوره تا پایلوت و استقرار',
    ctaTitle: 'نیاز به مشاوره دارید؟',
    ctaDesc: 'درخواست خود را ثبت کنید تا کارشناسان فاژپروار با شما تماس بگیرند.',
    ctaBtn: 'درخواست مشاوره',
  },
  contact: {
    eyebrow: 'ارتباط با ما',
    title: 'تماس با لیان نانو زیست',
    intro: 'پیام خود را ارسال کنید؛ در کوتاه‌ترین زمان پاسخ می‌دهیم.',
    name: 'نام و نام خانوادگی',
    email: 'ایمیل',
    subject: 'موضوع',
    message: 'پیام',
    send: 'ارسال پیام',
    sending: 'در حال ارسال...',
    success: 'پیام شما با موفقیت ارسال شد.',
    error: 'خطا در ارسال. لطفاً دوباره تلاش کنید.',
    infoTitle: 'راه‌های ارتباطی',
    addressLabel: 'آدرس',
    address: 'خمینی‌شهر، استان اصفهان، کد مکانی PG98+7G3',
    phoneLabel: 'تلفن',
    emailLabel: 'ایمیل',
  },
  blog: {
    eyebrow: 'دانش و اخبار',
    title: 'وبلاگ',
    intro: 'مقالات و تازه‌های زیست‌فناوری، فاژ و سلامت دام.',
    empty: 'هنوز مقاله‌ای منتشر نشده است.',
    readMore: 'ادامه مطلب',
  },
};

const en: Dictionary = {
  nav: {
    home: 'Home',
    about: 'About',
    services: 'Services',
    products: 'Products',
    blog: 'Blog',
    contact: 'Contact',
    consult: 'Request consultation',
    menu: 'Menu',
  },
  brand: {
    name: 'Lyan',
    nameEn: 'NANO ZIST',
    tagline: 'Lyan Nano Zist',
  },
  home: {
    badge: 'Next-gen biological therapy · industrial dairy farms',
    heroTitle1: 'Targeted treatment',
    heroTitle2: 'of mastitis',
    heroTitle3Before: 'without',
    heroTitle3Highlight: 'a single drop of antibiotic',
    heroTitle3After: 'in milk',
    heroDesc:
      'With proprietary bacteriophage technology “PhageParvar”, treat your herd without discarding milk and without withdrawal periods — keep production quality and yield at their peak.',
    phageName: 'PhageParvar',
    stat1Value: '0 days',
    stat1Label: 'Withdrawal',
    stat2Value: '100%',
    stat2Label: 'Pathogen targeting',
    stat3Value: '+15%',
    stat3Label: 'Saleable milk volume',
    ctaPrimary: 'Get treatment protocol',
    ctaSecondary: 'Discover PhageParvar',
    benefitsEyebrow: 'Core benefits',
    benefitsTitle: 'Beyond antibiotics',
    benefitsSubtitle:
      'Better udder health without tissue damage and without loss of dairy plant efficiency',
    benefit1Title: 'No antibiotic residues in milk',
    benefit1Desc:
      'Bacteriophages are fully biological proteins; they leave no chemical residues in milk and do not interfere with dairy laboratory tests.',
    benefit2Title: 'Higher yield and profitability',
    benefit2Desc:
      'No daily milk discard due to drug withdrawal; all milk produced during treatment can be delivered to the dairy.',
    benefit3Title: 'Precise, specialized therapy',
    benefit3Desc:
      'Phages lyse only the mastitis-causing bacteria; the beneficial quarter flora remains intact.',
    compareEyebrow: 'Scientific comparison',
    compareTitle: 'PhageParvar',
    compareVs: 'vs',
    colMetric: 'Metric',
    colPhage: 'PhageParvar',
    colAntibiotic: 'Antibiotics',
    row1Metric: 'Milk withdrawal',
    row1Phage: 'Zero days',
    row1Anti: '3–7 days discard',
    row2Metric: 'Antimicrobial resistance',
    row2Phage: 'No AMR',
    row2Anti: 'Persistent resistance',
    row3Metric: 'Targeting',
    row3Phage: 'Pathogen-specific',
    row3Anti: 'Damages useful flora',
    row4Metric: 'SCC index',
    row4Phage: 'Fast drop · premium grade',
    row4Anti: 'Slow, fluctuating drop',
    step1Title: 'Attach',
    step1Desc: 'Phage binds to the target bacterium receptor',
    step2Title: 'Infect',
    step2Desc: 'Genome enters the cell and replicates',
    step3Title: 'Lyse',
    step3Desc: 'Pathogen is destroyed; useful flora stays safe',
    step4Title: 'Clear',
    step4Desc: 'Phages leave the animal after treatment',
    consultEyebrow: 'Expert advice & pilot order',
    consultTitle1: 'Expert consultation',
    consultTitle2: '& farm pilot',
    consultDesc:
      'Share your farm details so PhageParvar vet-tech and biotech specialists can arrange a pilot test and send the technical catalog.',
    consultItem1: 'Free consultation with the specialist team',
    consultItem2: 'PhageParvar technical catalog',
    consultItem3: 'On-farm pilot option',
    consultItem4: 'Zero milk withdrawal period',
    formTitle: 'Consultation request form',
    formHint: 'Fields marked with * are required · your data stays confidential',
    stripName: 'Lyan Nano Zist',
    stripMeta: 'Knowledge-based · Isfahan · PhageParvar',
    stripProducts: 'Products',
    stripContact: 'Contact',
  },
  form: {
    name: 'Full name *',
    phone: 'Phone number *',
    farmName: 'Farm / company name',
    herdSize: 'Herd size',
    herdPlaceholder: 'Select',
    herd1: 'Under 50 head',
    herd2: '50–200 head',
    herd3: '200–500 head',
    herd4: 'Over 500 head',
    city: 'City / region',
    message: 'Notes (optional)',
    messagePlaceholder: 'Current herd status, pilot needs, or technical questions...',
    submit: 'Submit consultation & pilot request',
    submitting: 'Submitting...',
    privacy: 'Your information is confidential and used only to arrange consultation.',
    successTitle: 'Request submitted',
    successDesc: 'PhageParvar vet-tech and biotech specialists will contact you soon.',
    error: 'Submission failed. Please try again or contact us.',
  },
  footer: {
    aboutText:
      'A knowledge-based company in biotechnology and nanotechnology, focused on bacteriophage-based diagnostic kits.',
    quickLinks: 'Quick links',
    technology: 'Technology',
    contactInfo: 'Contact',
    phageWhat: 'What is a bacteriophage?',
    diagnosticKits: 'Diagnostic kits',
    foodSafety: 'Food safety',
    animalHealth: 'Animal health',
    address: 'PG98+7G3, Khomeyni Shahr, Isfahan Province, Iran',
    rights: 'Lyan Nano Zist. All rights reserved.',
    madeWith: 'Designed & built with',
  },
  about: {
    eyebrow: 'Knowledge-based company',
    title: 'About',
    titleHighlight: 'Lyan Nano Zist',
    intro: 'We combine biotechnology and nanotechnology to design bacteriophage-based diagnostic solutions for the food and livestock industries.',
    storyEyebrow: 'Our story',
    storyTitle: 'From idea to practical food-safety solutions',
    storyP1: 'Lyan Nano Zist is a knowledge-based biotech startup focused on designing next-generation bacteriophage diagnostic kits for food safety and animal health.',
    storyP2: 'We develop phage-based solutions — including PhageParvar for antibiotic-free mastitis treatment — to improve animal health, milk safety and reduce antimicrobial resistance.',
    missionTitle: 'Mission',
    missionText: 'Advance phage-based solutions that improve animal health, milk safety and reduce antimicrobial resistance.',
    visionTitle: 'Vision',
    visionText: 'Become the regional reference for phage technology in biological diagnostics and therapy for food and livestock industries.',
    valuesEyebrow: 'Values',
    valuesTitle: 'What we stand for',
    v1Title: 'Scientific innovation',
    v1Desc: 'Building on the latest advances in biotech and nanotech to create next-generation solutions.',
    v2Title: 'Precision & reliability',
    v2Desc: 'Every kit is validated against strict standards to deliver trustworthy results.',
    v3Title: 'Commitment to health',
    v3Desc: 'Our goal is safer food and healthier livestock for the communities we serve.',
    v4Title: 'Sustainability',
    v4Desc: 'Harnessing the natural power of phages instead of harsh chemical approaches.',
    ctaTitle: 'Ready to work with us?',
    ctaDesc: 'Contact us for expert advice or to learn more about our products.',
    ctaBtn: 'Contact us',
  },
  products: {
    eyebrow: 'Core product of Lyan Nano Zist',
    title: 'PhageParvar',
    intro: 'A bacteriophage therapeutic suspension for targeted mastitis treatment — without a drop of antibiotic in milk and without withdrawal time.',
    stat1: '0 days',
    stat1Label: 'Milk withdrawal period',
    stat2: '100%',
    stat2Label: 'Pathogen-specific targeting',
    stat3: '+15%',
    stat3Label: 'Saleable milk volume retained',
    whatTitle: 'What is PhageParvar?',
    whatEyebrow: 'Therapeutic suspension',
    whatP1: 'PhageParvar is a biological solution based on specific bacteriophages designed for mastitis treatment in industrial dairy farms. Unlike broad-spectrum antibiotics, phages only target the disease-causing bacteria and spare beneficial udder flora.',
    whatP2: 'The key practical benefit for farmers: zero days milk withdrawal — no need to discard milk during treatment; the full yield remains deliverable to the dairy plant.',
    pilotBtn: 'Request farm pilot',
    feature1: 'No antibiotic residues in milk',
    feature2: 'No antimicrobial resistance (AMR)',
    feature3: 'Rapid SCC reduction',
    feature4: 'Preserves beneficial quarter flora',
    feature5: 'Built for industrial dairy farms',
    compareTitle: 'Quick comparison with antibiotics',
    phageCol: 'PhageParvar',
    antiCol: 'Common antibiotics',
    p1: 'Zero-day withdrawal',
    p2: 'Pathogen-specific targeting',
    p3: 'No AMR',
    p4: 'Rapid SCC drop',
    a1: '3–7 days milk discard',
    a2: 'Damages useful flora',
    a3: 'Creates drug resistance',
    a4: 'Slow, fluctuating SCC drop',
    ctaTitle: 'Ready to run a pilot on your farm?',
    ctaDesc: 'Share your farm details so the PhageParvar team can arrange a pilot test.',
    ctaBtn: 'Submit consultation request',
  },
  services: {
    eyebrow: 'Specialized services',
    title: 'What we offer',
    intro: 'From diagnostics to biological therapy — phage-based solutions for food and livestock industries.',
    s1Title: 'Dairy farm consulting',
    s1Desc: 'Herd assessment, SCC analysis and PhageParvar treatment protocols tailored to your farm.',
    s2Title: 'On-farm pilot testing',
    s2Desc: 'Controlled pilots to measure efficacy and return on investment before full deployment.',
    s3Title: 'Phage diagnostic kits',
    s3Desc: 'Development and supply of rapid phage-based diagnostic kits for food and livestock industries.',
    s4Title: 'Training & technical support',
    s4Desc: 'Farm-team training and ongoing support through treatment, monitoring and reporting.',
    howEyebrow: 'How we work',
    howTitle: 'Our collaboration process',
    step1: 'Submit a request',
    step1Desc: 'Share your farm details and needs through the consultation form.',
    step2: 'Expert assessment',
    step2Desc: 'Our vet-tech team reviews herd status and available data.',
    step3: 'Field pilot',
    step3Desc: 'If agreed, a PhageParvar pilot is run on your farm.',
    step4: 'Deploy & support',
    step4Desc: 'Final protocol, team training and continuous support after deployment.',
    whyEyebrow: 'Why Lyan',
    whyTitle: 'Why work with us',
    why1: 'Specialist biotech and veterinary team',
    why2: 'Focus on real farm outcomes, not only the lab',
    why3: 'Clear path from advice to pilot and full deployment',
    ctaTitle: 'Need advice?',
    ctaDesc: 'Submit a request and PhageParvar specialists will contact you.',
    ctaBtn: 'Request consultation',
  },
  contact: {
    eyebrow: 'Get in touch',
    title: 'Contact Lyan Nano Zist',
    intro: 'Send us a message; we will respond as soon as possible.',
    name: 'Full name',
    email: 'Email',
    subject: 'Subject',
    message: 'Message',
    send: 'Send message',
    sending: 'Sending...',
    success: 'Your message was sent successfully.',
    error: 'Failed to send. Please try again.',
    infoTitle: 'Contact details',
    addressLabel: 'Address',
    address: 'PG98+7G3, Khomeyni Shahr, Isfahan Province, Iran',
    phoneLabel: 'Phone',
    emailLabel: 'Email',
  },
  blog: {
    eyebrow: 'Knowledge & news',
    title: 'Blog',
    intro: 'Articles and updates on biotechnology, phages and animal health.',
    empty: 'No articles published yet.',
    readMore: 'Read more',
  },
};

const nl: Dictionary = {
  nav: {
    home: 'Home',
    about: 'Over ons',
    services: 'Diensten',
    products: 'Producten',
    blog: 'Blog',
    contact: 'Contact',
    consult: 'Advies aanvragen',
    menu: 'Menu',
  },
  brand: {
    name: 'Lyan',
    nameEn: 'NANO ZIST',
    tagline: 'Lyan Nano Zist',
  },
  home: {
    badge: 'Nieuwe generatie biologische therapie · industriële melkveebedrijven',
    heroTitle1: 'Gerichte behandeling',
    heroTitle2: 'van mastitis',
    heroTitle3Before: 'zonder',
    heroTitle3Highlight: 'een druppel antibioticum',
    heroTitle3After: 'in de melk',
    heroDesc:
      'Met de gepatenteerde bacteriofaagtechnologie “PhageParvar” behandelt u uw kudde zonder melkdumping en zonder wachttijd — kwaliteit en productie blijven op peil.',
    phageName: 'PhageParvar',
    stat1Value: '0 dagen',
    stat1Label: 'Wachttijd',
    stat2Value: '100%',
    stat2Label: 'Pathogeen-gericht',
    stat3Value: '+15%',
    stat3Label: 'Verkoopbare melkopbrengst',
    ctaPrimary: 'Behandelprotocol aanvragen',
    ctaSecondary: 'Ontdek PhageParvar',
    benefitsEyebrow: 'Kernvoordelen',
    benefitsTitle: 'Verder dan antibiotica',
    benefitsSubtitle:
      'Betere uiergezondheid zonder weefselschade en zonder verlies van efficiëntie in de zuivelfabriek',
    benefit1Title: 'Geen antibioticumresiduen in melk',
    benefit1Desc:
      'Bacteriofagen zijn volledig biologische eiwitten; ze laten geen chemische residuen achter in melk en verstoren geen laboratoriumtests van zuivelbedrijven.',
    benefit2Title: 'Hogere opbrengst en winst',
    benefit2Desc:
      'Geen dagelijkse melkdumping door medicijnwachttijd; alle melk tijdens de behandeling mag naar de fabriek.',
    benefit3Title: 'Precieze, gerichte therapie',
    benefit3Desc:
      'Fagen lyseren alleen de mastitisveroorzakende bacteriën; de nuttige kwartierflora blijft intact.',
    compareEyebrow: 'Wetenschappelijke vergelijking',
    compareTitle: 'PhageParvar',
    compareVs: 'versus',
    colMetric: 'Indicator',
    colPhage: 'PhageParvar',
    colAntibiotic: 'Antibiotica',
    row1Metric: 'Melkwachttijd',
    row1Phage: 'Nul dagen',
    row1Anti: '3–7 dagen dumpen',
    row2Metric: 'Antimicrobiële resistentie',
    row2Phage: 'Geen AMR',
    row2Anti: 'Blijvende resistentie',
    row3Metric: 'Targeting',
    row3Phage: 'Pathogeen-specifiek',
    row3Anti: 'Schaadt nuttige flora',
    row4Metric: 'SCC-index',
    row4Phage: 'Snelle daling · premium klasse',
    row4Anti: 'Trage, schommelende daling',
    step1Title: 'Hechten',
    step1Desc: 'Faag bindt aan de receptor van de doelbacterie',
    step2Title: 'Binnendringen',
    step2Desc: 'Genoom komt in de cel en vermenigvuldigt zich',
    step3Title: 'Lyseren',
    step3Desc: 'Pathogeen wordt vernietigd; nuttige flora blijft veilig',
    step4Title: 'Opruimen',
    step4Desc: 'Fagen verlaten het dier na de behandeling',
    consultEyebrow: 'Deskundig advies & pilotbestelling',
    consultTitle1: 'Deskundig advies',
    consultTitle2: '& boerderijpilot',
    consultDesc:
      'Registreer uw bedrijfsgegevens zodat de vet-tech- en biotech-specialisten van PhageParvar een pilot kunnen plannen en de technische catalogus sturen.',
    consultItem1: 'Gratis advies van het specialistenteam',
    consultItem2: 'Technische catalogus PhageParvar',
    consultItem3: 'Pilot op het bedrijf mogelijk',
    consultItem4: 'Nul dagen melkwachttijd',
    formTitle: 'Formulier adviesaanvraag',
    formHint: 'Velden met * zijn verplicht · uw gegevens blijven vertrouwelijk',
    stripName: 'Lyan Nano Zist',
    stripMeta: 'Kennisgedreven · Isfahan · PhageParvar',
    stripProducts: 'Producten',
    stripContact: 'Contact',
  },
  form: {
    name: 'Volledige naam *',
    phone: 'Telefoonnummer *',
    farmName: 'Naam bedrijf / boerderij',
    herdSize: 'Kuddegrootte',
    herdPlaceholder: 'Kies',
    herd1: 'Minder dan 50 stuks',
    herd2: '50–200 stuks',
    herd3: '200–500 stuks',
    herd4: 'Meer dan 500 stuks',
    city: 'Stad / regio',
    message: 'Opmerkingen (optioneel)',
    messagePlaceholder: 'Huidige kuddestatus, pilotbehoefte of technische vragen...',
    submit: 'Advies- en pilotaanvraag indienen',
    submitting: 'Bezig met verzenden...',
    privacy: 'Uw gegevens zijn vertrouwelijk en worden alleen gebruikt om advies te plannen.',
    successTitle: 'Aanvraag ontvangen',
    successDesc: 'De specialisten van PhageParvar nemen binnenkort contact met u op.',
    error: 'Verzenden mislukt. Probeer opnieuw of neem contact met ons op.',
  },
  footer: {
    aboutText:
      'Een kennisgedreven bedrijf in biotechnologie en nanotechnologie, gericht op diagnostische kits op basis van bacteriofagen.',
    quickLinks: 'Snelle links',
    technology: 'Technologie',
    contactInfo: 'Contact',
    phageWhat: 'Wat is een bacteriofaag?',
    diagnosticKits: 'Diagnostische kits',
    foodSafety: 'Voedselveiligheid',
    animalHealth: 'Diergezondheid',
    address: 'PG98+7G3, Khomeyni Shahr, provincie Isfahan, Iran',
    rights: 'Lyan Nano Zist. Alle rechten voorbehouden.',
    madeWith: 'Ontworpen & gebouwd met',
  },
  about: {
    eyebrow: 'Kennisgedreven bedrijf',
    title: 'Over',
    titleHighlight: 'Lyan Nano Zist',
    intro: 'Wij combineren biotechnologie en nanotechnologie om diagnostische oplossingen op basis van bacteriofagen te ontwikkelen voor de voedings- en veehouderijsector.',
    storyEyebrow: 'Ons verhaal',
    storyTitle: 'Van idee tot praktische voedselveiligheidsoplossingen',
    storyP1: 'Lyan Nano Zist is een kennisgedreven biotech-startup gericht op diagnostische kits van de volgende generatie op basis van bacteriofagen voor voedselveiligheid en diergezondheid.',
    storyP2: 'We ontwikkelen faagoplossingen — waaronder PhageParvar voor antibioticavrije mastitisbehandeling — om diergezondheid en melkvveiligheid te verbeteren en antimicrobiële resistentie te verminderen.',
    missionTitle: 'Missie',
    missionText: 'Faagoplossingen bevorderen die diergezondheid en melkvveiligheid verbeteren en antimicrobiële resistentie verminderen.',
    visionTitle: 'Visie',
    visionText: 'De regionale referentie worden voor faagtechnologie in biologische diagnostiek en therapie voor voeding en veehouderij.',
    valuesEyebrow: 'Waarden',
    valuesTitle: 'Waar we voor staan',
    v1Title: 'Wetenschappelijke innovatie',
    v1Desc: 'Voortbouwen op de nieuwste ontwikkelingen in biotech en nanotech.',
    v2Title: 'Precisie & betrouwbaarheid',
    v2Desc: 'Elke kit wordt streng gevalideerd voor betrouwbare resultaten.',
    v3Title: 'Inzet voor gezondheid',
    v3Desc: 'Veiliger voedsel en gezondere veestapels voor de samenleving.',
    v4Title: 'Duurzaamheid',
    v4Desc: 'De natuurlijke kracht van fagen inzetten in plaats van agressieve chemicaliën.',
    ctaTitle: 'Klaar om samen te werken?',
    ctaDesc: 'Neem contact op voor advies of meer informatie over onze producten.',
    ctaBtn: 'Contact',
  },
  products: {
    eyebrow: 'Kernproduct van Lyan Nano Zist',
    title: 'PhageParvar',
    intro: 'Een therapeutische bacteriofaagsuspensie voor gerichte mastitisbehandeling — zonder antibioticum in de melk en zonder wachttijd.',
    stat1: '0 dagen',
    stat1Label: 'Melkwachttijd',
    stat2: '100%',
    stat2Label: 'Pathogeen-specifieke targeting',
    stat3: '+15%',
    stat3Label: 'Behouden verkoopbare melkopbrengst',
    whatTitle: 'Wat is PhageParvar?',
    whatEyebrow: 'Therapeutische suspensie',
    whatP1: 'PhageParvar is een biologische oplossing op basis van specifieke bacteriofagen voor mastitisbehandeling op industriële melkveebedrijven. In tegenstelling tot breedspectrumantibiotica richten fagen zich alleen op ziekteverwekkers en sparen nuttige uierflora.',
    whatP2: 'Het belangrijkste praktische voordeel: nul dagen melkwachttijd — geen melk dumpen tijdens de behandeling; de volledige opbrengst blijft leverbaar aan de fabriek.',
    pilotBtn: 'Boerderijpilot aanvragen',
    feature1: 'Geen antibioticumresiduen in melk',
    feature2: 'Geen antimicrobiële resistentie (AMR)',
    feature3: 'Snelle daling van SCC',
    feature4: 'Behoudt nuttige kwartierflora',
    feature5: 'Gemaakt voor industriële melkveebedrijven',
    compareTitle: 'Snelle vergelijking met antibiotica',
    phageCol: 'PhageParvar',
    antiCol: 'Gangbare antibiotica',
    p1: 'Nul dagen wachttijd',
    p2: 'Pathogeen-specifieke targeting',
    p3: 'Geen AMR',
    p4: 'Snelle SCC-daling',
    a1: '3–7 dagen melk dumpen',
    a2: 'Schaadt nuttige flora',
    a3: 'Creëert resistentie',
    a4: 'Trage, schommelende SCC-daling',
    ctaTitle: 'Klaar voor een pilot op uw bedrijf?',
    ctaDesc: 'Deel uw bedrijfsgegevens zodat het PhageParvar-team een pilot kan plannen.',
    ctaBtn: 'Adviesaanvraag indienen',
  },
  services: {
    eyebrow: 'Gespecialiseerde diensten',
    title: 'Wat wij bieden',
    intro: 'Van diagnostiek tot biologische therapie — faagoplossingen voor voeding en veehouderij.',
    s1Title: 'Advies voor melkveebedrijven',
    s1Desc: 'Kuddebeoordeling, SCC-analyse en PhageParvar-protocollen op maat van uw bedrijf.',
    s2Title: 'Pilot op de boerderij',
    s2Desc: 'Gecontroleerde pilots om effectiviteit en rendement te meten vóór volledige inzet.',
    s3Title: 'Faag-diagnostische kits',
    s3Desc: 'Ontwikkeling en levering van snelle faagkits voor de voedings- en veehouderijsector.',
    s4Title: 'Training & technische support',
    s4Desc: 'Training van het team en doorlopende ondersteuning tijdens behandeling, monitoring en rapportage.',
    howEyebrow: 'Hoe wij werken',
    howTitle: 'Ons samenwerkingsproces',
    step1: 'Aanvraag indienen',
    step1Desc: 'Deel uw bedrijfsgegevens via het adviesformulier.',
    step2: 'Deskundige beoordeling',
    step2Desc: 'Ons vet-tech-team bekijkt de kuddestatus en beschikbare data.',
    step3: 'Veldpilot',
    step3Desc: 'Indien akkoord wordt een PhageParvar-pilot op uw bedrijf uitgevoerd.',
    step4: 'Uitrol & support',
    step4Desc: 'Eindprotocol, teamtraining en continue ondersteuning na uitrol.',
    whyEyebrow: 'Waarom Lyan',
    whyTitle: 'Waarom met ons werken',
    why1: 'Gespecialiseerd biotech- en veterinaire team',
    why2: 'Focus op echte bedrijfsresultaten, niet alleen het lab',
    why3: 'Duidelijk pad van advies naar pilot en volledige inzet',
    ctaTitle: 'Advies nodig?',
    ctaDesc: 'Dien een aanvraag in; specialisten van PhageParvar nemen contact op.',
    ctaBtn: 'Advies aanvragen',
  },
  contact: {
    eyebrow: 'Neem contact op',
    title: 'Contact Lyan Nano Zist',
    intro: 'Stuur ons een bericht; we reageren zo snel mogelijk.',
    name: 'Volledige naam',
    email: 'E-mail',
    subject: 'Onderwerp',
    message: 'Bericht',
    send: 'Bericht verzenden',
    sending: 'Verzenden...',
    success: 'Uw bericht is succesvol verzonden.',
    error: 'Verzenden mislukt. Probeer opnieuw.',
    infoTitle: 'Contactgegevens',
    addressLabel: 'Adres',
    address: 'PG98+7G3, Khomeyni Shahr, provincie Isfahan, Iran',
    phoneLabel: 'Telefoon',
    emailLabel: 'E-mail',
  },
  blog: {
    eyebrow: 'Kennis & nieuws',
    title: 'Blog',
    intro: 'Artikelen en updates over biotechnologie, fagen en diergezondheid.',
    empty: 'Nog geen artikelen gepubliceerd.',
    readMore: 'Lees verder',
  },
};

export const dictionaries: Record<Locale, Dictionary> = { fa, en, nl };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.fa;
}
