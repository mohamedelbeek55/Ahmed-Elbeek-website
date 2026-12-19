import type { SiteContent } from "./types";

export const arContent: SiteContent = {
  locale: "ar",
  dir: "rtl",
  meta: {
    title: "أحمد البيك للاستيراد والتصدير | خدمات جمركية وشحن عبر المنافذ المصرية",
    description:
      "شركة أحمد البيك للاستيراد والتصدير: خدمات الاستيراد والتصدير والتخليص الجمركي وتنسيق نقل البضائع عبر منفذ العوجة البري وموانئ الإسكندرية ودمياط والسويس ونويبع.",
  },
  brand: {
    title: "أحمد البيك",
    subtitle: "للاستيراد والتصدير",
    logoAlt: "شعار شركة أحمد البيك للاستيراد والتصدير",
  },
  nav: [
    { id: "hero", label: "الرئيسية", href: "#hero" },
    { id: "about", label: "من نحن", href: "#about" },
    { id: "locations", label: "نطاق عملنا", href: "#locations" },
    { id: "our-work", label: "أعمالنا", href: "#our-work" },
    { id: "services", label: "خدماتنا", href: "#services" },
    { id: "process", label: "كيف نعمل", href: "#process" },
    { id: "why-us", label: "لماذا نحن", href: "#why-us" },
    { id: "contact", label: "تواصل معنا", href: "#contact" },
  ],
  header: {
    whatsappCta: "تواصل عبر واتساب",
    menuOpenLabel: "فتح قائمة التنقل",
    menuCloseLabel: "إغلاق قائمة التنقل",
    switchLabel: "التبديل إلى اللغة الإنجليزية",
    directContactHeading: "التواصل المباشر",
    skipToContent: "تخطي إلى المحتوى الرئيسي",
    themeLightLabel: "الوضع الفاتح",
    themeDarkLabel: "الوضع الداكن",
  },
  hero: {
    ports: ["منفذ العوجة البري", "الإسكندرية", "دمياط", "السويس", "نويبع"],
    headlineLine1: "أحمد البيك",
    headlineLine2: "للاستيراد والتصدير",
    subheadline: "خدمات تجارية.. ومتابعة لكل التفاصيل.",
    description:
      "خدمات الاستيراد والتصدير والتخليص الجمركي وتنسيق نقل البضائع عبر منافذ العوجة والإسكندرية ودمياط والسويس ونويبع، بمتابعة دقيقة لكل شحنة.",
    primaryCta: "تواصل معنا عبر واتساب",
    secondaryCta: "اكتشف خدماتنا",
    yardAlt: "ساحة منفذ العوجة البري وقت الغروب مع اصطفاف الشاحنات والعلم المصري",
  },
  trustStrip: {
    ariaLabel: "ملخص نطاق العمل والخدمات",
    items: [
      {
        id: "ports-covered",
        icon: "ports",
        title: "5 منافذ رئيسية مغطاة",
        subtitle: "العوجة • الإسكندرية • دمياط • السويس • نويبع",
      },
      {
        id: "import-export",
        icon: "trade",
        title: "استيراد وتصدير",
        subtitle: "إدارة وتنفيذ الشحنات",
      },
      {
        id: "customs-clearance",
        icon: "clearance",
        title: "تخليص جمركي منظم",
        subtitle: "إجراءات دقيقة وفق اللوائح",
      },
      {
        id: "field-followup",
        icon: "followup",
        title: "متابعة ميدانية مباشرة",
        subtitle: "من المنفذ حتى التسليم",
      },
    ],
  },
  about: {
    eyebrow: "من نحن",
    heading: "شريك عملي لتنظيم حركة الاستيراد والتصدير والتخليص الجمركي",
    paragraphs: [
      "تعمل شركة أحمد البيك للاستيراد والتصدير في تقديم حلول متكاملة لإدارة وتنسيق الشحنات التجارية عبر المنافذ البرية والبحرية، مع تركيز أساسي على وضوح الإجراءات وتسهيل حركة البضائع.",
      "نحرص في كل عملية على المتابعة المباشرة من مرحلة التنسيق وتجهيز المستندات وحتى إتمام التخليص الجمركي وترتيب النقل، بما يدعم استمرارية أعمال عملائنا دون تعقيد.",
    ],
    pillars: [
      {
        label: "نطاق التشغيل",
        value: "منافذ برية وبحرية رئيسية (العوجة، الإسكندرية، دمياط، السويس، نويبع)",
      },
      {
        label: "مجال العمل",
        value: "الاستيراد والتصدير، التخليص الجمركي، وتنسيق النقل",
      },
      {
        label: "أسلوب المتابعة",
        value: "تواصل مباشر ومتابعة مستمرة لكل مرحلة من مراحل الشحنة",
      },
    ],
  },
  services: {
    eyebrow: "خدماتنا",
    heading: "حلول متكاملة لأعمالك التجارية",
    items: [
      {
        id: "import-export",
        icon: "package",
        title: "الاستيراد والتصدير",
        description: "إدارة وتنفيذ عمليات الاستيراد والتصدير لمختلف البضائع وفق المتطلبات التجارية المعتمدة.",
      },
      {
        id: "customs-clearance",
        icon: "file",
        title: "التخليص الجمركي",
        description: "إنهاء الإجراءات والمستندات الجمركية بدقة وتنظيم بما يتوافق مع اللوائح المعمول بها.",
      },
      {
        id: "freight-coordination",
        icon: "truck",
        title: "النقل وتنسيق الشحنات",
        description: "تنظيم حركة الشاحنات وتنسيق نقل الشحنات من وإلى المنافذ البرية والبحرية بسلاسة.",
      },
      {
        id: "operations-followup",
        icon: "layers",
        title: "متابعة وتنسيق العمليات",
        description: "متابعة ميدانية لمراحل العمل وتنسيق كافة الإجراءات المطلوبة بين الأطراف المعنية.",
      },
    ],
  },
  process: {
    eyebrow: "كيف نعمل",
    heading: "خطوات واضحة من الطلب حتى التسليم",
    description: "نعمل وفق تسلسل منظم يضمن وضوح الإجراءات وسرعة التنسيق في كل شحنة.",
    steps: [
      {
        number: "01",
        title: "الطلب والاستشارة الأولية",
        description: "مراجعة تفاصيل الشحنة ونوع البضاعة والمنفذ المستهدف وتحديد مسار التنفيذ المناسب.",
      },
      {
        number: "02",
        title: "تجهيز ومراجعة المستندات",
        description: "تدقيق الفواتير والبوليصة وكافة الأوراق الجمركية المطلوبة قبل بدء الإجراءات.",
      },
      {
        number: "03",
        title: "التخليص الجمركي والتنسيق بالميناء",
        description: "متابعة الفحص والموافقات وإنهاء الإجراءات الجمركية مباشرة داخل المنفذ البري أو البحري.",
      },
      {
        number: "04",
        title: "متابعة النقل والتسليم",
        description: "تنظيم خروج الشاحنات أو الحاويات ومتابعة التحرك حتى وصول الشحنة للوجهة المحددة.",
      },
    ],
  },
  locations: {
    eyebrow: "نطاق عملنا",
    heading: "تواجد فعلي في أهم المنافذ",
    description:
      "تنفذ الشركة عملياتها عبر شبكة من المنافذ البرية والبحرية المحورية في مصر، مع حضور وتنسيق ميداني في منفذ العوجة البري وموانئ الإسكندرية ودمياط والسويس ونويبع.",
    items: [
      {
        id: "al-awja",
        name: "منفذ العوجة البري",
        typeBadge: "منفذ بري",
        role: "تنسيق حركة الشاحنات البرية، إجراءات العبور، والمتابعة الميدانية المباشرة للبضائع.",
        imageSrc: "/images/al-awja-gate.jpg",
        imageAlt: "البوابة الرئيسية لميناء العوجة البري",
        objectPosition: "50% 8%",
        featured: true,
      },
      {
        id: "alexandria",
        name: "ميناء الإسكندرية",
        typeBadge: "ميناء بحري",
        role: "متابعة شحنات الحاويات والبضائع العامة وتنسيق التخليص الجمركي والنقل البحري والبري.",
        imageSrc: "/images/alexandria-port.webp",
        imageAlt: "سفينة حاويات ورافعات مناولة في ميناء الإسكندرية",
        objectPosition: "55% 45%",
      },
      {
        id: "damietta",
        name: "ميناء دمياط",
        typeBadge: "ميناء بحري",
        role: "تنسيق عمليات التصدير والاستيراد والتخليص الجمركي وربط الشحنات بمسارات النقل الداخلي.",
        imageSrc: "/images/damietta-port.jpg",
        imageAlt: "برج المراقبة البحرية والوحدات الملاحية في ميناء دمياط",
        objectPosition: "50% 48%",
      },
    ],
    secondaryPorts: [
      {
        id: "suez",
        name: "ميناء السويس",
        typeBadge: "ميناء بحري",
        role: "تنسيق إجراءات التخليص الجمركي وحركة الشحنات والحاويات الواردة والصادرة عبر ميناء السويس.",
      },
      {
        id: "nuweiba",
        name: "ميناء نويبع",
        typeBadge: "ميناء بحري",
        role: "متابعة حركة الشاحنات والبضائع وتنسيق الإجراءات الجمركية للعبور عبر ميناء نويبع.",
      },
    ],
    flexibilityNote:
      "لا تقتصر عملياتنا على منفذ واحد؛ يمكننا تنسيق وإدارة الشحنات عبر منافذ مصرية إضافية حسب طبيعة كل عملية ومسارها.",
  },
  ourWork: {
    eyebrow: "أعمالنا",
    heading: "من أرض الواقع.. شحناتنا وأعمالنا",
    description:
      "نماذج حية من تجهيز الشاحنات وتحميل مختلف أنواع البضائع واستعدادها للتحرك عبر المنافذ.",
    photos: [
      {
        id: "work-trucks-lineup",
        src: "/images/site/trucks-lineup.jpg",
        alt: "شاحنات محملة بالبضائع مصطفة في ساحة المنفذ استعداداً للعبور",
        objectPosition: "50% 50%",
      },
      {
        id: "work-pallets-sunflower-oil",
        src: "/images/site/pallets-sunflower-oil.jpg",
        alt: "طبليات زيت عباد الشمس مغلفة ومحملة على شاحنة",
        objectPosition: "50% 55%",
      },
      {
        id: "work-reefer-green-tractor",
        src: "/images/site/reefer-green-tractor.jpg",
        alt: "رأس جرار مع مقطورة مبردة في ساحة الانتظار",
        objectPosition: "40% 60%",
      },
      {
        id: "work-sacks-load",
        src: "/images/site/sacks-load.jpg",
        alt: "شاحنة محملة بأجولة مربوطة بإحكام داخل المنفذ",
        objectPosition: "50% 55%",
      },
      {
        id: "work-yard-loaded-trucks",
        src: "/images/site/yard-loaded-trucks.jpg",
        alt: "صف من الشاحنات المحملة بالبضائع المغلفة في ساحة الشحن",
        objectPosition: "50% 65%",
      },
      {
        id: "work-convoy-desert-road",
        src: "/images/site/convoy-desert-road.jpg",
        alt: "قافلة شاحنات على الطريق المؤدي إلى منفذ العوجة",
        objectPosition: "60% 70%",
      },
      {
        id: "work-reefer-open-cargo",
        src: "/images/site/reefer-open-cargo.jpg",
        alt: "مقطورة مبردة مفتوحة ومحملة بالكراتين أثناء الفحص",
        objectPosition: "50% 50%",
      },
      {
        id: "work-red-truck-loaded",
        src: "/images/site/red-truck-loaded.jpg",
        alt: "شاحنة محملة بالكامل تتحرك داخل ساحة المنفذ",
        objectPosition: "50% 45%",
      },
      {
        id: "work-three-trucks",
        src: "/images/site/three-trucks.jpg",
        alt: "ثلاث شاحنات نقل ثقيل جاهزة للتحميل",
        objectPosition: "50% 50%",
      },
      {
        id: "work-reefer-white-convoy",
        src: "/images/site/reefer-white-convoy.jpg",
        alt: "قافلة شاحنات مبردة في منطقة الانتظار",
        objectPosition: "50% 60%",
      },
      {
        id: "work-reefer-inside-pallets",
        src: "/images/site/reefer-inside-pallets.jpg",
        alt: "طبليات كراتين مرصوصة داخل مقطورة مبردة",
        objectPosition: "50% 50%",
      },
      {
        id: "work-yard-golden-hour",
        src: "/images/site/yard-golden-hour.jpg",
        alt: "ساحة الشحن وقت الغروب مع شاحنات محملة",
        objectPosition: "50% 60%",
      },
      {
        id: "work-loading-flatbed",
        src: "/images/operations/٨-600x600.webp",
        alt: "شاحنة نقل ثقيل أثناء تحميل طرود البضائع باستخدام الرافعة الشوكية",
        objectPosition: "50% 50%",
      },
      {
        id: "work-industrial-rolls",
        src: "/images/operations/١١-600x600.webp",
        alt: "شاحنات محملة بلفائف وبضائع صناعية مغلفة جاهزة للنقل",
        objectPosition: "50% 50%",
      },
      {
        id: "work-palletized-cargo",
        src: "/images/operations/١٣-600x600.webp",
        alt: "شاحنة محملة بالكامل بالبضائع المعبأة على طبليات في ساحة الشحن",
        objectPosition: "50% 50%",
      },
    ],
    carouselDotsLabel: "التنقل بين صور الأعمال",
    slideLabelPrefix: "عرض الصورة",
    lightbox: {
      openLabel: "عرض الصورة بالحجم الكامل",
      closeLabel: "إغلاق عرض الصورة",
      prevLabel: "الصورة السابقة",
      nextLabel: "الصورة التالية",
    },
  },
  whyUs: {
    eyebrow: "لماذا نحن",
    heading: "لماذا تتعامل معنا؟",
    items: [
      {
        id: "detail-followup",
        icon: "target",
        title: "متابعة واهتمام بالتفاصيل",
        description: "مراجعة دقيقة للمستندات وخطوات الشحن لتفادي أي تأخير غير مبرر.",
      },
      {
        id: "clear-communication",
        icon: "message",
        title: "وضوح في التواصل",
        description: "تحديثات مباشرة ومستمرة مع العميل عبر قنوات تواصل سريعة وواضحة.",
      },
      {
        id: "tailored-coordination",
        icon: "workflow",
        title: "تنسيق العمليات حسب متطلبات العمل",
        description: "مرونة في تنظيم جدول الشحن والتخليص بما يتناسب مع طبيعة كل شحنة.",
      },
      {
        id: "port-flexibility",
        icon: "shield",
        title: "مرونة في التعامل مع المنافذ",
        description: "القدرة على التنسيق بين المنفذ البري والموانئ البحرية وفق مسار البضاعة.",
      },
    ],
  },
  contact: {
    heading: "تواصل معنا",
    description: "نحن جاهزون للرد على استفساراتكم وتنسيق أعمالكم التجارية عبر الهاتف أو البريد الإلكتروني أو واتساب.",
    whatsappCta: "تواصل عبر واتساب",
    phoneLabel: "اتصال هاتفي",
    emailLabel: "البريد الإلكتروني",
    saveContact: "حفظ جهة الاتصال",
    share: "مشاركة البطاقة",
    shareCopied: "تم نسخ رابط الموقع",
    shareText: "أحمد البيك للاستيراد والتصدير — خدمات التخليص الجمركي والشحن عبر المنافذ المصرية",
    companyDetailsHeading: "بيانات الشركة الرسمية",
    detailsLabels: {
      commercialRegister: "السجل التجاري",
      taxCard: "البطاقة الضريبية",
      importersRegister: "سجل المستوردين",
      address: "العنوان",
      workingHours: "ساعات العمل",
    },
  },
  footer: {
    summary:
      "خدمات الاستيراد والتصدير والتخليص الجمركي وتنسيق نقل البضائع عبر منفذ العوجة البري وموانئ الإسكندرية ودمياط والسويس ونويبع.",
    navigationTitle: "روابط سريعة",
    contactTitle: "بيانات التواصل",
    copyright: "© 2026 أحمد البيك للاستيراد والتصدير. جميع الحقوق محفوظة.",
  },
  floatingWhatsapp: {
    label: "واتساب",
    ariaLabel: "تواصل مع أحمد البيك عبر واتساب على الرقم 01093313193",
  },
};
