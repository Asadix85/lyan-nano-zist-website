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
    address: 'اصفهان، مرکز رشد و فناوری',
    rights: 'شرکت دانش‌بنیان لیان نانو زیست. تمامی حقوق محفوظ است.',
    madeWith: 'طراحی و توسعه با',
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
    address: 'Isfahan, Technology Growth Center',
    rights: 'Lyan Nano Zist. All rights reserved.',
    madeWith: 'Designed & built with',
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
    address: 'Isfahan, Technology Growth Center',
    rights: 'Lyan Nano Zist. Alle rechten voorbehouden.',
    madeWith: 'Ontworpen & gebouwd met',
  },
};

export const dictionaries: Record<Locale, Dictionary> = { fa, en, nl };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.fa;
}
