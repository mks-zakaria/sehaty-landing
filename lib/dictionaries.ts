import type { Locale } from './i18n';

/**
 * Landing-site copy in French, Arabic (MSA) and Moroccan Darija. The dynamic
 * doctor data (name, specialties, bio) comes from the API unchanged — only the
 * surrounding chrome is translated here.
 */
export interface Dictionary {
  nav: { features: string; howItWorks: string; openApp: string; home: string };
  hero: {
    badge: string;
    titleLead: string;
    titleHighlight: string;
    subtitle: string;
    ctaBook: string;
    ctaHow: string;
    trustVerified: string;
    trust247: string;
    trustEverywhere: string;
  };
  features: {
    heading: string;
    subheading: string;
    items: { title: string; body: string }[];
  };
  steps: {
    heading: string;
    subheading: string;
    items: { title: string; body: string }[];
  };
  closing: { heading: string; subtitle: string; cta: string };
  footer: { copyright: string; legalNav: string };
  legalLinks: {
    terms: string;
    privacy: string;
    reviewPolicy: string;
    rightOfReply: string;
  };
  blog: {
    /** "Questions santé" — the index heading and the nav label. */
    heading: string;
    subtitle: string;
    readMore: string;
    empty: string;
    /** "Validé par" — introduces the doctors who put their name to the article. */
    validatedBy: string;
    writtenBy: string;
    author: string;
    validated: string;
    rectified: string;
    enriched: string;
    sources: string;
    /** The line that stops a reader treating an article as a consultation. */
    disclaimer: string;
    backToBlog: string;
    seeProfile: string;
    /** Sidebar widget titles and the "read next" block. */
    languageWidget: string;
    /** Says the chips filter the articles, not the interface. */
    languageHint: string;
    recent: string;
    /** Heading over the related-articles block at the foot of an article. */
    related: string;
    /** Label on the link to the same article in another language. */
    alsoIn: string;
    /** "Toutes les langues" — the unfiltered chip on the index. */
    allLanguages: string;
    /** Sidebar block addressed to the doctor reading their own article. */
    forDoctors: string;
    forDoctorsBody: string;
    forDoctorsCta: string;
    /** Dateline on an article, e.g. "Publié le 1 août 2026". */
    publishedOn: string;
    /** "Cet article vous a-t-il aidé ?" and the tally under it. */
    voteQuestion: string;
    voteYes: string;
    voteNo: string;
    voteThanks: string;
    /**
     * Template, not a function: this crosses into a client component, and React
     * cannot serialize a function across that boundary. `{helpful}` and
     * `{total}` are substituted there.
     */
    /**
     * Template, not a function: this crosses into a client component and React
     * cannot serialize a function across that boundary. `{helpful}` and
     * `{total}` are substituted there.
     *
     * Phrased with no counted noun on purpose — "1 lecteurs" needs plural
     * agreement a template cannot do, and Arabic has more plural forms than
     * French does.
     */
    voteTally: string;
    voteFailed: string;
  };
  doctor: {
    officialPage: string;
    fee: string;
    languages: string;
    book: string;
    presentation: string;
    location: string;
    viewOnMap: string;
    approximateLocation: string;
    sharePage: string;
    qrHint: string;
    qrAlt: string;
    poweredBy: string;
    verified: string;
    reviews: (n: number) => string;
    notFound: string;
    call: string;
    whatsapp: string;
    directions: string;
    hours: string;
    openNow: string;
    closedNow: string;
    closedDay: string;
    insurance: string;
    tiersPayant: string;
    unclaimed: string;
    isThisYou: string;
    claimIt: string;
    requestRemoval: string;
    whyPublished: string;
    bookingUnavailable: string;
    callInstead: string;
    equipment: string;
    faq: string;
  };
  city: {
    /** "Médecins à Casablanca" */
    doctorsIn: (city: string) => string;
    /** "Dentistes à Casablanca" */
    specialtyIn: (specialty: string, city: string) => string;
    browseSpecialties: string;
    browseDistricts: string;
    doctorCount: (n: number) => string;
    noDoctors: string;
    seeProfile: string;
    allSpecialties: string;
    backToCity: (city: string) => string;
    notFound: string;
  };
  legal: {
    backHome: string;
    lastUpdatedLabel: string;
    draftTitle: string;
    draftBody: string;
    contactQuestion: string;
  };
  switcher: { label: string };
}

const fr: Dictionary = {
  nav: {
    features: 'Fonctionnalités',
    howItWorks: 'Comment ça marche',
    openApp: 'Ouvrir l’app',
    home: 'Accueil',
  },
  hero: {
    badge: 'Votre santé, simplement',
    titleLead: 'Trouvez et réservez',
    titleHighlight: 'votre médecin',
    subtitle:
      'Recherchez un médecin de confiance près de chez vous, consultez ses disponibilités et réservez votre rendez-vous en ligne en quelques secondes.',
    ctaBook: 'Prendre rendez-vous',
    ctaHow: 'Comment ça marche',
    trustVerified: 'Médecins vérifiés',
    trust247: 'Réservation 24h/24',
    trustEverywhere: 'Partout au Maroc',
  },
  features: {
    heading: 'Tout pour prendre soin de vous',
    subheading:
      'De la recherche du bon spécialiste jusqu’au rappel de votre rendez-vous, Snaptle s’occupe de tout.',
    items: [
      {
        title: 'Trouvez le bon médecin',
        body: 'Recherchez par spécialité et par ville, avec les avis de vrais patients pour choisir en confiance.',
      },
      {
        title: 'Au plus près de chez vous',
        body: 'Localisez les médecins autour de vous sur la carte et rejoignez le cabinet en un clic.',
      },
      {
        title: 'Réservez en ligne',
        body: 'Choisissez un créneau qui vous convient, sans appel téléphonique ni file d’attente.',
      },
      {
        title: 'Soyez rappelé',
        body: 'Recevez des rappels automatiques pour ne jamais manquer un rendez-vous.',
      },
    ],
  },
  steps: {
    heading: 'Comment ça marche',
    subheading: 'Trois étapes suffisent pour obtenir votre rendez-vous.',
    items: [
      { title: 'Cherchez', body: 'Indiquez une spécialité ou un nom de médecin, et votre ville.' },
      { title: 'Choisissez', body: 'Comparez les profils, les avis et les disponibilités en temps réel.' },
      { title: 'Réservez', body: 'Confirmez votre créneau en quelques secondes — c’est tout.' },
    ],
  },
  closing: {
    heading: 'Prêt à prendre rendez-vous ?',
    subtitle: 'Rejoignez les patients qui réservent leurs consultations en ligne avec Snaptle.',
    cta: 'Prendre rendez-vous',
  },
  footer: {
    copyright: 'Snaptle — votre santé, simplement.',
    legalNav: 'Liens légaux',
  },
  legalLinks: {
    terms: 'Conditions d’utilisation',
    privacy: 'Politique de confidentialité',
    reviewPolicy: 'Politique des avis',
    rightOfReply: 'Droit de réponse',
  },
  blog: {
    heading: 'Questions santé',
    subtitle:
      'Des réponses écrites à partir de la littérature médicale, relues et validées par des médecins au Maroc.',
    readMore: 'Lire',
    empty: 'Aucun article publié pour le moment.',
    validatedBy: 'Validé par',
    writtenBy: 'Écrit par',
    author: 'Auteur',
    validated: 'A validé',
    rectified: 'A corrigé',
    enriched: 'A enrichi',
    sources: 'Sources',
    disclaimer:
      'Cet article est une information générale et ne remplace pas une consultation. En cas de symptôme, consultez un médecin.',
    backToBlog: 'Toutes les questions',
    seeProfile: 'Voir la page',
    languageWidget: 'Langue',
    languageHint:
      'Change la langue du site. Les articles se filtrent séparément, en haut de la liste.',
    recent: 'Articles récents',
    related: 'Articles liés',
    alsoIn: 'Aussi en',
    allLanguages: 'Toutes',
    forDoctors: 'Vous êtes médecin ?',
    forDoctorsBody:
      'Relisez un article, corrigez-le ou complétez-le : votre nom apparaît en signature, avec un lien vers votre page.',
    forDoctorsCta: 'En savoir plus',
    publishedOn: 'Publié le',
    voteQuestion: 'Cet article vous a-t-il aidé ?',
    voteYes: 'Oui',
    voteNo: 'Non',
    voteThanks: 'Merci, c\'est noté.',
    voteTally: 'Trouvé utile par {helpful} sur {total}.',
    voteFailed: 'Votre réponse n\'a pas pu être enregistrée. Réessayez.',
  },
  doctor: {
    officialPage: 'Page officielle',
    fee: 'Tarif de consultation',
    languages: 'Langues parlées',
    book: 'Prendre rendez-vous',
    presentation: 'Présentation',
    location: 'Localisation',
    viewOnMap: 'Voir sur la carte',
    approximateLocation:
      'Emplacement approximatif — appelez le cabinet pour l’adresse exacte.',
    sharePage: 'Partagez cette page',
    qrHint: 'Scannez ou affichez ce QR code pour ouvrir votre page Snaptle.',
    qrAlt: 'QR code vers cette page',
    poweredBy: 'Propulsé par',
    verified: 'Vérifié',
    reviews: (n) => `(${n} avis)`,
    notFound: 'Médecin introuvable',
    call: 'Appeler',
    whatsapp: 'WhatsApp',
    directions: 'Itinéraire',
    hours: 'Horaires d’ouverture',
    openNow: 'Ouvert maintenant',
    closedNow: 'Fermé maintenant',
    closedDay: 'Fermé',
    insurance: 'Assurances acceptées',
    tiersPayant: 'Tiers payant accepté',
    unclaimed: 'Page non réclamée',
    isThisYou: 'Cette page a été créée à partir d’informations professionnelles publiques.',
    claimIt: 'Vous êtes ce médecin ? Réclamez cette page',
    requestRemoval: 'Demander le retrait',
    whyPublished: 'Pourquoi cette page existe',
    bookingUnavailable: 'Réservation en ligne indisponible',
    callInstead: 'Contactez directement le cabinet par téléphone ou WhatsApp.',
    equipment: 'Équipement du cabinet',
    faq: 'Questions fréquentes',
  },
  city: {
    doctorsIn: (city) => `Médecins à ${city}`,
    specialtyIn: (specialty, city) => `${specialty} à ${city}`,
    browseSpecialties: 'Spécialités',
    browseDistricts: 'Quartiers',
    doctorCount: (n) => (n === 1 ? '1 médecin' : `${n} médecins`),
    noDoctors: 'Aucun médecin pour le moment.',
    seeProfile: 'Voir la fiche',
    allSpecialties: 'Toutes les spécialités',
    backToCity: (city) => `← ${city}`,
    notFound: 'Ville introuvable',
  },
  legal: {
    backHome: '← Retour à l’accueil',
    lastUpdatedLabel: 'Dernière mise à jour',
    draftTitle: 'Brouillon — en attente de revue juridique',
    draftBody:
      'Ce document est un modèle rédigé en langage clair. Il est fourni à titre indicatif, n’a pas encore été validé par un conseil juridique et ne constitue pas un avis juridique. Le texte définitif, revu par un juriste, prévaudra une fois publié.',
    contactQuestion: 'Une question sur ce document ? Écrivez-nous à',
  },
  switcher: { label: 'Langue' },
};

/**
 * English.
 *
 * The reach copy is deliberately not globalised: the doctors in this directory
 * practise in Morocco, so "Across Morocco" stays "Across Morocco". An English
 * reader arriving from social is welcome to the health writing — implying we
 * can book them a doctor in their own city would be a lie the booking flow
 * then has to break.
 */
const en: Dictionary = {
  nav: {
    features: 'Features',
    howItWorks: 'How it works',
    openApp: 'Open the app',
    home: 'Home',
  },
  hero: {
    badge: 'Your health, made simple',
    titleLead: 'Find and book',
    titleHighlight: 'your doctor',
    subtitle:
      'Search for a trusted doctor near you, check their availability and book your appointment online in seconds.',
    ctaBook: 'Book an appointment',
    ctaHow: 'How it works',
    trustVerified: 'Verified doctors',
    trust247: 'Book around the clock',
    trustEverywhere: 'Across Morocco',
  },
  features: {
    heading: 'Everything you need to take care of yourself',
    subheading:
      'From finding the right specialist to reminding you about your appointment, Snaptle handles it.',
    items: [
      {
        title: 'Find the right doctor',
        body: 'Search by specialty and by city, with reviews from real patients so you can choose with confidence.',
      },
      {
        title: 'Close to home',
        body: 'See the doctors around you on the map and get to the practice in one tap.',
      },
      {
        title: 'Book online',
        body: 'Pick a slot that suits you — no phone call, no waiting on hold.',
      },
      {
        title: 'Get reminded',
        body: 'Automatic reminders so you never miss an appointment.',
      },
    ],
  },
  steps: {
    heading: 'How it works',
    subheading: 'Three steps and your appointment is booked.',
    items: [
      { title: 'Search', body: 'Enter a specialty or a doctor’s name, and your city.' },
      { title: 'Choose', body: 'Compare profiles, reviews and live availability.' },
      { title: 'Book', body: 'Confirm your slot in seconds — that’s it.' },
    ],
  },
  closing: {
    heading: 'Ready to book?',
    subtitle: 'Join the patients booking their consultations online with Snaptle.',
    cta: 'Book an appointment',
  },
  footer: {
    copyright: 'Snaptle — your health, made simple.',
    legalNav: 'Legal',
  },
  legalLinks: {
    terms: 'Terms of use',
    privacy: 'Privacy policy',
    reviewPolicy: 'Review policy',
    rightOfReply: 'Right of reply',
  },
  blog: {
    heading: 'Health questions',
    subtitle:
      'Answers written from the medical literature, reviewed and signed off by doctors practising in Morocco.',
    readMore: 'Read',
    empty: 'No articles published yet.',
    validatedBy: 'Reviewed by',
    writtenBy: 'Written by',
    author: 'Author',
    validated: 'Approved',
    rectified: 'Corrected',
    enriched: 'Expanded',
    sources: 'Sources',
    disclaimer:
      'This article is general information and is not a substitute for a consultation. If you have symptoms, see a doctor.',
    backToBlog: 'All questions',
    seeProfile: 'View page',
    languageWidget: 'Language',
    languageHint:
      'Changes the site language. Articles are filtered separately, at the top of the list.',
    recent: 'Recent articles',
    related: 'Related articles',
    alsoIn: 'Also in',
    allLanguages: 'All',
    forDoctors: 'Are you a doctor?',
    forDoctorsBody:
      'Review an article, correct it or add to it: your name appears in the byline, linked to your page.',
    forDoctorsCta: 'Learn more',
    publishedOn: 'Published on',
    voteQuestion: 'Did this article help you?',
    voteYes: 'Yes',
    voteNo: 'No',
    voteThanks: 'Thanks — noted.',
    voteTally: 'Found helpful by {helpful} of {total}.',
    voteFailed: 'Your answer could not be saved. Please try again.',
  },
  doctor: {
    officialPage: 'Official page',
    fee: 'Consultation fee',
    languages: 'Languages spoken',
    book: 'Book an appointment',
    presentation: 'About',
    location: 'Location',
    viewOnMap: 'View on the map',
    approximateLocation:
      'Approximate location — call the practice for the exact address.',
    sharePage: 'Share this page',
    qrHint: 'Scan or display this QR code to open your Snaptle page.',
    qrAlt: 'QR code to this page',
    poweredBy: 'Powered by',
    verified: 'Verified',
    reviews: (n) => `(${n} reviews)`,
    notFound: 'Doctor not found',
    call: 'Call',
    whatsapp: 'WhatsApp',
    directions: 'Directions',
    hours: 'Opening hours',
    openNow: 'Open now',
    closedNow: 'Closed now',
    closedDay: 'Closed',
    insurance: 'Insurance accepted',
    tiersPayant: 'Direct billing accepted',
    unclaimed: 'Unclaimed page',
    isThisYou: 'This page was created from publicly available professional information.',
    claimIt: 'Are you this doctor? Claim this page',
    requestRemoval: 'Request removal',
    whyPublished: 'Why this page exists',
    bookingUnavailable: 'Online booking unavailable',
    callInstead: 'Contact the practice directly by phone or WhatsApp.',
    equipment: 'Practice equipment',
    faq: 'Frequently asked questions',
  },
  city: {
    doctorsIn: (city) => `Doctors in ${city}`,
    specialtyIn: (specialty, city) => `${specialty} in ${city}`,
    browseSpecialties: 'Specialties',
    browseDistricts: 'Neighbourhoods',
    doctorCount: (n) => (n === 1 ? '1 doctor' : `${n} doctors`),
    noDoctors: 'No doctors yet.',
    seeProfile: 'View profile',
    allSpecialties: 'All specialties',
    backToCity: (city) => `← ${city}`,
    notFound: 'City not found',
  },
  legal: {
    backHome: '← Back to home',
    lastUpdatedLabel: 'Last updated',
    draftTitle: 'Draft — pending legal review',
    draftBody:
      'This document is a plain-language template. It is provided for guidance, has not yet been approved by legal counsel, and does not constitute legal advice. The final text, once reviewed by a lawyer, will take precedence.',
    contactQuestion: 'A question about this document? Write to us at',
  },
  switcher: { label: 'Language' },
};

const ar: Dictionary = {
  nav: {
    features: 'المميزات',
    howItWorks: 'كيف يعمل',
    openApp: 'افتح التطبيق',
    home: 'الرئيسية',
  },
  hero: {
    badge: 'صحتك، ببساطة',
    titleLead: 'ابحث واحجز موعدك',
    titleHighlight: 'مع طبيبك',
    subtitle:
      'ابحث عن طبيب موثوق قريب منك، اطّلع على أوقات توفّره، واحجز موعدك عبر الإنترنت في ثوانٍ معدودة.',
    ctaBook: 'حجز موعد',
    ctaHow: 'كيف يعمل',
    trustVerified: 'أطباء موثّقون',
    trust247: 'حجز على مدار الساعة',
    trustEverywhere: 'في كل أنحاء المغرب',
  },
  features: {
    heading: 'كل ما تحتاجه للعناية بصحتك',
    subheading:
      'من البحث عن الأخصائي المناسب إلى التذكير بموعدك، صحتي تتكفّل بكل شيء.',
    items: [
      {
        title: 'اعثر على الطبيب المناسب',
        body: 'ابحث حسب التخصص والمدينة، مع آراء مرضى حقيقيين لتختار بثقة.',
      },
      {
        title: 'الأقرب إليك',
        body: 'حدّد مواقع الأطباء من حولك على الخريطة وتوجّه إلى العيادة بنقرة واحدة.',
      },
      {
        title: 'احجز عبر الإنترنت',
        body: 'اختر الوقت الذي يناسبك، دون مكالمات هاتفية ولا انتظار في الطابور.',
      },
      {
        title: 'تذكير تلقائي',
        body: 'توصّل بتذكيرات تلقائية حتى لا تفوّت أي موعد.',
      },
    ],
  },
  steps: {
    heading: 'كيف يعمل',
    subheading: 'ثلاث خطوات تكفي للحصول على موعدك.',
    items: [
      { title: 'ابحث', body: 'أدخل تخصصًا أو اسم طبيب، ومدينتك.' },
      { title: 'اختر', body: 'قارن بين الملفات والآراء والأوقات المتاحة مباشرةً.' },
      { title: 'احجز', body: 'أكّد موعدك في ثوانٍ معدودة — وهذا كل شيء.' },
    ],
  },
  closing: {
    heading: 'مستعدّ لحجز موعدك؟',
    subtitle: 'انضمّ إلى المرضى الذين يحجزون استشاراتهم عبر الإنترنت مع صحتي.',
    cta: 'حجز موعد',
  },
  footer: {
    copyright: 'صحتي — صحتك، ببساطة.',
    legalNav: 'روابط قانونية',
  },
  legalLinks: {
    terms: 'شروط الاستخدام',
    privacy: 'سياسة الخصوصية',
    reviewPolicy: 'سياسة الآراء',
    rightOfReply: 'حق الرد',
  },
  blog: {
    heading: 'أسئلة صحية',
    subtitle: 'أجوبة مكتوبة انطلاقاً من المراجع الطبية، يراجعها ويصادق عليها أطباء بالمغرب.',
    readMore: 'اقرأ',
    empty: 'لا توجد مقالات منشورة حالياً.',
    validatedBy: 'صادق عليه',
    writtenBy: 'كتبه',
    author: 'الكاتب',
    validated: 'صادق',
    rectified: 'صحّح',
    enriched: 'أغنى',
    sources: 'المصادر',
    disclaimer:
      'هذا المقال معلومة عامة ولا يعوّض استشارة طبية. عند ظهور أي عرض، استشر طبيباً.',
    backToBlog: 'كل الأسئلة',
    seeProfile: 'عرض الصفحة',
    languageWidget: 'اللغة',
    languageHint: 'تغيّر لغة الموقع. أمّا المقالات فتُصفّى على حدة، أعلى القائمة.',
    recent: 'أحدث المقالات',
    related: 'مقالات ذات صلة',
    alsoIn: 'متوفر أيضًا بـ',
    allLanguages: 'الكل',
    forDoctors: 'هل أنت طبيب؟',
    forDoctorsBody:
      'راجع مقالاً أو صحّحه أو أضف إليه: يظهر اسمك في التوقيع مع رابط إلى صفحتك.',
    forDoctorsCta: 'اعرف المزيد',
    publishedOn: 'نُشر في',
    voteQuestion: 'هل أفادك هذا المقال؟',
    voteYes: 'نعم',
    voteNo: 'لا',
    voteThanks: 'شكراً، سُجّل جوابك.',
    voteTally: 'وجده مفيداً {helpful} من {total}.',
    voteFailed: 'تعذّر تسجيل جوابك. حاول مرة أخرى.',
  },
  doctor: {
    officialPage: 'الصفحة الرسمية',
    fee: 'ثمن الاستشارة',
    languages: 'اللغات المتحدَّث بها',
    book: 'حجز موعد',
    presentation: 'نبذة',
    location: 'الموقع',
    viewOnMap: 'عرض على الخريطة',
    approximateLocation: 'الموقع تقريبي — اتصلوا بالعيادة لمعرفة العنوان بالضبط.',
    sharePage: 'شارك هذه الصفحة',
    qrHint: 'امسح أو اعرض رمز QR هذا لفتح صفحتك على صحتي.',
    qrAlt: 'رمز QR لهذه الصفحة',
    poweredBy: 'مشغّل بواسطة',
    verified: 'موثَّق',
    reviews: (n) => `(${n} رأي)`,
    notFound: 'الطبيب غير موجود',
    call: 'اتصال',
    whatsapp: 'واتساب',
    directions: 'الاتجاهات',
    hours: 'ساعات العمل',
    openNow: 'مفتوح الآن',
    closedNow: 'مغلق الآن',
    closedDay: 'مغلق',
    insurance: 'التأمينات المقبولة',
    tiersPayant: 'الأداء المباشر مقبول',
    unclaimed: 'صفحة غير مُطالَب بها',
    isThisYou: 'أُنشئت هذه الصفحة انطلاقاً من معلومات مهنية عمومية.',
    claimIt: 'هل أنت هذا الطبيب؟ طالِب بهذه الصفحة',
    requestRemoval: 'طلب الحذف',
    whyPublished: 'لماذا توجد هذه الصفحة',
    bookingUnavailable: 'الحجز عبر الإنترنت غير متاح',
    callInstead: 'اتصل بالعيادة مباشرة عبر الهاتف أو واتساب.',
    equipment: 'تجهيزات العيادة',
    faq: 'أسئلة متكرّرة',
  },
  city: {
    doctorsIn: (city) => `أطباء في ${city}`,
    specialtyIn: (specialty, city) => `${specialty} في ${city}`,
    browseSpecialties: 'التخصصات',
    browseDistricts: 'الأحياء',
    doctorCount: (n) => (n === 1 ? 'طبيب واحد' : `${n} أطباء`),
    noDoctors: 'لا يوجد أطباء حالياً.',
    seeProfile: 'عرض الصفحة',
    allSpecialties: 'جميع التخصصات',
    backToCity: (city) => `→ ${city}`,
    notFound: 'المدينة غير موجودة',
  },
  legal: {
    backHome: '← العودة إلى الصفحة الرئيسية',
    lastUpdatedLabel: 'آخر تحديث',
    draftTitle: 'مسودة — في انتظار المراجعة القانونية',
    draftBody:
      'هذه الوثيقة نموذج محرَّر بلغة واضحة. تُقدَّم على سبيل الاستئناس، ولم تتم المصادقة عليها بعد من طرف مستشار قانوني، ولا تشكّل رأيًا قانونيًا. النص النهائي، بعد مراجعته من طرف قانوني، هو الذي يُعتمد بمجرد نشره.',
    contactQuestion: 'عندك سؤال حول هذه الوثيقة؟ راسلنا على',
  },
  switcher: { label: 'اللغة' },
};

const ary: Dictionary = {
  nav: {
    features: 'الخدمات',
    howItWorks: 'كيفاش خدّام',
    openApp: 'حلّ التطبيق',
    home: 'الرئيسية',
  },
  hero: {
    badge: 'صحتك، بلا تعقيد',
    titleLead: 'قلّب واحجز',
    titleHighlight: 'الطبيب ديالك',
    subtitle:
      'قلّب على طبيب مضمون قريب منك، شوف فوقاش خدّام، واحجز الموعد ديالك أونلاين فشي ثواني.',
    ctaBook: 'احجز موعد',
    ctaHow: 'كيفاش خدّام',
    trustVerified: 'أطباء مضمونين',
    trust247: 'الحجز 24 ساعة',
    trustEverywhere: 'فكل المغرب',
  },
  features: {
    heading: 'كولشي باش تعتاني بصحتك',
    subheading:
      'من قلّبان على الأخصائي المزيان حتى للتذكير بالموعد، صحتي كتقاد ليك كولشي.',
    items: [
      {
        title: 'لقا الطبيب اللي باغي',
        body: 'قلّب حسب التخصص والمدينة، مع آراء ديال مرضى بصح باش تختار بثقة.',
      },
      {
        title: 'اللي قريب ليك',
        body: 'شوف الأطباء اللي حداك على الخريطة وسير للكابيني بنقرة وحدة.',
      },
      {
        title: 'احجز أونلاين',
        body: 'ختار الوقت اللي كيناسبك، بلا تليفون وبلا ما تسنّى فالطابور.',
      },
      {
        title: 'كيتذكّروك',
        body: 'كتوصلك تذكيرات أوتوماتيك باش عمرك ما تفوّت موعد.',
      },
    ],
  },
  steps: {
    heading: 'كيفاش خدّام',
    subheading: 'ثلاث خطوات وصافي، عندك الموعد ديالك.',
    items: [
      { title: 'قلّب', body: 'دخّل تخصص ولا سميّة ديال طبيب، والمدينة ديالك.' },
      { title: 'ختار', body: 'قارن بين البروفيلات والآراء والأوقات المتاحة دغيا.' },
      { title: 'احجز', body: 'أكّد الموعد ديالك فشي ثواني — وصافي.' },
    ],
  },
  closing: {
    heading: 'واجد باش تحجز؟',
    subtitle: 'انضم للمرضى اللي كيحجزو الاستشارات ديالهم أونلاين مع صحتي.',
    cta: 'احجز موعد',
  },
  footer: {
    copyright: 'صحتي — صحتك، بلا تعقيد.',
    legalNav: 'روابط قانونية',
  },
  legalLinks: {
    terms: 'شروط الاستعمال',
    privacy: 'سياسة الخصوصية',
    reviewPolicy: 'سياسة الآراء',
    rightOfReply: 'حق الرد',
  },
  blog: {
    heading: 'أسئلة ديال الصحة',
    subtitle: 'أجوبة مكتوبة من الكتب الطبية، قراوها وصادقو عليها أطباء فالمغرب.',
    readMore: 'قرا',
    empty: 'مازال ماكاينش مقالات منشورة.',
    validatedBy: 'صادق عليه',
    writtenBy: 'كتبو',
    author: 'الكاتب',
    validated: 'صادق',
    rectified: 'صحّح',
    enriched: 'زاد ليه',
    sources: 'المصادر',
    disclaimer:
      'هاد المقال معلومة عامة وماكيعوّضش استشارة طبية. إلا حسّيتي بشي عرض، مشي عند طبيب.',
    backToBlog: 'كاع الأسئلة',
    seeProfile: 'شوف الصفحة',
    languageWidget: 'اللغة',
    languageHint: 'كتبدّل لغة الموقع. المقالات كتّصفّى بوحدها، فوق فاللائحة.',
    recent: 'آخر المقالات',
    related: 'مقالات ليها علاقة',
    alsoIn: 'كاين حتى بـ',
    allLanguages: 'الكل',
    forDoctors: 'واش نتا طبيب؟',
    forDoctorsBody:
      'قرا شي مقال، صححو ولا زيد ليه: سميتك كتبان فالتوقيع مع رابط لصفحتك.',
    forDoctorsCta: 'عرف كثر',
    publishedOn: 'تنشر ف',
    voteQuestion: 'واش هاد المقال عاونك؟',
    voteYes: 'إيه',
    voteNo: 'لا',
    voteThanks: 'شكراً، تسجل جوابك.',
    voteTally: 'لقاوه مفيد {helpful} من {total}.',
    voteFailed: 'ماتسجلش جوابك. عاود جرب.',
  },
  doctor: {
    officialPage: 'الصفحة الرسمية',
    fee: 'ثمن الكشف',
    languages: 'اللغات اللي كيهضر بيهم',
    book: 'احجز موعد',
    presentation: 'تعريف',
    location: 'الموقع',
    viewOnMap: 'شوف فالخريطة',
    approximateLocation: 'الموقع تقريبي — عيّط للكابيني باش تعرف العنوان بالضبط.',
    sharePage: 'شارك هاد الصفحة',
    qrHint: 'سكانّي ولا وري هاد الكود QR باش تحلّ الصفحة ديالك ف صحتي.',
    qrAlt: 'كود QR لهاد الصفحة',
    poweredBy: 'مقدّم من طرف',
    verified: 'مضمون',
    reviews: (n) => `(${n} رأي)`,
    notFound: 'الطبيب ماكاينش',
    call: 'عيّط',
    whatsapp: 'واتساب',
    directions: 'الطريق',
    hours: 'وقتاش خدّام',
    openNow: 'محلول دابا',
    closedNow: 'مسدود دابا',
    closedDay: 'مسدود',
    insurance: 'التأمينات لي كيقبل',
    tiersPayant: 'كيقبل الأداء المباشر',
    unclaimed: 'صفحة مامطلوبة من طرف حتى حد',
    isThisYou: 'هاد الصفحة تدارت من معلومات مهنية عمومية.',
    claimIt: 'واش نتا هو هاد الطبيب؟ طالب بهاد الصفحة',
    requestRemoval: 'طلب الحذف',
    whyPublished: 'علاش كاينة هاد الصفحة',
    bookingUnavailable: 'الحجز أونلاين ماكاينش دابا',
    callInstead: 'عيّط للكابيني نيشان ولا سيفط واتساب.',
    equipment: 'التجهيزات ديال الكابيني',
    faq: 'أسئلة كيتسولو بزاف',
  },
  city: {
    doctorsIn: (city) => `الأطباء ف ${city}`,
    specialtyIn: (specialty, city) => `${specialty} ف ${city}`,
    browseSpecialties: 'التخصصات',
    browseDistricts: 'الأحياء',
    doctorCount: (n) => (n === 1 ? 'طبيب واحد' : `${n} ديال الأطباء`),
    noDoctors: 'ماكاين حتى طبيب دابا.',
    seeProfile: 'شوف الصفحة',
    allSpecialties: 'كامل التخصصات',
    backToCity: (city) => `→ ${city}`,
    notFound: 'المدينة ماكايناش',
  },
  legal: {
    backHome: '← رجوع للرئيسية',
    lastUpdatedLabel: 'آخر تحديث',
    draftTitle: 'مسودة — كنتسناو المراجعة القانونية',
    draftBody:
      'هاد الوثيقة نموذج مكتوب بلغة واضحة. كتجيك على سبيل الإرشاد، ومازال ما تصادق عليها حتى مستشار قانوني، وماشي رأي قانوني. النص النهائي، من بعد ما يشوفو شي قانوني، هو اللي غادي يتعتمد ملي يتنشر.',
    contactQuestion: 'عندك شي سؤال على هاد الوثيقة؟ كتب لنا على',
  },
  switcher: { label: 'اللغة' },
};

const dictionaries: Record<Locale, Dictionary> = { fr, en, ar, ary };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
