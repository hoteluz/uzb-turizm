// ==========================================
// 1. SUPABASE БИЛАН УЛАНИШ
// ==========================================
const SUPABASE_URL = "https://nchyiwcdzgxbohnkicuw.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_NhjBD02WGhl0t_7XTNTN3Q_ZkWIvtQL";

const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ==========================================
// 2. 3 ТИЛЛИК ЛУҒАТ (UZ / RU / EN)
// ==========================================
const TRANSLATIONS = {
  uz: {
    brand: "O'zbekiston Sayohat",
    heroTitle: "Ўзбекистоннинг энг сара дам олиш масканлари",
    heroSub: "100% админ текширган меҳмонхона, дача ва санаторийлар",
    searchPlaceholder: "Номи ёки шаҳарни ёзинг...",
    allRegions: "Барча вилоятлар",
    allCities: "Барча шаҳар/туманлар",
    allCategories: "Барча турлар",
    priceFrom: "Нархи: дан",
    priceTo: "гача",
    btnSearch: "Қидириш",
    topBadge: "TOP • ТАВСИЯ",
    verifiedBadge: "✓ Админ текширган",
    perNight: "/ сутка",
    services: "Хизмат турлари",
    videoReview: "Видео обзор (2 мин)",
    reviewsTitle: "Меҳмонлар изоҳлари ва баҳоси",
    writeReview: "Изоҳ қолдириш",
    yourName: "Исмингиз",
    yourComment: "Таассуротларингизни ёзинг...",
    sendReview: "Юбориш",
    callOwner: "Боғланиш / Брон қилиш",
    noResults: "Ҳозирча бу фильтр бўйича маскан топилмади."
  },
  ru: {
    brand: "O'zbekiston Sayohat",
    heroTitle: "Лучшие места отдыха Узбекистана",
    heroSub: "100% проверенные админом отели, дачи и санатории",
    searchPlaceholder: "Название или город...",
    allRegions: "Все области",
    allCities: "Все города/районы",
    allCategories: "Все категории",
    priceFrom: "Цена: от",
    priceTo: "до",
    btnSearch: "Найти",
    topBadge: "TOP • РЕКОМЕНДУЕМ",
    verifiedBadge: "✓ Проверено админом",
    perNight: "/ сутки",
    services: "Услуги и удобства",
    videoReview: "Видеообзор (2 мин)",
    reviewsTitle: "Отзывы и оценки гостей",
    writeReview: "Оставить отзыв",
    yourName: "Ваше имя",
    yourComment: "Напишите ваш отзыв...",
    sendReview: "Отправить",
    callOwner: "Связаться / Бронь",
    noResults: "По вашему запросу ничего не найдено."
  },
  en: {
    brand: "Uzbekistan Travel",
    heroTitle: "Best Resorts & Hotels of Uzbekistan",
    heroSub: "100% admin-verified hotels, villas & resorts",
    searchPlaceholder: "Search by name or city...",
    allRegions: "All Regions",
    allCities: "All Cities/Districts",
    allCategories: "All Categories",
    priceFrom: "Price: from",
    priceTo: "to",
    btnSearch: "Search",
    topBadge: "TOP • FEATURED",
    verifiedBadge: "✓ Admin Verified",
    perNight: "/ night",
    services: "Amenities & Services",
    videoReview: "Video Tour (2 min)",
    reviewsTitle: "Guest Reviews & Ratings",
    writeReview: "Write a Review",
    yourName: "Your Name",
    yourComment: "Share your experience...",
    sendReview: "Submit",
    callOwner: "Contact / Book Now",
    noResults: "No places found matching your filters."
  }
};

// ==========================================
// 3. ХИЗМАТ ТУРЛАРИ (ИКОНКА + 3 ТИЛДА)
// ==========================================
const AMENITIES_LIST = [
  { id: "wifi", icon: "📶", uz: "Бепул Wi-Fi", ru: "Бесплатный Wi-Fi", en: "Free Wi-Fi" },
  { id: "pool", icon: "🏊", uz: "Бассейн", ru: "Бассейн", en: "Swimming Pool" },
  { id: "heated_pool", icon: "♨️", uz: "Иситиладиган бассейн", ru: "Подогреваемый бассейн", en: "Heated Pool" },
  { id: "halal", icon: "☪️", uz: "Ҳалол овқатланиш", ru: "Халяль питание", en: "Halal Food" },
  { id: "breakfast", icon: "🥐", uz: "Нонушта киради", ru: "Завтрак включен", en: "Breakfast Included" },
  { id: "family", icon: "👨‍👩‍👧‍👦", uz: "Фақат оилаларга", ru: "Только для семей", en: "Family Only" },
  { id: "ac", icon: "❄️", uz: "Кондиционер", ru: "Кондиционер", en: "Air Conditioning" },
  { id: "parking", icon: "🚗", uz: "Автотураргоҳ", ru: "Парковка", en: "Free Parking" },
  { id: "emehmon", icon: "🛂", uz: "E-mehmon (Регистрация)", ru: "E-mehmon (Регистрация)", en: "E-mehmon Registration" },
  { id: "mountain", icon: "🏔️", uz: "Тоғ манзараси", ru: "Вид на горы", en: "Mountain View" },
  { id: "transfer", icon: "🚐", uz: "Трансфер хизмати", ru: "Трансфер", en: "Airport Transfer" },
  { id: "sauna", icon: "🧖", uz: "Сауна / Ҳаммом", ru: "Сауна / Хаммам", en: "Sauna / Hammam" }
];

// ==========================================
// 4. ЎЗБЕКИСТОН ВИЛОЯТ, ШАҲАР ВА ТУМАНЛАРИ
// ==========================================
const UZB_LOCATIONS = [
  {
    id: "tashkent_city",
    uz: "Тошкент шаҳри", ru: "г. Ташкент", en: "Tashkent City",
    cities: [
      { id: "yunusobod", uz: "Юнусобод тумани", ru: "Юнусабадский р-н", en: "Yunusabad District" },
      { id: "chilonzor", uz: "Чилонзор тумани", ru: "Чиланзарский р-н", en: "Chilanzar District" },
      { id: "mirzo_ulugbek", uz: "Мирзо Улуғбек тумани", ru: "Мирзо-Улугбекский р-н", en: "Mirzo Ulugbek District" },
      { id: "shayxontohur", uz: "Шайхонтоҳур тумани", ru: "Шайхантахурский р-н", en: "Shaykhontohur District" }
    ]
  },
  {
    id: "tashkent_reg",
    uz: "Тошкент вилояти", ru: "Ташкентская область", en: "Tashkent Region",
    cities: [
      { id: "bostonliq", uz: "Бўстонлиқ (Чорвоқ/Чимён)", ru: "Бостанлык (Чарвак/Чимган)", en: "Bostanlyk (Charvak/Chimgan)" },
      { id: "oqtosh", uz: "Оқтош", ru: "Акташ", en: "Aktash" },
      { id: "parkent", uz: "Паркент (Сўқоқ)", ru: "Паркент (Сукок)", en: "Parkent (Sukok)" }
    ]
  },
  {
    id: "samarkand",
    uz: "Самарқанд вилояти", ru: "Самаркандская область", en: "Samarkand Region",
    cities: [
      { id: "samarkand_city", uz: "Самарқанд шаҳри", ru: "г. Самарканд", en: "Samarkand City" },
      { id: "urgut", uz: "Ургут тумани", ru: "Ургутский р-н", en: "Urgut District" }
    ]
  },
  {
    id: "bukhara",
    uz: "Бухоро вилояти", ru: "Бухарская область", en: "Bukhara Region",
    cities: [
      { id: "bukhara_city", uz: "Бухоро шаҳри", ru: "г. Бухара", en: "Bukhara City" },
      { id: "gijduvon", uz: "Ғиждувон тумани", ru: "Гиждуванский р-н", en: "Gijduvan District" }
    ]
  },
  {
    id: "khorezm",
    uz: "Хоразм вилояти", ru: "Хорезмская область", en: "Khorezm Region",
    cities: [
      { id: "khiva", uz: "Хива шаҳри", ru: "г. Хива", en: "Khiva City" },
      { id: "urgench", uz: "Урганч шаҳри", ru: "г. Урганч", en: "Urgench City" }
    ]
  },
  {
    id: "jizzakh",
    uz: "Жиззах вилояти", ru: "Джизакская область", en: "Jizzakh Region",
    cities: [
      { id: "zomin", uz: "Зомин тумани", ru: "Зааминский р-н", en: "Zaamin District" },
      { id: "jizzakh_city", uz: "Жиззах шаҳри", ru: "г. Джизак", en: "Jizzakh City" }
    ]
  },
  {
    id: "fergana",
    uz: "Фарғона вилояти", ru: "Ферганская область", en: "Fergana Region",
    cities: [
      { id: "fergana_city", uz: "Фарғона шаҳри", ru: "г. Фергана", en: "Fergana City" },
      { id: "shohimardon", uz: "Шоҳимардон / Водил", ru: "Шахимардан / Вуадиль", en: "Shakhimardan / Vuadil" }
    ]
  },
  {
    id: "qashqadaryo",
    uz: "Қашқадарё вилояти", ru: "Кашкадарьинская область", en: "Kashkadarya Region",
    cities: [
      { id: "shahrisabz", uz: "Шаҳрисабз шаҳри", ru: "г. Шахрисабз", en: "Shakhrisabz City" },
      { id: "qarshi", uz: "Қарши шаҳри", ru: "г. Карши", en: "Karshi City" }
    ]
  }
];
