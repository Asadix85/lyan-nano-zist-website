const fa = {
    nav: { skip: 'پرش به محتوا', menu: 'باز کردن منو', consult: 'درخواست مشاوره' },
    footer: { map: 'مشاهده روی نقشه', inIran: 'در ایران' },
    home: {
        badge: 'دانش‌بنیان · زیست‌فناوری فاژی',
        heroTitle1: 'تشخیص هوشمندِ آلودگی', heroTitle2: 'برای صنایع غذایی و دامی',
        heroTitle3Before: 'با قدرتِ', heroTitle3Highlight: 'باکتریوفاژ', heroTitle3After: '',
        heroDesc: 'لیان نانو زیست با بانک اختصاصی سویه‌های باکتریوفاژ، کیت‌های تشخیص سریع و راهکارهای زیست‌کنترل را برای صنایع غذایی، دام و طیور و دارویی طراحی می‌کند؛ دقیق، اختصاصی و سازگار با میکروبیوم.',
        stat1Value: '+۱۲۰', stat1Label: 'سویه فاژ اختصاصی', stat2Value: '۹۸٪', stat2Label: 'اختصاصیت تشخیص', stat3Value: '۶ ساعت', stat3Label: 'تا اعلام نتیجه',
        ctaPrimary: 'مشاوره رایگان بگیرید', ctaSecondary: 'کاوش محصولات', phageName: 'فاژ T4',
        heroChip1: 'اختصاصیِ سویهٔ هدف', heroChip2: 'بدون آسیب به میکروبیوم', heroModelNote: 'نمای شماتیک فاژ دُم‌دار', heroScroll: 'اسکرول کنید',
        marquee: ['صنایع لبنی', 'دام و طیور', 'آبزیان', 'صنایع دارویی', 'کنترل کیفیت غذا', 'پایش محیطی', 'پروتئین صادراتی', 'کشاورزی دقیق'],
        benefitsEyebrow: 'چرا لیان؟', benefitsTitle: 'دقتِ شکارچی، در مقیاس صنعت', benefitsSubtitle: 'سه مزیت کلیدی که فاژ را از هر ابزار متعارفی متمایز می‌کند.',
        benefit1Title: 'ایمنی غذایی بدون آنتی‌بیوتیک', benefit1Desc: 'تشخیص و کنترل اختصاصی آلودگی در خطوط لبنی و غذایی، بدون باقی‌ماندهٔ شیمیایی و بدون آسیب به میکروبیوم.',
        benefit2Title: 'پاسخ در یک شیفت کاری', benefit2Desc: 'از دریافت نمونه تا اعلام نتیجه در کمتر از ۶ ساعت؛ تصمیم‌گیری سریع برای ترخیص محصول.',
        benefit3Title: 'اختصاصیِ سویهٔ هدف', benefit3Desc: 'کوکتل‌های طراحی‌شده بر اساس جدایهٔ واقعی شما؛ فقط پاتوژن هدف حذف می‌شود.',
        techEyebrow: 'فناوری اختصاصی', techTitle: 'چرخهٔ لیتیک، زنده و تعاملی',
        techLead: 'پنج مرحله‌ای که یک فاژ را به شکارچیِ کامل تبدیل می‌کند. پخش کنید، مرحله‌به‌مرحله جلو بروید و ببینید دقتِ طبیعی چگونه کار می‌کند.',
        simNote: 'شبیه‌سازی شماتیک است؛ مقیاس و زمان واقعی نیست.',
        simStages: [
            { t: 'اتصال', en: 'ADSORPTION', d: 'فاژ با گیرنده‌های سطحِ باکتریِ هدف پیوند اختصاصی برقرار می‌کند؛ فقط سویهٔ درست شناسایی می‌شود.' },
            { t: 'تزریق', en: 'INJECTION', d: 'ژنوم فاژ از کانالِ دُم به درون سلول میزبان تزریق می‌شود؛ ماشینری سلول از آنِ فاژ است.' },
            { t: 'تکثیر', en: 'REPLICATION', d: 'سلول به کارخانهٔ فاژسازی تبدیل می‌شود؛ ده‌ها نسخهٔ جدید در کمتر از یک ساعت اسمبل می‌شود.' },
            { t: 'لیز', en: 'LYSIS', d: 'آنزیم‌های فاژ دیوارهٔ باکتری را می‌شکنند؛ سلول متلاشی و بار باکتریایی سقوط می‌کند.' },
            { t: 'رهاسازی', en: 'RELEASE', d: 'فاژهای تازه‌نفس آزاد می‌شوند تا شکار بعدی را آغاز کنند؛ چرخهٔ خودتکثیر ادامه دارد.' },
        ],
        simPhage: 'فاژهای فعال', simLoad: 'بار باکتریایی', simCycle: 'چرخهٔ کامل', simStageWord: 'مرحله',
        simPlay: 'پخش', simPause: 'توقف', simNext: 'مرحلهٔ بعد', simPrev: 'مرحلهٔ قبل', simReplay: 'شروع دوباره', simSpeed: 'سرعت پخش',
        compareEyebrow: 'مقایسهٔ علمی', compareTitle: 'باکتریوفاژ', compareVs: 'در برابر',
        colMetric: 'معیار', colPhage: 'باکتریوفاژ', colAntibiotic: 'آنتی‌بیوتیک',
        row1Metric: 'اختصاصیت', row1Phage: 'فقط سویهٔ هدف', row1Anti: 'طیف وسیع و غیرانتخابی',
        row2Metric: 'میکروبیوم مفید', row2Phage: 'دست‌نخورده', row2Anti: 'آسیب گسترده',
        row3Metric: 'مقاومت باکتریایی', row3Phage: 'به‌روزرسانی سریع کوکتل', row3Anti: 'تشدید مقاومت (AMR)',
        row4Metric: 'باقی‌مانده در محصول', row4Phage: 'بدون باقی‌ماندهٔ شیمیایی', row4Anti: 'باقی‌ماندهٔ دارویی',
        cmpModePhage: 'رویکرد فاژی', cmpModeAnti: 'رویکرد آنتی‌بیوتیکی', cmpVizTitle: 'اثر بر ۱۲ گونهٔ میکروبیوم نمونه',
        cmpCapPhage: 'تنها ۱ گونهٔ هدف حذف می‌شود؛ ۱۱ گونهٔ مفید دست‌نخورده می‌مانند.',
        cmpCapAnti: '۹ گونه از ۱۲ گونه آسیب می‌بینند؛ زمینهٔ مقاومت و دیس‌بیوز فراهم می‌شود.',
        cmpTarget: 'هدف', cmpHealthy: 'گونهٔ سالم',
        step1Title: 'ثبت درخواست', step1Desc: 'فرم مشاوره را پر کنید؛ کارشناس ما تماس می‌گیرد.',
        step2Title: 'ارزیابی نمونه', step2Desc: 'نمونهٔ شما دریافت و جدایه‌های هدف شناسایی می‌شوند.',
        step3Title: 'طراحی و اعتبارسنجی', step3Desc: 'کوکتل یا کیت اختصاصی طراحی و در شرایط واقعی تست می‌شود.',
        step4Title: 'تحویل و پایش', step4Desc: 'محصول تحویل و نتایج به‌صورت دوره‌ای پایش می‌شود.',
        consultTitle1: 'بیایید از نمونهٔ شما', consultTitle2: 'شروع کنیم',
        consultDesc: 'فرم را پر کنید تا در کمتر از یک روز کاری، کارشناس فنی برای ارزیابی اولیهٔ رایگان با شما تماس بگیرد.',
        consultItem1: 'پاسخ در کمتر از ۲۴ ساعت کاری', consultItem2: 'ارزیابیٔ اولیهٔ رایگان', consultItem3: 'محرمانگی کامل اطلاعات', consultItem4: 'امکان بازدید از خط تولید',
        formTitle: 'فرم درخواست مشاوره', formHint: 'فیلدهای ستاره‌دار الزامی‌اند؛ ایمیل یا تلفن کافی است.',
        formName: 'نام و نام خانوادگی', formOrg: 'سازمان / شرکت', formEmail: 'ایمیل', formPhone: 'تلفن تماس', formField: 'حوزهٔ فعالیت', formProduct: 'موضوع درخواست', formMessage: 'توضیح درخواست',
        formNamePh: 'مثلاً سارا محمدی', formOrgPh: 'لبنیات نمونه', formMsgPh: 'نمونه، چالش آلودگی و هدف خود را کوتاه بنویسید…',
        formFields: ['صنایع لبنی', 'دام و طیور', 'آبزیان', 'صنایع دارویی', 'سایر'],
        formProducts: ['مشاورهٔ عمومی', 'PhageParvar — کیت لبنی', 'PhageTrack — پایش محیطی', 'PhageGuard — دام و طیور', 'سایر'],
        formSubmit: 'ارسال درخواست', formSending: 'در حال ارسال…',
        formErrRequired: 'این فیلد الزامی است', formErrEmail: 'ایمیل معتبر وارد کنید', formErrContact: 'ایمیل یا تلفن را وارد کنید', formErrPhone: 'شمارهٔ تماس معتبر نیست',
        formErrRate: 'لطفاً چند لحظه صبر کنید و دوباره تلاش کنید.', formErrServer: 'ارسال ناموفق بود؛ دوباره تلاش کنید.',
        formOkTitle: 'درخواست شما ثبت شد', formOkDesc: 'کارشناسان ما در نخستین فرصت کاری با شما تماس می‌گیرند.', formOkCode: 'کد پیگیری', formOkNew: 'ثبت درخواست جدید',
        formCall: 'تماس مستقیم', formMail: 'ایمیل',
        faqEyebrow: 'پرسش‌های پرتکرار', faqTitle: 'پیش از همکاری، خوب است بدانید',
        faqItems: [
            { q: 'آیا باکتریوفاژ برای انسان و دام بی‌خطر است؟', a: 'بله. فاژها ویروس‌های اختصاصیِ باکتری‌اند و به سلول‌های انسانی، دامی و گیاهی حمله نمی‌کنند. سابقهٔ استفادهٔ ایمن آن‌ها در فاژتراپی و ایمنی غذایی به بیش از یک قرن می‌رسد.' },
            { q: 'طراحی کوکتل اختصاصی چقدر زمان می‌برد؟', a: 'بسته به نوع جدایه و ماتریس نمونه، معمولاً ۲ تا ۶ هفته از دریافت نمونه تا تحویل کوکتلِ اعتبارسنجی‌شده زمان لازم است.' },
            { q: 'کیت‌ها به زنجیرهٔ سرد نیاز دارند؟', a: 'بله؛ نگهداری در ۲–۸°C توصیه می‌شود. پایداری تیترِ هر محصول طبق برگهٔ فنی تضمین و در بازه‌های زمانی مشخص پایش می‌شود.' },
            { q: 'امکان همکاری پژوهشی وجود دارد؟', a: 'بله. با دانشگاه‌ها و مراکز تحقیق‌وتوسعه در قالب پروژهٔ مشترک، پایان‌نامه و اعتبارسنجی میدانی همکاری می‌کنیم؛ از بخش تماس پیام بگذارید.' },
        ],
        stripName: 'لیان نانو زیست', stripMeta: 'دانش‌بنیان · اصفهان · زیست‌فناوری فاژی', stripProducts: 'محصولات', stripContact: 'تماس با ما',
    },
};

export type Extras = typeof fa;

const en: Extras = {
    nav: { skip: 'Skip to content', menu: 'Open menu', consult: 'Request Consultation' },
    footer: { map: 'View on map', inIran: 'in Iran' },
    home: {
        badge: 'Knowledge-based · Phage Biotechnology',
        heroTitle1: 'Precision contamination detection', heroTitle2: 'for food & livestock industries',
        heroTitle3Before: 'powered by', heroTitle3Highlight: 'bacteriophages', heroTitle3After: '',
        heroDesc: 'Lyan Nano Zist engineers rapid diagnostic kits and biocontrol solutions from a proprietary phage strain bank — for food, livestock and pharma. Targeted, precise, microbiome-friendly.',
        stat1Value: '+120', stat1Label: 'Proprietary phage strains', stat2Value: '98%', stat2Label: 'Detection specificity', stat3Value: '6 hrs', stat3Label: 'To first result',
        ctaPrimary: 'Get a Free Consultation', ctaSecondary: 'Explore Products', phageName: 'Phage T4',
        heroChip1: 'Strain-specific targeting', heroChip2: 'Microbiome-safe', heroModelNote: 'Schematic tailed-phage model', heroScroll: 'Scroll to explore',
        marquee: ['Dairy Industry', 'Livestock & Poultry', 'Aquaculture', 'Pharma', 'Food QC', 'Environmental Monitoring', 'Export Protein', 'Precision Agriculture'],
        benefitsEyebrow: 'Why Lyan?', benefitsTitle: "A hunter's precision, at industrial scale", benefitsSubtitle: 'Three key advantages that set phages apart from any conventional tool.',
        benefit1Title: 'Antibiotic-free food safety', benefit1Desc: 'Specific detection and control of contamination in dairy and food lines — no chemical residues, no harm to the microbiome.',
        benefit2Title: 'Answers within one shift', benefit2Desc: 'Sample to result in under 6 hours; fast decisions for product release.',
        benefit3Title: 'Target-strain specific', benefit3Desc: 'Cocktails designed around your real isolate; only the target pathogen is removed.',
        techEyebrow: 'Proprietary technology', techTitle: 'The lytic cycle, live & interactive',
        techLead: 'Five steps that make a phage a perfect hunter. Play it, step through it, and watch natural precision at work.',
        simNote: 'Schematic simulation — not to scale or real time.',
        simStages: [
            { t: 'Adsorption', en: 'ADSORPTION', d: 'The phage binds specifically to receptors on the target bacterium — only the right strain is recognized.' },
            { t: 'Injection', en: 'INJECTION', d: 'The phage genome is injected through the tail channel into the host cell; the cell machinery now belongs to the phage.' },
            { t: 'Replication', en: 'REPLICATION', d: 'The cell becomes a phage factory; dozens of new particles assemble in under an hour.' },
            { t: 'Lysis', en: 'LYSIS', d: 'Phage enzymes break the bacterial wall; the cell bursts and the bacterial load collapses.' },
            { t: 'Release', en: 'RELEASE', d: 'Fresh phages are released to begin the next hunt; the self-amplifying cycle continues.' },
        ],
        simPhage: 'Active phages', simLoad: 'Bacterial load', simCycle: 'Full cycles', simStageWord: 'Stage',
        simPlay: 'Play', simPause: 'Pause', simNext: 'Next stage', simPrev: 'Previous stage', simReplay: 'Replay', simSpeed: 'Playback speed',
        compareEyebrow: 'Scientific comparison', compareTitle: 'Bacteriophage', compareVs: 'vs.',
        colMetric: 'Criterion', colPhage: 'Bacteriophage', colAntibiotic: 'Antibiotic',
        row1Metric: 'Specificity', row1Phage: 'Target strain only', row1Anti: 'Broad, non-selective spectrum',
        row2Metric: 'Beneficial microbiome', row2Phage: 'Untouched', row2Anti: 'Widespread damage',
        row3Metric: 'Bacterial resistance', row3Phage: 'Rapid cocktail updates', row3Anti: 'Escalating resistance (AMR)',
        row4Metric: 'Product residues', row4Phage: 'No chemical residues', row4Anti: 'Drug residues',
        cmpModePhage: 'Phage approach', cmpModeAnti: 'Antibiotic approach', cmpVizTitle: 'Effect on 12 sample microbiome species',
        cmpCapPhage: 'Only 1 target species is removed; 11 beneficial species remain untouched.',
        cmpCapAnti: '9 of 12 species are damaged — setting the stage for resistance and dysbiosis.',
        cmpTarget: 'Target', cmpHealthy: 'species intact',
        step1Title: 'Submit request', step1Desc: 'Fill the consultation form; our specialist calls you.',
        step2Title: 'Sample assessment', step2Desc: 'Your sample is received and target isolates identified.',
        step3Title: 'Design & validation', step3Desc: 'A custom cocktail or kit is designed and tested in real conditions.',
        step4Title: 'Delivery & monitoring', step4Desc: 'Product delivered; results monitored periodically.',
        consultTitle1: "Let's start with", consultTitle2: 'your sample',
        consultDesc: 'Fill the form and a technical specialist will contact you within one business day for a free initial assessment.',
        consultItem1: 'Reply within 24 business hours', consultItem2: 'Free initial assessment', consultItem3: 'Full data confidentiality', consultItem4: 'Production-line visits available',
        formTitle: 'Consultation request form', formHint: 'Starred fields are required; email or phone is enough.',
        formName: 'Full name', formOrg: 'Organization / company', formEmail: 'Email', formPhone: 'Phone', formField: 'Industry', formProduct: 'Request subject', formMessage: 'Details',
        formNamePh: 'e.g. Sara Mohammadi', formOrgPh: 'Sample Dairy Co.', formMsgPh: 'Briefly describe your sample, contamination challenge and goal…',
        formFields: ['Dairy industry', 'Livestock & poultry', 'Aquaculture', 'Pharma', 'Other'],
        formProducts: ['General consultation', 'PhageParvar — dairy kit', 'PhageTrack — monitoring', 'PhageGuard — livestock', 'Other'],
        formSubmit: 'Send request', formSending: 'Sending…',
        formErrRequired: 'This field is required', formErrEmail: 'Enter a valid email', formErrContact: 'Enter an email or phone', formErrPhone: 'Invalid phone number',
        formErrRate: 'Please wait a moment and try again.', formErrServer: 'Submission failed; please try again.',
        formOkTitle: 'Request registered', formOkDesc: 'Our specialists will contact you at the first business opportunity.', formOkCode: 'Tracking code', formOkNew: 'Submit a new request',
        formCall: 'Direct call', formMail: 'Email',
        faqEyebrow: 'FAQ', faqTitle: 'Good to know before we work together',
        faqItems: [
            { q: 'Are bacteriophages safe for humans and livestock?', a: 'Yes. Phages are bacteria-specific viruses and do not attack human, animal or plant cells. Their safe use in phage therapy and food safety spans more than a century.' },
            { q: 'How long does a custom cocktail take?', a: 'Depending on the isolate and sample matrix, typically 2–6 weeks from sample receipt to a validated cocktail.' },
            { q: 'Do the kits need a cold chain?', a: 'Yes; storage at 2–8°C is recommended. Titer stability is guaranteed per each product datasheet and monitored at defined intervals.' },
            { q: 'Is research collaboration possible?', a: 'Yes — we collaborate with universities and R&D centers on joint projects, theses and field validation. Reach us via the contact section.' },
        ],
        stripName: 'Lyan Nano Zist', stripMeta: 'Knowledge-based · Isfahan · Phage biotechnology', stripProducts: 'Products', stripContact: 'Contact us',
    },
};

export const defaults = { fa, en };

function isObj(v: unknown): v is Record<string, unknown> {
    return typeof v === 'object' && v !== null && !Array.isArray(v);
}

/** ادغام عمیق: مقادیر دیکشنری موجودِ پروژه اولویت دارند؛ کلیدهای جاافتاده از پیش‌فرض پر می‌شوند. */
export function deepMerge(base: unknown, override: unknown): unknown {
    if (override === undefined || override === null) return base;
    if (isObj(base) && isObj(override)) {
        const out: Record<string, unknown> = { ...base };
        for (const k of Object.keys(override)) out[k] = deepMerge(base[k], override[k]);
        return out;
    }
    return override;
}