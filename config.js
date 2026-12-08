const SUPABASE_URL = "https://nchyiwcdzgxbohnkicuw.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_NhjBD02WGhl0t_7XTNTN3Q_ZkWIvtQL";

const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Кириллдан Лотинга автоматик ўгиргич (Ўзбекча лотин учун)
function cyrToLat(text) {
  if (!text) return '';
  const map = {
    'А':'A','а':'a','Б':'B','б':'b','В':'V','в':'v','Г':'G','г':'g','Д':'D','д':'d',
    'Е':'Ye','е':'e','Ё':'Yo','ё':'yo','Ж':'J','ж':'j','З':'Z','з':'z','И':'I','и':'i',
    'Й':'Y','й':'y','К':'K','к':'k','Л':'L','л':'l','М':'M','м':'m','Н':'N','н':'n',
    'О':'O','о':'o','П':'P','п':'p','Р':'R','р':'r','С':'S','с':'s','Т':'T','т':'t',
    'У':'U','у':'u','Ф':'F','ф':'f','Х':'X','х':'x','Ц':'Ts','ц':'ts','Ч':'Ch','ч':'ch',
    'Ш':'Sh','ш':'sh','Ъ':"'",'ъ':"'",'Ь':'','ь':'','Э':'E','э':'e','Ю':'Yu','ю':'yu',
    'Я':'Ya','я':'ya','Ў':"O'",'ў':"o'",'Қ':'Q','қ':'q','Ғ':"G'",'ғ':"g'",'Ҳ':'H','ҳ':'h'
  };
  return text.split('').map(c => map[c] !== undefined ? map[c] : c).join('');
}

const TRANSLATIONS = {
  uz_cyr: {
    brand: "Hotel.uz",
    welcomeText: "Ўзбекистоннинг барча меҳмонхона, дача ва дам олиш масканлари web-иловасига хуш келибсиз!",
    searchPlaceholder: "Меҳмонхона ёки шаҳар номи...",
    filterBtn: "Фильтр",
    allRegions: "Барча вилоятлар (14 та)",
    allCities: "Барча шаҳар/туманлар",
    priceFrom: "Нархи: дан",
    priceTo: "гача",
    btnSearch: "Қидириш",
    applyFilter: "✓ Қўллаш",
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
  uz_lat: {
    brand: "Hotel.uz",
    welcomeText: "O'zbekistonning barcha mehmonxona, dacha va dam olish maskanlari web-ilovasiga xush kelibsiz!",
    searchPlaceholder: "Mehmonxona yoki shahar nomi...",
    filterBtn: "Filtr",
    allRegions: "Barcha viloyatlar (14 ta)",
    allCities: "Barcha shahar/tumanlar",
    priceFrom: "Narxi: dan",
    priceTo: "gacha",
    btnSearch: "Qidirish",
    applyFilter: "✓ Qo'llash",
    resetFilter: "Tozalash",
    historicTitle: "Tarixiy va mashhur manzillar",
    listingsTitle: "Dam olish maskanlari",
    favoritesTitle: "❤️ Sevimli maskanlarim",
    topBadge: "TOP • TAVSIYA",
    verifiedBadge: "✓ Tekshirilgan",
    perNight: "/ sutka",
    services: "Xizmat turlari",
    bookedDates: "Band qilingan kunlar",
    noBookedDates: "Hozircha barcha kunlar bo'sh",
    videoReview: "Video obzor (2 min)",
    reviewsTitle: "Mehmonlar izohlari va bahosi",
    writeReview: "Izoh qoldirish",
    yourName: "Ismingiz",
    yourComment: "Taassurotlaringizni yozing...",
    sendReview: "Yuborish",
    callOwner: "Bog'lanish / Bron",
    noResults: "Hozircha bu bo'limda maskanlar yo'q.",
    noFavs: "Sevimlilar ro'yxati bo'sh. Yoqqan maskandagi ❤️ tugmasini bosing!",
    navHome: "Asosiy",
    navSearch: "Filtr",
    navFav: "Sevimli",
    navPartner: "Hamkor",
    cat_all: "Hammasi",
    cat_hotel: "Mehmonxona",
    cat_dacha: "Dacha",
    cat_resort: "Tog' kurorti",
    cat_sanatorium: "Sanatoriy",
    cat_guesthouse: "Mehmon uyi"
  },
  ru: {
    brand: "Hotel.uz",
    welcomeText: "Добро пожаловать в веб-приложение всех отелей, дач и мест отдыха Узбекистана!",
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
    noResults: "Пока нет объектов в этом разделе.",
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
    brand: "Hotel.uz",
    welcomeText: "Welcome to the web-app of all hotels, villas, and resorts of Uzbekistan!",
    searchPlaceholder: "Hotel or city name...",
    filterBtn: "Filter",
    allRegions: "All Regions (14)",
    allCities: "All Cities/Districts",
    priceFrom: "Price: from",
    priceTo: "to",
    btnSearch: "Search",
    applyFilter: "✓ Apply",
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
    noResults: "No listings found in this section.",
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

function getLocLabel(obj, lang) {
  if (!obj) return '';
  if (lang === 'uz_lat') return cyrToLat(obj.uz);
  if (lang === 'uz_cyr') return obj.uz;
  return obj[lang] || obj.uz;
}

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

// ЎЗБЕКИСТОННИНГ БАРЧА 14 ТА ҲУДУДИ ВА БАРЧА ШАҲАР/ТУМАНЛАРИ
const UZB_LOCATIONS = [
  {
    id: "tashkent_city", uz: "Тошкент шаҳри", ru: "г. Ташкент", en: "Tashkent City",
    cities: [
      { id: "bektemir", uz: "Бектемир тумани", ru: "Бектемирский р-н", en: "Bektemir" },
      { id: "chilonzor", uz: "Чилонзор тумани", ru: "Чиланзарский р-н", en: "Chilanzar" },
      { id: "yashnobod", uz: "Яшнобод тумани", ru: "Яшнабадский р-н", en: "Yashnobod" },
      { id: "mirobod", uz: "Миробод тумани", ru: "Мирабадский р-н", en: "Mirobod" },
      { id: "mirzo_ulugbek", uz: "Мирзо Улуғбек тумани", ru: "Мирзо-Улугбекский р-н", en: "Mirzo Ulugbek" },
      { id: "sergeli", uz: "Сергели тумани", ru: "Сергелийский р-н", en: "Sergeli" },
      { id: "shayxontohur", uz: "Шайхонтоҳур тумани", ru: "Шайхантахурский р-н", en: "Shaykhontohur" },
      { id: "olmazor", uz: "Олмазор тумани", ru: "Алмазарский р-н", en: "Almazar" },
      { id: "uchtepa", uz: "Учтепа тумани", ru: "Учтепинский р-н", en: "Uchtepa" },
      { id: "yakkasaroy", uz: "Яккасарой тумани", ru: "Яккасарайский р-н", en: "Yakkasaray" },
      { id: "yunusobod", uz: "Юнусобод тумани", ru: "Юнусабадский р-н", en: "Yunusabad" },
      { id: "yangihayot", uz: "Янгиҳаёт тумани", ru: "Янгихаётский р-н", en: "Yangihayot" }
    ]
  },
  {
    id: "tashkent_reg", uz: "Тошкент вилояти", ru: "Ташкентская область", en: "Tashkent Region",
    cities: [
      { id: "nurafshon", uz: "Нурафшон шаҳри", ru: "г. Нурафшан", en: "Nurafshon" },
      { id: "angren", uz: "Ангрен шаҳри", ru: "г. Ангрен", en: "Angren" },
      { id: "olmaliq", uz: "Олмалиқ шаҳри", ru: "г. Алмалык", en: "Almalyk" },
      { id: "chirchiq", uz: "Чирчиқ шаҳри", ru: "г. Чирчик", en: "Chirchik" },
      { id: "bekobod_sh", uz: "Бекобод шаҳри", ru: "г. Бекабад", en: "Bekabad City" },
      { id: "ohangaron_sh", uz: "Оҳангарон шаҳри", ru: "г. Ахангаран", en: "Akhangaran City" },
      { id: "yangiyul_sh", uz: "Янгийўл шаҳри", ru: "г. Янгиюль", en: "Yangiyul City" },
      { id: "bostonliq", uz: "Бўстонлиқ (Чорвоқ/Чимён)", ru: "Бостанлык (Чарвак/Чимган)", en: "Bostanlyk (Charvak)" },
      { id: "parkent", uz: "Паркент (Сўқоқ)", ru: "Паркент (Сукок)", en: "Parkent (Sukok)" },
      { id: "oqqorgon", uz: "Оққўрғон тумани", ru: "Аккурганский р-н", en: "Akkurgan" },
      { id: "ohangaron_t", uz: "Оҳангарон тумани", ru: "Ахангаранский р-н", en: "Akhangaran" },
      { id: "bekobod_t", uz: "Бекобод тумани", ru: "Бекабадский р-н", en: "Bekabad" },
      { id: "boka", uz: "Бўка тумани", ru: "Букинский р-н", en: "Buka" },
      { id: "qibray", uz: "Қибрай тумани", ru: "Кибрайский р-н", en: "Kibray" },
      { id: "piskent", uz: "Пискент тумани", ru: "Пскентский р-н", en: "Pskent" },
      { id: "quyi_chirchiq", uz: "Қуйи Чирчиқ тумани", ru: "Куйичирчикский р-н", en: "Kuyichirchik" },
      { id: "orta_chirchiq", uz: "Ўрта Чирчиқ тумани", ru: "Уртачирчикский р-н", en: "Urtachirchik" },
      { id: "yuqori_chirchiq", uz: "Юқори Чирчиқ тумани", ru: "Юкоричирчикский р-н", en: "Yukorichirchik" },
      { id: "toshkent_t", uz: "Тошкент тумани", ru: "Ташкентский р-н", en: "Tashkent District" },
      { id: "zangiota", uz: "Зангиота тумани", ru: "Зангиатинский р-н", en: "Zangiata" },
      { id: "chinoz", uz: "Чиноз тумани", ru: "Чиназский р-н", en: "Chinaz" },
      { id: "yangiyul_t", uz: "Янгийўл тумани", ru: "Янгиюльский р-н", en: "Yangiyul" }
    ]
  },
  {
    id: "samarkand", uz: "Самарқанд вилояти", ru: "Самаркандская область", en: "Samarkand Region",
    cities: [
      { id: "samarkand_city", uz: "Самарқанд шаҳри", ru: "г. Самарканд", en: "Samarkand City" },
      { id: "kattakurgan_sh", uz: "Каттақўрғон шаҳри", ru: "г. Каттакурган", en: "Kattakurgan City" },
      { id: "bulungur", uz: "Булунғур тумани", ru: "Булунгурский р-н", en: "Bulungur" },
      { id: "ishtixon", uz: "Иштихон тумани", ru: "Иштыханский р-н", en: "Ishtikhon" },
      { id: "jomboy", uz: "Жомбой тумани", ru: "Джамбайский р-н", en: "Jambay" },
      { id: "kattakurgan_t", uz: "Каттақўрғон тумани", ru: "Каттакурганский р-н", en: "Kattakurgan" },
      { id: "qoshrabot", uz: "Қўшработ тумани", ru: "Кушрабадский р-н", en: "Koshrabat" },
      { id: "narpay", uz: "Нарпай тумани", ru: "Нарпайский р-н", en: "Narpay" },
      { id: "nurobod", uz: "Нуробод тумани", ru: "Нурабадский р-н", en: "Nurabad" },
      { id: "oqdaryo", uz: "Оқдарё тумани", ru: "Акдарьинский р-н", en: "Akdarya" },
      { id: "pastdargom", uz: "Пастдарғом тумани", ru: "Пастдаргомский р-н", en: "Pastdargom" },
      { id: "paxtachi", uz: "Пахтачи тумани", ru: "Пахтачийский р-н", en: "Pakhtachi" },
      { id: "payariq", uz: "Пайариқ тумани", ru: "Пайарыкский р-н", en: "Payariq" },
      { id: "samarkand_t", uz: "Самарқанд тумани", ru: "Самаркандский р-н", en: "Samarkand District" },
      { id: "toyloq", uz: "Тойлоқ тумани", ru: "Тайлакский р-н", en: "Taylak" },
      { id: "urgut", uz: "Ургут тумани", ru: "Ургутский р-н", en: "Urgut" }
    ]
  },
  {
    id: "bukhara", uz: "Бухоро вилояти", ru: "Бухарская область", en: "Bukhara Region",
    cities: [
      { id: "bukhara_city", uz: "Бухоро шаҳри", ru: "г. Бухара", en: "Bukhara City" },
      { id: "kagan_sh", uz: "Когон шаҳри", ru: "г. Каган", en: "Kagan City" },
      { id: "bukhara_t", uz: "Бухоро тумани", ru: "Бухарский р-н", en: "Bukhara District" },
      { id: "gijduvon", uz: "Ғиждувон тумани", ru: "Гиждуванский р-н", en: "Gijduvan" },
      { id: "jondor", uz: "Жондор тумани", ru: "Жондорский р-н", en: "Jondor" },
      { id: "kagan_t", uz: "Когон тумани", ru: "Каганский р-н", en: "Kagan" },
      { id: "qorakol", uz: "Қоракўл тумани", ru: "Каракульский р-н", en: "Karakul" },
      { id: "qorovulbozor", uz: "Қоровулбозор тумани", ru: "Караулбазарский р-н", en: "Karaulbazar" },
      { id: "olot", uz: "Олот тумани", ru: "Алатский р-н", en: "Alat" },
      { id: "peshku", uz: "Пешку тумани", ru: "Пешкунский р-н", en: "Peshku" },
      { id: "romitan", uz: "Ромитан тумани", ru: "Ромитанский р-н", en: "Romitan" },
      { id: "shofirkon", uz: "Шофиркон тумани", ru: "Шафирканский р-н", en: "Shafirkan" },
      { id: "vobkent", uz: "Вобкент тумани", ru: "Вабкентский р-н", en: "Vabkent" }
    ]
  },
  {
    id: "khorezm", uz: "Хоразм вилояти", ru: "Хорезмская область", en: "Khorezm Region",
    cities: [
      { id: "urgench_sh", uz: "Урганч шаҳри", ru: "г. Ургенч", en: "Urgench City" },
      { id: "khiva_sh", uz: "Хива шаҳри", ru: "г. Хива", en: "Khiva City" },
      { id: "bogot", uz: "Боғот тумани", ru: "Багатский р-н", en: "Bagat" },
      { id: "gurlan", uz: "Гурлан тумани", ru: "Гурленский р-н", en: "Gurlen" },
      { id: "xonqa", uz: "Хонқа тумани", ru: "Ханкинский р-н", en: "Khanka" },
      { id: "xazorasp", uz: "Ҳазорасп тумани", ru: "Хазараспский р-н", en: "Khazarasp" },
      { id: "khiva_t", uz: "Хива тумани", ru: "Хивинский р-н", en: "Khiva District" },
      { id: "qoshkopir", uz: "Қўшкўпир тумани", ru: "Кошкупырский р-н", en: "Koshkupyr" },
      { id: "shovot", uz: "Шовот тумани", ru: "Шаватский р-н", en: "Shavat" },
      { id: "tuproqqala", uz: "Тупроққалъа тумани", ru: "Тупраккалинский р-н", en: "Tuproqqala" },
      { id: "urgench_t", uz: "Урганч тумани", ru: "Ургенчский р-н", en: "Urgench District" },
      { id: "yangiariq", uz: "Янгиариқ тумани", ru: "Янгиарыкский р-н", en: "Yangiarik" },
      { id: "yangibozor", uz: "Янгибозор тумани", ru: "Янгибазарский р-н", en: "Yangibazar" }
    ]
  },
  {
    id: "andijan", uz: "Андижон вилояти", ru: "Андижанская область", en: "Andijan Region",
    cities: [
      { id: "andijan_sh", uz: "Андижон шаҳри", ru: "г. Андижан", en: "Andijan City" },
      { id: "xonobod_sh", uz: "Хонобод шаҳри", ru: "г. Ханабад", en: "Khanabad" },
      { id: "andijan_t", uz: "Андижон тумани", ru: "Андижанский р-н", en: "Andijan District" },
      { id: "asaka", uz: "Асака тумани", ru: "Асакинский р-н", en: "Asaka" },
      { id: "baliqchi", uz: "Балиқчи тумани", ru: "Балыкчинский р-н", en: "Balykchi" },
      { id: "boz", uz: "Бўстон тумани", ru: "Бустанский р-н", en: "Bustan" },
      { id: "buloqboshi", uz: "Булоқбоши тумани", ru: "Булакбашинский р-н", en: "Bulakbashi" },
      { id: "izboskan", uz: "Избоскан тумани", ru: "Избасканский р-н", en: "Izboskan" },
      { id: "jalaquduq", uz: "Жалақудуқ тумани", ru: "Джалакудукский р-н", en: "Jalakuduk" },
      { id: "xojaobod", uz: "Хўжаобод тумани", ru: "Ходжаабадский р-н", en: "Khojaabad" },
      { id: "qorgontepa", uz: "Қўрғонтепа тумани", ru: "Кургантепинский р-н", en: "Kurgantepa" },
      { id: "marhamat", uz: "Марҳамат тумани", ru: "Мархаматский р-н", en: "Marhamat" },
      { id: "oltinkol", uz: "Олтинкўл тумани", ru: "Алтынкульский р-н", en: "Altynkul" },
      { id: "paxtaobod", uz: "Пахтаобод тумани", ru: "Пахтаабадский р-н", en: "Pakhtaabad" },
      { id: "ulugnor", uz: "Улуғнор тумани", ru: "Улугнорский р-н", en: "Ulugnor" },
      { id: "shahrixon", uz: "Шаҳрихон тумани", ru: "Шахриханский р-н", en: "Shakhrikhan" }
    ]
  },
  {
    id: "fergana", uz: "Фарғона вилояти", ru: "Ферганская область", en: "Fergana Region",
    cities: [
      { id: "fergana_sh", uz: "Фарғона шаҳри", ru: "г. Фергана", en: "Fergana City" },
      { id: "kokand_sh", uz: "Қўқон шаҳри", ru: "г. Коканд", en: "Kokand" },
      { id: "margilan_sh", uz: "Марғилон шаҳри", ru: "г. Маргилан", en: "Margilan" },
      { id: "quvasoy_sh", uz: "Қувасой шаҳри", ru: "г. Кувасай", en: "Kuvasay" },
      { id: "bagdod", uz: "Бағдод тумани", ru: "Багдадский р-н", en: "Bagdad" },
      { id: "beshariq", uz: "Бешариқ тумани", ru: "Бешарыкский р-н", en: "Besharik" },
      { id: "buvayda", uz: "Бувайда тумани", ru: "Бувайдинский р-н", en: "Buvayda" },
      { id: "dangara", uz: "Данғара тумани", ru: "Дангаринский р-н", en: "Dangara" },
      { id: "fergana_t", uz: "Фарғона т. (Шоҳимардон/Водил)", ru: "Ферганский р-н (Шахимардан)", en: "Fergana (Shakhimardan)" },
      { id: "furqat", uz: "Фурқат тумани", ru: "Фуркатский р-н", en: "Furkat" },
      { id: "yozyovon", uz: "Ёзёвон тумани", ru: "Язъяванский р-н", en: "Yozyovon" },
      { id: "quva", uz: "Қува тумани", ru: "Кувинский р-н", en: "Kuva" },
      { id: "qoshtepa", uz: "Қўштепа тумани", ru: "Куштепинский р-н", en: "Kushtepa" },
      { id: "oltiariq", uz: "Олтиариқ тумани", ru: "Алтыарыкский р-н", en: "Altyarik" },
      { id: "rishton", uz: "Риштон тумани", ru: "Риштанский р-н", en: "Rishtan" },
      { id: "sox", uz: "Сўх тумани", ru: "Сохский р-н", en: "Sokh" },
      { id: "toshloq", uz: "Тошлоқ тумани", ru: "Ташлакский р-н", en: "Tashlak" },
      { id: "uchkoprik", uz: "Учкўприк тумани", ru: "Учкуприкский р-н", en: "Uchkuprik" },
      { id: "ozbekiston_t", uz: "Ўзбекистон тумани", ru: "Узбекистанский р-н", en: "Uzbekistan District" }
    ]
  },
  {
    id: "namangan", uz: "Наманган вилояти", ru: "Наманганская область", en: "Namangan Region",
    cities: [
      { id: "namangan_sh", uz: "Наманган шаҳри", ru: "г. Наманган", en: "Namangan City" },
      { id: "chortoq", uz: "Чортоқ тумани", ru: "Чартакский р-н", en: "Chartak" },
      { id: "chust", uz: "Чуст тумани", ru: "Чустский р-н", en: "Chust" },
      { id: "kosonsoy", uz: "Косонсой тумани", ru: "Касансайский р-н", en: "Kasansay" },
      { id: "mingbuloq", uz: "Мингбулоқ тумани", ru: "Мингбулакский р-н", en: "Mingbulak" },
      { id: "namangan_t", uz: "Наманган тумани", ru: "Наманганский р-н", en: "Namangan District" },
      { id: "norin", uz: "Норин тумани", ru: "Нарынский р-н", en: "Naryn" },
      { id: "pop", uz: "Поп тумани", ru: "Папский р-н", en: "Pap" },
      { id: "toraqorgon", uz: "Тўрақўрғон тумани", ru: "Туракурганский р-н", en: "Turakurgan" },
      { id: "uchqorgon", uz: "Учқўрғон тумани", ru: "Учкурганский р-н", en: "Uchkurgan" },
      { id: "uychi", uz: "Уйчи тумани", ru: "Уйчинский р-н", en: "Uychi" },
      { id: "yangiqorgon", uz: "Янгиқўрғон тумани", ru: "Янгикурганский р-н", en: "Yangikurgan" }
    ]
  },
  {
    id: "jizzakh", uz: "Жиззах вилояти", ru: "Джизакская область", en: "Jizzakh Region",
    cities: [
      { id: "jizzakh_sh", uz: "Жиззах шаҳри", ru: "г. Джизак", en: "Jizzakh City" },
      { id: "zomin", uz: "Зомин тумани", ru: "Зааминский р-н", en: "Zaamin" },
      { id: "forish", uz: "Фориш (Айдаркўл)", ru: "Фаришский р-н (Айдаркуль)", en: "Forish (Aydarkul)" },
      { id: "arnasoy", uz: "Арнасой тумани", ru: "Арнасайский р-н", en: "Arnasay" },
      { id: "baxmal", uz: "Бахмал тумани", ru: "Бахмальский р-н", en: "Bakhmal" },
      { id: "dostlik", uz: "Дўстлик тумани", ru: "Дустликский р-н", en: "Dustlik" },
      { id: "gallaorol", uz: "Ғаллаорол тумани", ru: "Галляаральский р-н", en: "Gallaorol" },
      { id: "mirzachol", uz: "Мирзачўл тумани", ru: "Мирзачульский р-н", en: "Mirzachul" },
      { id: "paxtakor", uz: "Пахтакор тумани", ru: "Пахтакорский р-н", en: "Pakhtakor" },
      { id: "yangiobod", uz: "Янгиобод тумани", ru: "Янгиабадский р-н", en: "Yangiabad" },
      { id: "zafarobod", uz: "Зафаробод тумани", ru: "Зафарабадский р-н", en: "Zafarabad" },
      { id: "zarbdor", uz: "Зарбдор тумани", ru: "Зарбдарский р-н", en: "Zarbdor" },
      { id: "sh_rashidov", uz: "Ш. Рашидов тумани", ru: "Ш. Рашидовский р-н", en: "Sh. Rashidov" }
    ]
  },
  {
    id: "sirdaryo", uz: "Сирдарё вилояти", ru: "Сырдарьинская область", en: "Syrdarya Region",
    cities: [
      { id: "guliston_sh", uz: "Гулистон шаҳри", ru: "г. Гулистан", en: "Gulistan City" },
      { id: "shirin_sh", uz: "Ширин шаҳри", ru: "г. Ширин", en: "Shirin" },
      { id: "yangiyer_sh", uz: "Янгиер шаҳри", ru: "г. Янгиер", en: "Yangiyer" },
      { id: "boyovut", uz: "Боёвут тумани", ru: "Баяутский р-н", en: "Bayaut" },
      { id: "guliston_t", uz: "Гулистон тумани", ru: "Гулистанский р-н", en: "Gulistan District" },
      { id: "mirzaobod", uz: "Мирзаобод тумани", ru: "Мирзаабадский р-н", en: "Mirzaabad" },
      { id: "oqoltin", uz: "Оқолтин тумани", ru: "Акалтынский р-н", en: "Akaltyn" },
      { id: "sayxunobod", uz: "Сайхунобод тумани", ru: "Сайхунабадский р-н", en: "Saykhunabad" },
      { id: "sardoba", uz: "Сардоба тумани", ru: "Сардобинский р-н", en: "Sardoba" },
      { id: "sirdaryo_t", uz: "Сирдарё тумани", ru: "Сырдарьинский р-н", en: "Syrdarya District" },
      { id: "xovos", uz: "Ховос тумани", ru: "Хавастский р-н", en: "Khavas" }
    ]
  },
  {
    id: "navoiy", uz: "Навоий вилояти", ru: "Навоийская область", en: "Navoi Region",
    cities: [
      { id: "navoiy_sh", uz: "Навоий шаҳри", ru: "г. Навои", en: "Navoi City" },
      { id: "zarafshon_sh", uz: "Зарафшон шаҳри", ru: "г. Зарафшан", en: "Zarafshan" },
      { id: "gozgon_sh", uz: "Ғозғон шаҳри", ru: "г. Газган", en: "Gazgan" },
      { id: "karmana", uz: "Кармана тумани", ru: "Карманинский р-н", en: "Karmana" },
      { id: "konimex", uz: "Конимех тумани", ru: "Канимехский р-н", en: "Kanimekh" },
      { id: "qiziltepa", uz: "Қизилтепа тумани", ru: "Кызылтепинский р-н", en: "Kyzyltepa" },
      { id: "navbahor", uz: "Навбаҳор тумани", ru: "Навбахорский р-н", en: "Navbakhor" },
      { id: "nurota", uz: "Нурота тумани", ru: "Нуратинский р-н", en: "Nurata" },
      { id: "tomdi", uz: "Томди тумани", ru: "Тамдынский р-н", en: "Tamdy" },
      { id: "uchquduq", uz: "Учқудуқ тумани", ru: "Учкудукский р-н", en: "Uchkuduk" },
      { id: "xatirchi", uz: "Хатирчи тумани", ru: "Хатырчинский р-н", en: "Khatyrchi" }
    ]
  },
  {
    id: "qashqadaryo", uz: "Қашқадарё вилояти", ru: "Кашкадарьинская область", en: "Kashkadarya Region",
    cities: [
      { id: "qarshi_sh", uz: "Қарши шаҳри", ru: "г. Карши", en: "Karshi City" },
      { id: "shahrisabz_sh", uz: "Шаҳрисабз шаҳри", ru: "г. Шахрисабз", en: "Shakhrisabz City" },
      { id: "chiroqchi", uz: "Чироқчи тумани", ru: "Чиракчинский р-н", en: "Chirakchi" },
      { id: "dehqonobod", uz: "Деҳқонобод тумани", ru: "Дехканабадский р-н", en: "Dekhkanabad" },
      { id: "guzor", uz: "Ғузор тумани", ru: "Гузарский р-н", en: "Guzar" },
      { id: "kasbi", uz: "Касби тумани", ru: "Касбийский р-н", en: "Kasbi" },
      { id: "kitob", uz: "Китоб тумани", ru: "Китабский р-н", en: "Kitab" },
      { id: "koson", uz: "Косон тумани", ru: "Касанский р-н", en: "Kasan" },
      { id: "kokdala", uz: "Кўкдала тумани", ru: "Кукдалинский р-н", en: "Kukdala" },
      { id: "mirishkor", uz: "Миришкор тумани", ru: "Миришкорский р-н", en: "Mirishkor" },
      { id: "muborak", uz: "Муборак тумани", ru: "Мубарекский р-н", en: "Mubarek" },
      { id: "nishon", uz: "Нишон тумани", ru: "Нишанский р-н", en: "Nishan" },
      { id: "qamashi", uz: "Қамаши тумани", ru: "Камашинский р-н", en: "Kamashi" },
      { id: "qarshi_t", uz: "Қарши тумани", ru: "Каршинский р-н", en: "Karshi District" },
      { id: "shahrisabz_t", uz: "Шаҳрисабз тумани", ru: "Шахрисабзский р-н", en: "Shakhrisabz District" },
      { id: "yakkabog", uz: "Яккабоғ тумани", ru: "Яккабагский р-н", en: "Yakkabag" }
    ]
  },
  {
    id: "surxondaryo", uz: "Сурхондарё вилояти", ru: "Сурхандарьинская область", en: "Surkhandarya Region",
    cities: [
      { id: "termez_sh", uz: "Термиз шаҳри", ru: "г. Термез", en: "Termez City" },
      { id: "angor", uz: "Ангор тумани", ru: "Ангорский р-н", en: "Angor" },
      { id: "bandixon", uz: "Бандихон тумани", ru: "Бандиханский р-н", en: "Bandikhan" },
      { id: "boysun", uz: "Бойсун тумани", ru: "Байсунский р-н", en: "Boysun" },
      { id: "denov", uz: "Денов тумани", ru: "Денауский р-н", en: "Denau" },
      { id: "jarqorgon", uz: "Жарқўрғон тумани", ru: "Джаркурганский р-н", en: "Jarkurgan" },
      { id: "qiziriq", uz: "Қизириқ тумани", ru: "Кизирикский р-н", en: "Kizirik" },
      { id: "qumqorgon", uz: "Қумқўрғон тумани", ru: "Кумкурганский р-н", en: "Kumkurgan" },
      { id: "muzrabot", uz: "Музработ тумани", ru: "Музрабадский р-н", en: "Muzrabat" },
      { id: "oltinsoy", uz: "Олтинсой тумани", ru: "Алтынсайский р-н", en: "Altynsay" },
      { id: "sariosiyo", uz: "Сариосиё (Сангардак)", ru: "Сариасийский р-н (Сангардак)", en: "Sariosiyo (Sangardak)" },
      { id: "termez_t", uz: "Термиз тумани", ru: "Термезский р-н", en: "Termez District" },
      { id: "uzun", uz: "Узун тумани", ru: "Узунский р-н", en: "Uzun" },
      { id: "sherobod", uz: "Шеробод тумани", ru: "Шерабадский р-н", en: "Sherabad" },
      { id: "shorchi", uz: "Шўрчи тумани", ru: "Шурчинский р-н", en: "Shurchi" }
    ]
  },
  {
    id: "karakalpakstan", uz: "Қорақалпоғистон Респ.", ru: "Респ. Каракалпакстан", en: "Karakalpakstan",
    cities: [
      { id: "nukus_sh", uz: "Нукус шаҳри", ru: "г. Нукус", en: "Nukus City" },
      { id: "amudaryo", uz: "Амударё тумани", ru: "Амударьинский р-н", en: "Amudarya" },
      { id: "beruniy", uz: "Беруний тумани", ru: "Берунийский р-н", en: "Beruni" },
      { id: "bozatov", uz: "Бўзатов тумани", ru: "Бозатауский р-н", en: "Bozatau" },
      { id: "chimboy", uz: "Чимбой тумани", ru: "Чимбайский р-н", en: "Chimbay" },
      { id: "ellikqala", uz: "Элликқалъа тумани", ru: "Элликкалинский р-н", en: "Ellikkala" },
      { id: "kegeyli", uz: "Кегейли тумани", ru: "Кегейлийский р-н", en: "Kegeyli" },
      { id: "qonlikol", uz: "Қонликўл тумани", ru: "Канлыкульский р-н", en: "Kanlikul" },
      { id: "qoraozak", uz: "Қораўзак тумани", ru: "Караузякский р-н", en: "Karauzyak" },
      { id: "qongirot", uz: "Қўнғирот тумани", ru: "Кунградский р-н", en: "Kungrad" },
      { id: "moynoq", uz: "Мўйноқ тумани", ru: "Муйнакский р-н", en: "Moynaq" },
      { id: "nukus_t", uz: "Нукус тумани", ru: "Нукусский р-н", en: "Nukus District" },
      { id: "shumanay", uz: "Шуманай тумани", ru: "Шуманайский р-н", en: "Shumanay" },
      { id: "taxtakopir", uz: "Тахтакўпир тумани", ru: "Тахтакупырский р-н", en: "Takhtakupyr" },
      { id: "taxiatosh", uz: "Тахиатош тумани", ru: "Тахиаташский р-н", en: "Takhiatash" },
      { id: "tortkol", uz: "Тўрткўл тумани", ru: "Турткульский р-н", en: "Turtkul" },
      { id: "xojayli", uz: "Хўжайли тумани", ru: "Ходжейлийский р-н", en: "Khojeyli" }
    ]
  }
];
