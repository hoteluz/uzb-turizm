const SUPABASE_URL = "https://nchyiwcdzgxbohnkicuw.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_NhjBD02WGhl0t_7XTNTN3Q_ZkWIvtQL";

const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const TRANSLATIONS = {
  uz: {
    brand: "O'zbekiston Sayohat",
    heroTitle: "Ўзбекистоннинг энг сара дам олиш масканлари",
    heroSub: "100% админ текширган меҳмонхона, дача ва санаторийлар",
    searchPlaceholder: "Меҳмонхона ёки шаҳар номи...",
    filterBtn: "Фильтр",
    allRegions: "Барча вилоятлар (14 та)",
    allCities: "Барча шаҳар/туманлар",
    priceFrom: "Нархи: дан",
    priceTo: "гача",
    btnSearch: "Қидириш",
    applyFilter: "✓ Фильтрни қўллаш",
    resetFilter: "Тозалаш",
    historicTitle: "Тарихий ва машҳур манзиллар",
    listingsTitle: "Дам олиш масканлари",
    favoritesTitle: "❤️ Севимли масканларим",
    topBadge: "TOP • ТАВСИЯ",
    verifiedBadge: "✓ Текширилган",
    perNight: "/ сутка",
    services: "Хизмат турлари",
    bookedDates: "Банд қилинган кунлар",
    noBookedDates: "Ҳозирча барча кунлар бўш",
    videoReview: "Видео обзор (2 мин)",
    reviewsTitle: "Меҳмонлар изоҳлари ва баҳоси",
    writeReview: "Изоҳ қолдириш",
    yourName: "Исмингиз",
    yourComment: "Таассуротларингизни ёзинг...",
    sendReview: "Юбориш",
    callOwner: "Боғланиш / Брон",
    noResults: "Ҳозирча бу бўлимда масканлар йўқ.",
    noFavs: "Севимлилар рўйхати бўш. Ёққан маскандаги ❤️ тугмасини босинг!",
    navHome: "Асосий",
    navSearch: "Фильтр",
    navFav: "Севимли",
    navPartner: "Ҳамкор",
    cat_all: "Ҳаммаси",
    cat_hotel: "Меҳмонхона",
    cat_dacha: "Дача",
    cat_resort: "Тоғ курорти",
    cat_sanatorium: "Санаторий",
    cat_guesthouse: "Меҳмон уйи"
  },
  ru: {
    brand: "O'zbekiston Sayohat",
    heroTitle: "Лучшие места отдыха Узбекистана",
    heroSub: "100% проверенные админом отели, дачи и санатории",
    searchPlaceholder: "Название или город...",
    filterBtn: "Фильтр",
    allRegions: "Все области (14)",
    allCities: "Все города/районы",
    priceFrom: "Цена: от",
    priceTo: "до",
    btnSearch: "Найти",
    applyFilter: "✓ Применить",
    resetFilter: "Сбросить",
    historicTitle: "Исторические и популярные места",
    listingsTitle: "Места отдыха",
    favoritesTitle: "❤️ Избранное",
    topBadge: "TOP • РЕКОМЕНДУЕМ",
    verifiedBadge: "✓ Проверено",
    perNight: "/ сутки",
    services: "Услуги и удобства",
    bookedDates: "Занятые даты",
    noBookedDates: "Пока все даты свободны",
    videoReview: "Видеообзор (2 мин)",
    reviewsTitle: "Отзывы и оценки гостей",
    writeReview: "Оставить отзыв",
    yourName: "Ваше имя",
    yourComment: "Напишите ваш отзыв...",
    sendReview: "Отправить",
    callOwner: "Связаться / Бронь",
    noResults: "По вашему запросу ничего не найдено.",
    noFavs: "В избранном пусто. Нажмите ❤️ на понравившемся месте!",
    navHome: "Главная",
    navSearch: "Фильтр",
    navFav: "Избранное",
    navPartner: "Партнёр",
    cat_all: "Все",
    cat_hotel: "Отели",
    cat_dacha: "Дачи",
    cat_resort: "Курорты",
    cat_sanatorium: "Санатории",
    cat_guesthouse: "Гостевые дома"
  },
  en: {
    brand: "Uzbekistan Travel",
    heroTitle: "Best Resorts & Hotels of Uzbekistan",
    heroSub: "100% admin-verified hotels, villas & resorts",
    searchPlaceholder: "Hotel or city name...",
    filterBtn: "Filter",
    allRegions: "All Regions (14)",
    allCities: "All Cities/Districts",
    priceFrom: "Price: from",
    priceTo: "to",
    btnSearch: "Search",
    applyFilter: "✓ Apply Filter",
    resetFilter: "Reset",
    historicTitle: "Historic & Popular Destinations",
    listingsTitle: "Resorts & Stays",
    favoritesTitle: "❤️ My Favorites",
    topBadge: "TOP • FEATURED",
    verifiedBadge: "✓ Verified",
    perNight: "/ night",
    services: "Amenities & Services",
    bookedDates: "Booked Dates",
    noBookedDates: "All dates currently available",
    videoReview: "Video Tour (2 min)",
    reviewsTitle: "Guest Reviews & Ratings",
    writeReview: "Write a Review",
    yourName: "Your Name",
    yourComment: "Share your experience...",
    sendReview: "Submit",
    callOwner: "Contact / Book",
    noResults: "No listings found matching your filters.",
    noFavs: "No favorites yet. Tap ❤️ on any place you like!",
    navHome: "Home",
    navSearch: "Filter",
    navFav: "Saved",
    navPartner: "Partner",
    cat_all: "All",
    cat_hotel: "Hotels",
    cat_dacha: "Villas",
    cat_resort: "Resorts",
    cat_sanatorium: "Sanatoriums",
    cat_guesthouse: "Guesthouses"
  }
};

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

const UZB_LOCATIONS = [
  {
    id: "tashkent_city", uz: "Тошкент шаҳри", ru: "г. Ташкент", en: "Tashkent City",
    cities: [
      { id: "yunusobod", uz: "Юнусобод тумани", ru: "Юнусабадский р-н", en: "Yunusabad" },
      { id: "chilonzor", uz: "Чилонзор тумани", ru: "Чиланзарский р-н", en: "Chilanzar" },
      { id: "mirzo_ulugbek", uz: "Мирзо Улуғбек тумани", ru: "Мирзо-Улугбекский р-н", en: "Mirzo Ulugbek" },
      { id: "shayxontohur", uz: "Шайхонтоҳур тумани", ru: "Шайхантахурский р-н", en: "Shaykhontohur" },
      { id: "yakkasaroy", uz: "Яккасарой тумани", ru: "Яккасарайский р-н", en: "Yakkasaray" },
      { id: "mirobod", uz: "Миробод тумани", ru: "Мирабадский р-н", en: "Mirobod" }
    ]
  },
  {
    id: "tashkent_reg", uz: "Тошкент вилояти", ru: "Ташкентская область", en: "Tashkent Region",
    cities: [
      { id: "bostonliq", uz: "Бўстонлиқ (Чорвоқ/Чимён)", ru: "Бостанлык (Чарвак/Чимган)", en: "Bostanlyk (Charvak)" },
      { id: "oqtosh", uz: "Оқтош", ru: "Акташ", en: "Aktash" },
      { id: "parkent", uz: "Паркент (Сўқоқ)", ru: "Паркент (Сукок)", en: "Parkent (Sukok)" },
      { id: "ohangaron", uz: "Оҳангарон / Ангрен", ru: "Ахангаран / Ангрен", en: "Angren" },
      { id: "chirchiq", uz: "Чирчиқ шаҳри", ru: "г. Чирчик", en: "Chirchik" }
    ]
  },
  {
    id: "samarkand", uz: "Самарқанд вилояти", ru: "Самаркандская область", en: "Samarkand Region",
    cities: [
      { id: "samarkand_city", uz: "Самарқанд шаҳри", ru: "г. Самарканд", en: "Samarkand City" },
      { id: "urgut", uz: "Ургут тумани", ru: "Ургутский р-н", en: "Urgut" },
      { id: "kattakurgan", uz: "Каттақўрғон", ru: "Каттакурган", en: "Kattakurgan" }
    ]
  },
  {
    id: "bukhara", uz: "Бухоро вилояти", ru: "Бухарская область", en: "Bukhara Region",
    cities: [
      { id: "bukhara_city", uz: "Бухоро шаҳри", ru: "г. Бухара", en: "Bukhara City" },
      { id: "gijduvon", uz: "Ғиждувон тумани", ru: "Гиждуванский р-н", en: "Gijduvan" },
      { id: "kagan", uz: "Когон шаҳри", ru: "г. Каган", en: "Kagan" }
    ]
  },
  {
    id: "khorezm", uz: "Хоразм вилояти", ru: "Хорезмская область", en: "Khorezm Region",
    cities: [
      { id: "khiva", uz: "Хива шаҳри", ru: "г. Хива", en: "Khiva City" },
      { id: "urgench", uz: "Урганч шаҳри", ru: "г. Урганч", en: "Urgench City" },
      { id: "xazorasp", uz: "Ҳазорасп", ru: "Хазарасп", en: "Khazarasp" }
    ]
  },
  {
    id: "andijan", uz: "Андижон вилояти", ru: "Андижанская область", en: "Andijan Region",
    cities: [
      { id: "andijan_city", uz: "Андижон шаҳри", ru: "г. Андижан", en: "Andijan City" },
      { id: "xonobod", uz: "Хонобод шаҳри", ru: "г. Ханабад", en: "Khanabad" },
      { id: "asaka", uz: "Асака тумани", ru: "Асакинский р-н", en: "Asaka" }
    ]
  },
  {
    id: "fergana", uz: "Фарғона вилояти", ru: "Ферганская область", en: "Fergana Region",
    cities: [
      { id: "fergana_city", uz: "Фарғона шаҳри", ru: "г. Фергана", en: "Fergana City" },
      { id: "kokand", uz: "Қўқон шаҳри", ru: "г. Коканд", en: "Kokand" },
      { id: "margilan", uz: "Марғилон шаҳри", ru: "г. Маргилан", en: "Margilan" },
      { id: "shohimardon", uz: "Шоҳимардон / Водил", ru: "Шахимардан / Вуадиль", en: "Shakhimardan" }
    ]
  },
  {
    id: "namangan", uz: "Наманган вилояти", ru: "Наманганская область", en: "Namangan Region",
    cities: [
      { id: "namangan_city", uz: "Наманган шаҳри", ru: "г. Наманган", en: "Namangan City" },
      { id: "chortoq", uz: "Чортоқ (Санаторий)", ru: "Чартак (Санаторий)", en: "Chartak" },
      { id: "chust", uz: "Чуст / Поп", ru: "Чуст / Пап", en: "Chust / Pap" }
    ]
  },
  {
    id: "jizzakh", uz: "Жиззах вилояти", ru: "Джизакская область", en: "Jizzakh Region",
    cities: [
      { id: "zomin", uz: "Зомин тумани", ru: "Зааминский р-н", en: "Zaamin" },
      { id: "jizzakh_city", uz: "Жиззах шаҳри", ru: "г. Джизак", en: "Jizzakh City" },
      { id: "forish", uz: "Фориш (Айдаркўл)", ru: "Фариш (Айдаркуль)", en: "Aydarkul" }
    ]
  },
  {
    id: "sirdaryo", uz: "Сирдарё вилояти", ru: "Сырдарьинская область", en: "Syrdarya Region",
    cities: [
      { id: "guliston", uz: "Гулистон шаҳри", ru: "г. Гулистан", en: "Gulistan" },
      { id: "yangiyer", uz: "Янгиер / Ширин", ru: "Янгиер / Ширин", en: "Yangiyer" }
    ]
  },
  {
    id: "navoiy", uz: "Навоий вилояти", ru: "Навоийская область", en: "Navoi Region",
    cities: [
      { id: "navoiy_city", uz: "Навоий шаҳри", ru: "г. Навои", en: "Navoi City" },
      { id: "nurota", uz: "Нурота (Чашма/Юрта)", ru: "Нурата", en: "Nurata" },
      { id: "zarafshon", uz: "Зарафшон", ru: "Зарафшан", en: "Zarafshan" }
    ]
  },
  {
    id: "qashqadaryo", uz: "Қашқадарё вилояти", ru: "Кашкадарьинская область", en: "Kashkadarya Region",
    cities: [
      { id: "shahrisabz", uz: "Шаҳрисабз шаҳри", ru: "г. Шахрисабз", en: "Shakhrisabz" },
      { id: "qarshi", uz: "Қарши шаҳри", ru: "г. Карши", en: "Karshi" },
      { id: "kitob", uz: "Китоб (Мингчинор)", ru: "Китаб", en: "Kitab" }
    ]
  },
  {
    id: "surxondaryo", uz: "Сурхондарё вилояти", ru: "Сурхандарьинская область", en: "Surkhandarya Region",
    cities: [
      { id: "termez", uz: "Термиз шаҳри", ru: "г. Термез", en: "Termez" },
      { id: "boysun", uz: "Бойсун тоғлари", ru: "Байсун", en: "Boysun" },
      { id: "sangardak", uz: "Сангардак (Сариосиё)", ru: "Сангардак", en: "Sangardak" }
    ]
  },
  {
    id: "karakalpakstan", uz: "Қорақалпоғистон Респ.", ru: "Респ. Каракалпакстан", en: "Karakalpakstan",
    cities: [
      { id: "nukus", uz: "Нукус шаҳри", ru: "г. Нукус", en: "Nukus" },
      { id: "moynoq", uz: "Мўйноқ (Орол)", ru: "Муйнак (Арал)", en: "Moynaq" },
      { id: "beruniy", uz: "Беруний / Тўрткўл", ru: "Беруни / Турткуль", en: "Beruni" }
    ]
  }
];
