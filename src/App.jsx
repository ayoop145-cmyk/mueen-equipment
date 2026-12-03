import React, { useEffect, useMemo, useState } from "react";
import AuthPage from "./pages/AuthPage";
import ProfilePage from "./pages/ProfilePage";
import ExplorePage from "./pages/ExplorePage";
import RequestsPage from "./pages/RequestsPage";
import DonateFormPage from "./pages/DonateFormPage";
import BottomNav from "./components/BottomNav";
import "./components/Overlays.css";

const equipment = [
  { id: 1, name: "Folding Wheelchair", arabic: "كرسي متحرك قابل للطي", category: "mobility", icon: "wheelchair", descriptionAr: "هيكل ألمنيوم خفيف، استُخدم لمدة 3 أشهر بعد عملية جراحية. تم تنظيفه وتعقيمه.", descriptionEn: "Lightweight aluminum frame, used for 3 months after surgery. Cleaned and sanitized." },
  { id: 2, name: "Blood Pressure Monitor", arabic: "جهاز قياس الضغط", category: "monitoring", icon: "heartPulse", descriptionAr: "جهاز قياس ضغط سهل الاستخدام، تم فحصه والتأكد من دقة قراءاته.", descriptionEn: "Easy-to-use blood pressure monitor, tested to ensure accurate readings." },
  { id: 3, name: "Walking Frame", arabic: "مشاية", category: "mobility", icon: "wheelchair", descriptionAr: "مشاية متينة وخفيفة، بحالة جيدة وجاهزة للاستخدام.", descriptionEn: "A sturdy, lightweight walking frame in good condition and ready to use." },
  { id: 4, name: "Pulse Oximeter", arabic: "مقياس التأكسج", category: "monitoring", icon: "monitor", descriptionAr: "مقياس تأكسج محمول، يعمل بشكل جيد وتم تعقيمه قبل التسليم.", descriptionEn: "Portable pulse oximeter, working well and sanitized before transfer." },
  { id: 5, name: "Adjustable Crutches", arabic: "عكازات قابلة للتعديل", category: "mobility", icon: "crutches", descriptionAr: "عكازات قابلة لتعديل الارتفاع، نظيفة وثابتة.", descriptionEn: "Height-adjustable crutches, clean and sturdy." },
];

const categories = [
  { id: "all", icon: "grid" },
  { id: "mobility", icon: "mobility" },
  { id: "monitoring", icon: "heartPulse" },
];

const copy = {
  ar: {
    brand: "مُعين",
    slogan: "مساعدة ومشاركة",
    city: "طرابلس",
    search: "ابحث عن جهاز طبي...",
    searchLabel: "البحث عن الأجهزة",
    filter: "الفلاتر",
    refine: "تصفية النتائج",
    savedFilter: "الأجهزة المحفوظة",
    reset: "إعادة ضبط",
    categories: { all: "كل الأجهزة", mobility: "أجهزة الحركة", monitoring: "أجهزة المراقبة" },
    nearby: "أجهزة قريبة منك في",
    community: "أجهزة طبية يشاركها أفراد مجتمعك",
    itemCount: "أجهزة",
    noResults: "لم نعثر على أجهزة",
    noResultsHelp: "جرّب البحث بكلمات أخرى أو اختر تصنيفاً مختلفاً.",
    showAll: "عرض كل الأجهزة",
    noSaved: "لا توجد أجهزة محفوظة",
    noSavedHelp: "اضغط على رمز القلب لحفظ جهاز هنا.",
    request: "اطلب هذا الجهاز",
    requestTitle: "تأكيد طلب الجهاز",
    requestPrompt: "هل تريد إرسال طلب للحصول على هذا الجهاز؟",
    sendRequest: "إرسال الطلب",
    requestAction: "Request item · اطلب",
    ownershipBadge: "ملكية مباشرة • نقل مجاني",
    checklist: ["نظيف ومعقّم", "تم فحصه ويعمل", "موثّق من متطوعي مُعين"],
    ownerName: "أحمد س.",
    itemAge: "منذ ساعتين",
    contactOwner: "التواصل مع المتبرع",
    contactNotice: "يمكنك التواصل مع صاحب الجهاز بعد إرسال الطلب.",
    requestSuccess: "تم إرسال طلبك بنجاح",
    requestSuccessDetail: "سجّلنا طلبك وأضفناه إلى إشعاراتك.",
    done: "تم",
    freeTransfer: "تبرع مجاني • نقل مباشر",
    freeTransferLine: "تبرع مجاني ونقل مباشر",
    verified: "جهاز موثّق",
    saveItem: "حفظ",
    unsaveItem: "إزالة من المحفوظات",
    notifications: "الإشعارات",
    noNotifications: "لا توجد إشعارات جديدة",
    noNotificationsHelp: "ستظهر هنا تحديثات طلباتك.",
    requestNotification: "طلب جديد",
    justNow: "الآن",
    themeDark: "تفعيل الوضع الداكن",
    themeLight: "تفعيل الوضع الفاتح",
    switchLanguage: "English",
    switchTheme: "المظهر",
    explore: "استكشف",
    donate: "تبرّع",
    requests: "طلباتي",
    profile: "حسابي",
    requestsTitle: "طلباتي",
    requestsEmpty: "لم ترسل أي طلب بعد",
    requestsEmptyHelp: "تصفّح الأجهزة واطلب ما تحتاج إليه.",
    approvedStatus: "تمت الموافقة",
    ownerLabel: "الطرف المتبرع",
    confirmReceived: "تأكيد الاستلام",
    receivedNotification: "تم تأكيد استلام الجهاز",
    donateTitle: "ساهم في مساعدة الآخرين",
    donateHelp: "شارك جهازاً طبياً لا تحتاج إليه ليستفيد منه شخص آخر.",
    donateAction: "استكشف الأجهزة",
    donateFormTitle: "تبرع بجهاز",
    donateFormArTitle: "تبرّع بمعدات طبية",
    addPhotos: "إضافة صور",
    itemName: "اسم الجهاز",
    itemNamePlaceholder: "مثال: كرسي متحرك",
    categoryLabel: "التصنيف",
    categoryMobility: "أجهزة الحركة",
    categoryMonitoring: "أجهزة المراقبة",
    categoryHospital: "أسرة طبية",
    categoryRespiratory: "تنفس",
    categoryOrthopedic: "عظام",
    conditionLabel: "الحالة",
    conditionLikeNew: "كالجديد",
    conditionGood: "جيد",
    conditionFair: "مقبول",
    transferLabel: "نوع التبرع",
    directOwnership: "ملكية مباشرة",
    directOwnershipHelp: "نقل مجاني، احتفظ به",
    freeLoan: "إعارة مجانية",
    freeLoanHelp: "استعادته عند الانتهاء",
    descriptionLabel: "الوصف",
    readinessLabel: "قائمة الجاهزية",
    readyCleaned: "تم التنظيف والتعقيم",
    readyTested: "تم الفحص ويعمل",
    publishDonation: "نشر التبرع في طرابلس",
    profileTitle: "مرحباً بك في مُعين",
    profileHelp: "نسهّل مشاركة الأجهزة الطبية بين أفراد المجتمع.",
    close: "إغلاق",
    chooseCity: "اختر المدينة",
    signOut: "تسجيل الخروج",
    verification: "التحقق والهوية",
    settings: "الإعدادات",
    verificationHelp: "اربط هويتك لتوثيق حسابك وزيادة الثقة.",
    idVerified: "الهوية موثقة",
    idPending: "لم يتم التحقق بعد",
    notificationSettings: "إشعارات الطلبات",
    notificationSettingsHelp: "استلام تحديثات الطلبات والردود.",
    communityUpdates: "تحديثات المجتمع",
    communityUpdatesHelp: "أخبار الأجهزة والمشاركة الجديدة.",
    darkAppearance: "المظهر الداكن",
    darkAppearanceHelp: "يقلّل الوهج في الإضاءة المنخفضة.",
    loginTitle: "مرحباً بعودتك",
    loginHelp: "سجّل الدخول للمتابعة إلى مُعين",
    identifier: "اسم المستخدم أو رقم الهاتف أو البريد الإلكتروني",
    password: "كلمة المرور",
    forgotPassword: "نسيت كلمة المرور؟",
    loginAction: "تسجيل الدخول",
    continueGoogle: "المتابعة باستخدام Google",
    continueFacebook: "المتابعة باستخدام Facebook",
    noAccount: "ليس لديك حساب؟",
    createAccount: "إنشاء حساب",
    accountTitle: "إنشاء حساب جديد",
    accountHelp: "انضم إلى مجتمع مشاركة الأجهزة الطبية",
    fullName: "الاسم الكامل",
    confirmPassword: "تأكيد كلمة المرور",
    alreadyAccount: "لديك حساب بالفعل؟",
    backLogin: "تسجيل الدخول",
    donatedLabel: "تبرعاتي",
    requestsLabel: "طلباتي",
    savedLabel: "محفوظات",
    profileLocation: "طرابلس، ليبيا",
    profileName: "علاء طارق",
    accountMenuTitle: "حسابي",
    accountInfo: "معلومات الحساب",
    accountInfoHelp: "الاسم والبريد ورقم الهاتف",
    privacy: "الخصوصية والأمان",
    privacyHelp: "إدارة كلمة المرور وصلاحيات الحساب",
    locationSettings: "مشاركة الموقع",
    locationSettingsHelp: "عرض الأجهزة القريبة منك",
    activityStatus: "حالة النشاط",
    activityStatusHelp: "إظهار أنك متصل الآن",
    languageAndRegion: "اللغة والمنطقة",
    languageAndRegionHelp: "اللغة والعملة والمنطقة الزمنية",
    helpCenter: "مساعدة ومركز الدعم",
    helpCenterHelp: "الأسئلة الشائعة والتواصل",
    aboutApp: "حول مُعين",
    aboutAppHelp: "الإصدار والسياسات والمعلومات القانونية",
  },
  en: {
    brand: "Mu'een",
    slogan: "Share with your community",
    city: "Tripoli",
    search: "Search medical equipment...",
    searchLabel: "Search equipment",
    filter: "Filters",
    refine: "Refine results",
    savedFilter: "Saved items",
    reset: "Reset",
    categories: { all: "All items", mobility: "Mobility aids", monitoring: "Monitoring devices" },
    nearby: "Equipment near you in",
    community: "Medical equipment shared by your community",
    itemCount: "items",
    noResults: "No equipment found",
    noResultsHelp: "Try another search or choose a different category.",
    showAll: "Show all equipment",
    noSaved: "No saved items yet",
    noSavedHelp: "Tap the heart to save an item here.",
    request: "Request this item",
    requestTitle: "Confirm equipment request",
    requestPrompt: "Would you like to send a request for this equipment?",
    sendRequest: "Send request",
    requestAction: "Request item · اطلب",
    ownershipBadge: "Direct Ownership · Free Transfer",
    conditionLikeNew: "Like new",
    checklist: ["Cleaned & sanitized", "Tested & working", "Verified by Mu'een volunteer"],
    ownerName: "Ahmed S.",
    itemAge: "2h ago",
    contactOwner: "Contact the donor",
    contactNotice: "You can contact the equipment owner after sending a request.",
    requestSuccess: "Your request was sent",
    requestSuccessDetail: "We saved your request and added a notification.",
    done: "Done",
    freeTransfer: "Free donation • Direct transfer",
    freeTransferLine: "Free donation and direct transfer",
    verified: "Verified equipment",
    saveItem: "Save",
    unsaveItem: "Remove from saved",
    notifications: "Notifications",
    noNotifications: "No notifications yet",
    noNotificationsHelp: "Updates about your requests will appear here.",
    requestNotification: "New request",
    justNow: "Just now",
    themeDark: "Enable dark mode",
    themeLight: "Enable light mode",
    switchLanguage: "العربية",
    switchTheme: "Appearance",
    explore: "Explore",
    donate: "Donate",
    requests: "My requests",
    profile: "Profile",
    requestsTitle: "My requests",
    requestsEmpty: "You haven't sent a request yet",
    requestsEmptyHelp: "Browse the equipment and request what you need.",
    approvedStatus: "Approved",
    ownerLabel: "Huda R.",
    confirmReceived: "Confirm received",
    receivedNotification: "Equipment receipt confirmed",
    donateTitle: "Help someone in your community",
    donateHelp: "Share medical equipment you no longer need.",
    donateAction: "Explore equipment",
    donateFormTitle: "Donate equipment",
    donateFormArTitle: "Donate medical equipment",
    addPhotos: "Add photos",
    itemName: "Item name",
    itemNamePlaceholder: "e.g. Wheelchair",
    categoryLabel: "Category",
    categoryMobility: "Mobility Aids",
    categoryMonitoring: "Monitoring Devices",
    categoryHospital: "Hospital Beds",
    categoryRespiratory: "Respiratory",
    categoryOrthopedic: "Orthopedic",
    conditionLabel: "Condition",
    conditionGood: "Good",
    conditionFair: "Fair",
    transferLabel: "Transfer type",
    directOwnership: "Direct Ownership",
    directOwnershipHelp: "Free transfer, keep it",
    freeLoan: "Free Loan",
    freeLoanHelp: "Return when done",
    descriptionLabel: "Description",
    readinessLabel: "Readiness checklist",
    readyCleaned: "Cleaned & sanitized",
    readyTested: "Tested & working",
    publishDonation: "Publish in Tripoli",
    profileTitle: "Welcome to Mu'een",
    profileHelp: "We make it easier for people to share medical equipment.",
    close: "Close",
    chooseCity: "Choose a city",
    signOut: "Sign out",
    verification: "Verification & ID",
    settings: "Settings",
    verificationHelp: "Connect your identity to verify your account and build trust.",
    idVerified: "Identity verified",
    idPending: "Identity not verified",
    notificationSettings: "Request notifications",
    notificationSettingsHelp: "Receive updates about requests and replies.",
    communityUpdates: "Community updates",
    communityUpdatesHelp: "News about shared and new equipment.",
    darkAppearance: "Dark appearance",
    darkAppearanceHelp: "Reduce glare in low-light environments.",
    loginTitle: "Welcome back",
    loginHelp: "Sign in to continue to Mu'een",
    identifier: "Username, phone number, or email",
    password: "Password",
    forgotPassword: "Forgot password?",
    loginAction: "Sign in",
    continueGoogle: "Continue with Google",
    continueFacebook: "Continue with Facebook",
    noAccount: "Don't have an account?",
    createAccount: "Create account",
    accountTitle: "Create a new account",
    accountHelp: "Join the medical equipment sharing community",
    fullName: "Full name",
    confirmPassword: "Confirm password",
    alreadyAccount: "Already have an account?",
    backLogin: "Sign in",
    donatedLabel: "Donated",
    requestsLabel: "Requests",
    savedLabel: "Saved",
    profileLocation: "Tripoli, Libya",
    profileName: "Alaa Tarek",
    accountMenuTitle: "My account",
    accountInfo: "Account information",
    accountInfoHelp: "Name, email, and phone number",
    privacy: "Privacy and security",
    privacyHelp: "Manage password and account permissions",
    locationSettings: "Location sharing",
    locationSettingsHelp: "Show equipment near you",
    activityStatus: "Activity status",
    activityStatusHelp: "Show when you are active",
    languageAndRegion: "Language and region",
    languageAndRegionHelp: "Language, currency, and time zone",
    helpCenter: "Help and support",
    helpCenterHelp: "FAQs and contact support",
    aboutApp: "About Mu'een",
    aboutAppHelp: "Version, policies, and legal information",
  },
};

function Icon({ name, size = 20, className = "" }) {
  const paths = {
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
    medical: <><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" /><path d="M8 12h2l1.2-2.5L13 15l1.3-3H16" /></>,
    location: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    gift: <><rect x="3" y="8" width="18" height="13" rx="2" /><path d="M12 8v13M3 12h18M12 8H7.5a2.5 2.5 0 1 1 2.3-3.5L12 8Zm0 0h4.5a2.5 2.5 0 1 0-2.3-3.5L12 8Z" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    sliders: <><path d="M4 6h16M4 12h16M4 18h16" /><path d="M8 4v4m8 2v4m-5 2v4" /></>,
    grid: <><rect x="4" y="4" width="6" height="6" rx="1" /><rect x="14" y="4" width="6" height="6" rx="1" /><rect x="4" y="14" width="6" height="6" rx="1" /><rect x="14" y="14" width="6" height="6" rx="1" /></>,
    wheelchair: <><circle cx="15" cy="4" r="1.5" /><path d="m12 7-3 5h5l2 5h4" /><path d="M11 8 7 7 5 10" /><circle cx="10" cy="17" r="5" /><path d="m14 12 2-1" /></>,
    heartPulse: <><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" /><path d="M4 12h4l2-4 3.5 8 2-4H20" /></>,
    monitor: <><rect x="4" y="5" width="16" height="14" rx="2" /><path d="M8 12h2l1.5-3 2.5 6 1.5-3H18" /></>,
    mobility: <><circle cx="7" cy="5" r="2" /><path d="m12 7-3 5h5l2 5h4" /><circle cx="10" cy="17" r="5" /><path d="M10 8 7 7 5 10" /></>,
    crutches: <><path d="m7 3 4 18M17 3l-4 18M4 9h5m6 0h5" /></>,
    circleCheck: <><circle cx="12" cy="12" r="9" /><path d="m8 12 2.5 2.5L16 9" /></>,
    chat: <><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" /></>,
    home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z" /></>,
    plus: <><circle cx="12" cy="12" r="9" /><path d="M12 8v8m-4-4h8" /></>,
    clipboard: <><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4.5V3h6v1.5M9 10h6m-6 4h6m-6 4h4" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M5 21v-2a7 7 0 0 1 14 0v2" /></>,
    check: <><path d="m5 12 4 4L19 6" /></>,
    arrow: <><path d="m7 10 5 5 5-5" /></>,
    close: <><path d="m18 6-12 12M6 6l12 12" /></>,
    moon: <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.5 2.5-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V20h-3.6v-.4a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1L5.2 16l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 4 13H3.6v-3.6H4a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L5.2 6l2.5-2.5.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.5V2h3.6v.4a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 6l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.4V13H21a1.7 1.7 0 0 0-1.6 1Z" /></>,
    logout: <><path d="M10 17l5-5-5-5m5 5H3" /><path d="M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5" /></>,
    lock: <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
    eye: <><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" /><circle cx="12" cy="12" r="2.5" /></>,
    google: <><circle cx="12" cy="12" r="9" /><path d="M12 11h7a7 7 0 1 1-2-5" /></>,
    facebook: <path d="M14 22v-8h3l1-4h-4V8c0-1.2.4-2 2-2h2V2.2A24 24 0 0 0 15 2c-3.3 0-5 2-5 5.6V10H7v4h3v8" />,
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name] || paths.medical}
    </svg>
  );
}

function App() {
  const [language, setLanguage] = useState("ar");
  const [theme, setTheme] = useState("dark");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [favorites, setFavorites] = useState([]);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [activeTab, setActiveTab] = useState("explore");
  const [showFilters, setShowFilters] = useState(false);
  const [showCity, setShowCity] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [city, setCity] = useState("Tripoli");
  const [requestTarget, setRequestTarget] = useState(null);
  const [requestSent, setRequestSent] = useState(false);
  const [contactNotice, setContactNotice] = useState(false);
  const [requestedItems, setRequestedItems] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [donatedRequests, setDonatedRequests] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [authMode, setAuthMode] = useState("login");
  const [profileSection, setProfileSection] = useState("main");
  const [requestNotifications, setRequestNotifications] = useState(true);
  const [communityUpdates, setCommunityUpdates] = useState(true);
  const [locationSharing, setLocationSharing] = useState(true);
  const [activityStatus, setActivityStatus] = useState(true);

  const t = copy[language];
  const rtl = language === "ar";

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = rtl ? "rtl" : "ltr";
    document.documentElement.dataset.theme = theme;
    document.title = rtl ? "مُعين — أجهزة طبية قريبة منك" : "Mu'een — Equipment nearby";
  }, [language, rtl, theme]);

  useEffect(() => {
    function trackPointer(event) {
      document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
    }

    window.addEventListener("pointermove", trackPointer);
    return () => window.removeEventListener("pointermove", trackPointer);
  }, []);

  const visibleEquipment = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return equipment.filter((item) => {
      const matchesCategory = category === "all" || item.category === category;
      const matchesQuery =
        !normalizedQuery ||
        `${item.name} ${item.arabic}`.toLowerCase().includes(normalizedQuery);
      const matchesFavorite = !favoritesOnly || favorites.includes(item.id);
      return matchesCategory && matchesQuery && matchesFavorite;
    });
  }, [category, favorites, favoritesOnly, query]);

  function toggleFavorite(id) {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((favoriteId) => favoriteId !== id)
        : [...current, id],
    );
  }

  function openRequest(item) {
    setRequestTarget(item);
    setRequestSent(false);
    setContactNotice(false);
  }

  function sendRequest() {
    if (!requestTarget) return;
    const request = { ...requestTarget, requestedAt: Date.now(), read: false };
    setRequestedItems((current) => [request, ...current]);
    setNotifications((current) => [request, ...current]);
    setUnreadCount((current) => current + 1);
    setRequestSent(true);
  }

  function publishDonation(itemName, category, icon) {
    const fallbackNames = {
      mobility: { name: "Mobility Aid", arabic: "جهاز حركة" },
      monitoring: { name: "Monitoring Device", arabic: "جهاز مراقبة" },
      beds: { name: "Hospital Bed", arabic: "سرير طبي" },
      respiratory: { name: "Respiratory Device", arabic: "جهاز تنفس" },
      orthopedic: { name: "Orthopedic Device", arabic: "جهاز عظام" },
    };
    const fallback = fallbackNames[category] || fallbackNames.mobility;
    const donatedName = itemName?.trim();
    const donation = {
      id: `donation-${Date.now()}`,
      name: donatedName || fallback.name,
      arabic: donatedName || fallback.arabic,
      icon: icon || "medical",
      requestedAt: Date.now(),
    };
    setDonatedRequests((current) => [donation, ...current]);
  }

  function confirmDonationReceived(item) {
    const notification = {
      id: `received-${item.id}-${Date.now()}`,
      name: item.name,
      arabic: item.arabic,
      icon: "circleCheck",
      requestedAt: Date.now(),
      read: false,
      receiptConfirmed: true,
    };
    setNotifications((current) => [notification, ...current]);
    setUnreadCount((current) => current + 1);
  }

  function openNotifications() {
    setShowNotifications(true);
    setUnreadCount(0);
    setNotifications((current) => current.map((item) => ({ ...item, read: true })));
  }

  function selectTab(tab) {
    setActiveTab(tab);
    setFavoritesOnly(false);
    if (tab === "profile") setProfileSection("main");
  }

  function displayName(item) {
    return rtl ? item.arabic : item.name;
  }

  const cities = [
    { value: "Tripoli", ar: "طرابلس" },
    { value: "Benghazi", ar: "بنغازي" },
    { value: "Misrata", ar: "مصراتة" },
  ];

  if (!isAuthenticated) {
    return <AuthPage t={t} rtl={rtl} authMode={authMode} setAuthMode={setAuthMode} setIsAuthenticated={setIsAuthenticated} />;
  }

  return (
    <main className="phone" data-theme={theme}>
      <div className="pointer-glow" aria-hidden="true" />
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark"><Icon name="medical" size={21} /></div>
          <div><strong>{t.brand}</strong><span>{t.slogan}</span></div>
        </div>
        <div className="header-actions">
          <button className="city-button" onClick={() => setShowCity((open) => !open)} aria-label={t.chooseCity}>
            <Icon name="location" size={16} /> {rtl ? cities.find((item) => item.value === city)?.ar : city} <Icon name="arrow" size={14} />
          </button>
          <button
            className="icon-button theme-button"
            aria-label={theme === "dark" ? t.themeLight : t.themeDark}
            title={theme === "dark" ? t.themeLight : t.themeDark}
            onClick={() => setTheme((current) => current === "dark" ? "light" : "dark")}
          >
            <Icon name={theme === "dark" ? "sun" : "moon"} size={18} />
          </button>
          <button className="icon-button language-button" onClick={() => setLanguage((current) => current === "ar" ? "en" : "ar")} aria-label={t.switchLanguage}>
            {t.switchLanguage}
          </button>
          <button
            key={unreadCount}
            className={`icon-button notification-button${unreadCount ? " has-unread" : ""}`}
            aria-label={`${t.notifications}${unreadCount ? ` (${unreadCount})` : ""}`}
            onClick={openNotifications}
          >
            <Icon name="bell" size={20} />
            {unreadCount > 0 && <span className="notification-count">{unreadCount}</span>}
          </button>
        </div>
        {showCity && (
          <div className="city-menu">
            {cities.map((option) => (
              <button key={option.value} onClick={() => { setCity(option.value); setShowCity(false); }}>
                {rtl ? option.ar : option.value}
                {city === option.value && <Icon name="check" size={16} />}
              </button>
            ))}
          </div>
        )}
      </header>

      {activeTab === "explore" && <section className="search-section" aria-label={t.searchLabel}>
        <label className="search-box">
          <Icon name="search" size={18} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.search}
            aria-label={t.searchLabel}
          />
          {query && <button className="clear-search" onClick={() => setQuery("")} aria-label={t.close}><Icon name="close" size={16} /></button>}
        </label>
        <button
          className={`filter-button${showFilters ? " selected" : ""}`}
          aria-label={t.filter}
          aria-expanded={showFilters}
          onClick={() => setShowFilters((open) => !open)}
        >
          <Icon name="sliders" size={20} />
        </button>
      </section>}

      {activeTab === "explore" && showFilters && (
        <div className="filter-panel">
          <span>{t.refine}</span>
          <button className={favoritesOnly ? "filter-chip selected" : "filter-chip"} onClick={() => setFavoritesOnly((value) => !value)}>
            <Icon name="heart" size={15} /> {t.savedFilter}
          </button>
          <button className="filter-reset" onClick={() => { setCategory("all"); setFavoritesOnly(false); setQuery(""); }}>{t.reset}</button>
        </div>
      )}

      {activeTab === "explore" && <nav className="category-list" aria-label={t.categories.all}>
        {categories.map((item) => (
          <button
            key={item.id}
            className={`category-pill${category === item.id ? " active" : ""}`}
            onClick={() => { setCategory(item.id); setActiveTab("explore"); }}
          >
            <Icon name={item.icon} size={16} />{t.categories[item.id]}
          </button>
        ))}
      </nav>}

      <section className="listing-section">
        <div className="section-heading">
          <div>
            <h1>
              {activeTab === "explore" && `${t.nearby} ${rtl ? cities.find((item) => item.value === city)?.ar : city}`}
              {activeTab === "requests" && t.requestsTitle}
              {activeTab === "donate" && t.donateTitle}
              {activeTab === "profile" && t.profileTitle}
            </h1>
            <p>{activeTab === "explore" ? t.community : activeTab === "donate" ? t.donateHelp : activeTab === "profile" ? t.profileHelp : ""}</p>
          </div>
          {activeTab === "explore" && <span className="item-count">{visibleEquipment.length} {t.itemCount}</span>}
        </div>

        {activeTab === "explore" && (
          <ExplorePage
            t={t}
            rtl={rtl}
            visibleEquipment={visibleEquipment}
            favorites={favorites}
            favoritesOnly={favoritesOnly}
            displayName={displayName}
            toggleFavorite={toggleFavorite}
            openRequest={openRequest}
            setQuery={setQuery}
            setCategory={setCategory}
            setFavoritesOnly={setFavoritesOnly}
          />
        )}

        {activeTab === "requests" && (
          <RequestsPage
            t={t}
            rtl={rtl}
            requestedItems={requestedItems}
            donatedRequests={donatedRequests}
            displayName={displayName}
            onConfirmReceived={confirmDonationReceived}
          />
        )}

        {activeTab === "donate" && (
          <DonateFormPage t={t} rtl={rtl} setActiveTab={setActiveTab} onPublish={publishDonation} />
        )}

        {activeTab === "profile" && (
          <ProfilePage
            t={t}
            rtl={rtl}
            theme={theme}
            setTheme={setTheme}
            setLanguage={setLanguage}
            profileSection={profileSection}
            setProfileSection={setProfileSection}
            requestedItems={requestedItems}
            favorites={favorites}
            setActiveTab={setActiveTab}
            setFavoritesOnly={setFavoritesOnly}
            setIsAuthenticated={setIsAuthenticated}
            setAuthMode={setAuthMode}
            requestNotifications={requestNotifications}
            setRequestNotifications={setRequestNotifications}
            communityUpdates={communityUpdates}
            setCommunityUpdates={setCommunityUpdates}
            locationSharing={locationSharing}
            setLocationSharing={setLocationSharing}
            activityStatus={activityStatus}
            setActivityStatus={setActivityStatus}
          />
        )}
      </section>

      <BottomNav t={t} rtl={rtl} activeTab={activeTab} selectTab={selectTab} />

      {requestTarget && (
        <div className="sheet-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setRequestTarget(null); }}>
          <section className="bottom-sheet request-detail-sheet" role="dialog" aria-modal="true" aria-labelledby="request-dialog-title">
            <div className="detail-topline">
              <div className="sheet-icon"><Icon name={requestTarget.icon} size={32} /></div>
              <button className="sheet-close" aria-label={t.close} onClick={() => setRequestTarget(null)}><Icon name="close" size={19} /></button>
            </div>
            {!requestSent ? (
              <div className="request-detail-content">
                <h2 id="request-dialog-title" dir="ltr">{requestTarget.name}</h2>
                <p className="detail-arabic-name" dir="rtl">{requestTarget.arabic}</p>
                <div className="detail-badges">
                  <span className="ownership-badge"><Icon name="gift" size={14} />{t.ownershipBadge}</span>
                  <span className="condition-badge">{t.conditionLikeNew}</span>
                </div>
                <p className="detail-description" dir={rtl ? "rtl" : "ltr"}>
                  {rtl ? requestTarget.descriptionAr : requestTarget.descriptionEn}
                </p>
                <ul className="item-checklist">
                  {t.checklist.map((check) => (
                    <li key={check}><Icon name="circleCheck" size={16} /><span>{check}</span></li>
                  ))}
                </ul>
                <div className="detail-meta">
                  <span><Icon name="location" size={16} />{rtl ? cities.find((item) => item.value === city)?.ar : city} · {t.ownerName}</span>
                  <time>{t.itemAge}</time>
                </div>
                {contactNotice && <p className="contact-notice" role="status">{t.contactNotice}</p>}
                <div className="sheet-actions">
                  <button className="chat-action" aria-label={t.contactOwner} onClick={() => setContactNotice(true)}>
                    <Icon name="chat" size={20} />
                  </button>
                  <button className="confirm-request" dir="ltr" onClick={sendRequest}>
                    <Icon name="plus" size={16} />{t.requestAction}
                  </button>
                </div>
              </div>
            ) : (
              <div className="success-content">
                <div className="success-icon"><Icon name="check" size={29} /></div>
                <h2 id="request-dialog-title">{t.requestSuccess}</h2>
                <p className="sheet-item-name">{displayName(requestTarget)}</p>
                <p>{t.requestSuccessDetail}</p>
                <button className="confirm-request" onClick={() => setRequestTarget(null)}>{t.done}</button>
              </div>
            )}
          </section>
        </div>
      )}

      {showNotifications && (
        <div className="notification-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowNotifications(false); }}>
          <section className="notification-panel" role="dialog" aria-modal="true" aria-labelledby="notification-title">
            <div className="notification-heading">
              <h2 id="notification-title">{t.notifications}</h2>
              <button className="sheet-close" aria-label={t.close} onClick={() => setShowNotifications(false)}><Icon name="close" size={19} /></button>
            </div>
            {notifications.length > 0 ? (
              <div className="notification-list">
                {notifications.map((item, index) => (
                  <article className="notification-row" key={`${item.id}-${item.requestedAt}-${index}`}>
                    <div className="notification-item-icon"><Icon name={item.icon} size={21} /></div>
                    <div className="notification-copy">
                      <strong>{item.receiptConfirmed ? t.receivedNotification : t.requestNotification}</strong>
                      <span>{item.receiptConfirmed
                        ? (rtl ? `${item.arabic} تم تأكيد استلامه` : `${item.name} receipt was confirmed`)
                        : (rtl ? `تم إرسال طلب لـ ${item.arabic}` : `Request sent for ${item.name}`)}</span>
                      <small>{t.justNow}</small>
                    </div>
                    {!item.read && <span className="notification-new-dot" />}
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-notifications">
                <div className="empty-icon"><Icon name="bell" size={25} /></div>
                <h3>{t.noNotifications}</h3>
                <p>{t.noNotificationsHelp}</p>
              </div>
            )}
          </section>
        </div>
      )}
    </main>
  );
}

export default App;
