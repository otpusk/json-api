export const DEPARTURE_CITIES = [
    {
        "id":   1925,
        "name": "Белая Церковь",
        "rel":  "Белой Церкви",
    },
    {
        "id":   1934,
        "name": "Винница",
        "rel":  "Винницы",
    },
    {
        "id":   1874,
        "name": "Днепр",
        "rel":  "Днепра",
    },
    {
        "id":   1681,
        "name": "Долина",
        "rel":  "Долины",
    },
    {
        "id":   1964,
        "name": "Дубно",
        "rel":  "Дубно",
    },
    {
        "id":   2056,
        "name": "Житомир",
        "rel":  "Житомира",
    },
    {
        "id":   1875,
        "name": "Запорожье",
        "rel":  "Запорожья",
    },
    {
        "id":   1760,
        "name": "Ивано-Франковск",
        "rel":  "Ивано-Франковска",
    },
    {
        "id":   3275,
        "name": "Измаил",
        "rel":  "Измаила",
    },
    {
        "id":   3965,
        "name": "Калуш",
        "rel":  "Калуша",
    },
    {
        "id":   1395,
        "name": "Каменец-Подольский",
        "rel":  "Каменец-Подольского",
    },
    {
        "id":       1544,
        "name":     "Киев",
        "rel":      "Киева",
        "selected": true,
    },
    {
        "id":   1666,
        "name": "Коломыя",
        "rel":  "Коломыи",
    },
    {
        "id":   1847,
        "name": "Кременец",
        "rel":  "Кременца",
    },
    {
        "id":   1883,
        "name": "Кривой Рог",
        "rel":  "Кривого Рога",
    },
    {
        "id":   2024,
        "name": "Луцк",
        "rel":  "Луцка",
    },
    {
        "id":   1397,
        "name": "Львов",
        "rel":  "Львова",
    },
    {
        "id":   2166,
        "name": "Мелитополь",
        "rel":  "Мелитополя",
    },
    {
        "id":   1607,
        "name": "Мукачево",
        "rel":  "Мукачево",
    },
    {
        "id":   1963,
        "name": "Николаев",
        "rel":  "Николаева",
    },
    {
        "id":   1358,
        "name": "Одесса",
        "rel":  "Одессы",
    },
    {
        "id":   1952,
        "name": "Полтава",
        "rel":  "Полтавы",
    },
    {
        "id":   1981,
        "name": "Ровно",
        "rel":  "Ровно",
    },
    {
        "id":   2401,
        "name": "Стрый",
        "rel":  "Стрыя",
    },
    {
        "id":   1962,
        "name": "Сумы",
        "rel":  "Сум",
    },
    {
        "id":   1907,
        "name": "Тернополь",
        "rel":  "Тернополя",
    },
    {
        "id":   1398,
        "name": "Ужгород",
        "rel":  "Ужгорода",
    },
    {
        "id":   1698,
        "name": "Умань",
        "rel":  "Умани",
    },
    {
        "id":   1880,
        "name": "Харьков",
        "rel":  "Харькова",
    },
    {
        "id":   2012,
        "name": "Херсон",
        "rel":  "Херсона",
    },
    {
        "id":   2025,
        "name": "Хмельницкий",
        "rel":  "Хмельницкого",
    },
    {
        "id":   1708,
        "name": "Черновцы",
        "rel":  "Черновцов",
    },
    {
        "id":   1910,
        "name": "Чертков (Чортков)",
        "rel":  "Черткова",
    }
];

export const FOODS = [
    {
        code:  'ob',
        label: 'Без питания',
    },
    {
        code:  'bb',
        label: 'Завтрак',
    },
    {
        code:  'hb',
        label: 'Завтрак и ужин',
    },
    {
        code:  'fb',
        label: 'Полный пансион',
    },
    {
        code:  'ai',
        label: 'Все включено',
    },
    {
        code:  'uai',
        label: 'Ультра все включено',
    }
];

export const AVAILABILITY = [
    { code: 'yes', label: 'Есть' },
    { code: 'request', label: 'Запрос' },
    { code: 'no', label: 'Нет' }
];

export const HOTEL_CATEGORIES = [
    { value: 2, label: '2' },
    { value: 3, label: '3' },
    { value: 4, label: '4' },
    { value: 5, label: '5' }
];

export const HOTEL_CATEGORIES_MAP = Object.fromEntries(
    HOTEL_CATEGORIES.map((category) => [category.value, category])
);

export const TRANSPORTS = [
    {
        code:  'air',
        label: 'Авиаперелет',
    },
    {
        code:  'bus',
        label: 'Автобус',
    },
    {
        code:  'train',
        label: 'Поезд',
    },
    {
        code:  'trainbus',
        label: 'ЖД+Автобус',
    },
    {
        code:  'ship',
        label: 'Паром',
    },
    {
        code:  'no',
        label: 'Без транспорта',
    }
];

export const TRANSPORTS_MAP = Object.fromEntries(
    TRANSPORTS.map((transport) => [transport.code, transport])
);

export const CURRENCIES = [
    {
        code:   'uah',
        label:  'грн',
        symbol: '₴',
    },
    {
        code:   'usd',
        label:  '$',
        symbol: '$',
    },
    {
        code:   'eur',
        label:  '€',
        symbol: '€',
    },
    {
        code:   'mdl',
        label:  'лей',
        symbol: 'L',
    },
    {
        code:   'uzs',
        label:  'сум',
        symbol: 'сўм',
    },
    {
        code:   'azn',
        label:  'ман',
        symbol: '₼',
    },
    {
        code:   'kgs',
        label:  'с',
        symbol: 'с',
    },
    {
        code:   'kzt',
        label:  'тңг',
        symbol: '₸',
    },
    {
        code:   'tjs',
        label:  'с',
        symbol: 'с',
    },
    {
        code:   'pln',
        label:  'zł',
        symbol: 'zł',
    },
    {
        code:   'czk',
        label:  'kč',
        symbol: 'kč',
    },
    {
        code:   'huf',
        label:  'ft',
        symbol: 'ft',
    },
    {
        code:   'azn',
        label:  '₼',
        symbol: '₼',
    },
    {
        code:   'gel',
        label:  '₾',
        symbol: '₾',
    },
    {
        code:   'ron',
        label:  'lei',
        symbol: 'lei',
    }
];

export const CURRENCIES_MAP = Object.fromEntries(
    CURRENCIES.map((currency) => [currency.code, currency])
);

export const OPERATORS = [
    {
        id:     2,
        vendor: 'tztr',
        name:   'TEZ',
    },
    {
        id:     3,
        vendor: 'oasi',
        name:   'Oasis',
    },
    {
        id:     237,
        vendor: 'orbt',
        name:   'Orbita',
    },
    {
        id:     269,
        vendor: 'pega',
        name:   'Pegas',
    },
    {
        id:     358,
        vendor: 'sist',
        name:   'Siesta',
    },
    {
        id:     429,
        vendor: 'pion',
        name:   'Pilon',
    },
    {
        id:     520,
        vendor: 'tcc',
        name:   'TCC',
    },
    {
        id:     594,
        vendor: 'tui',
        name:   'TUI',
    },
    {
        id:     717,
        vendor: 'anex',
        name:   'Anextour',
    },
    {
        id:     759,
        vendor: 'alf',
        name:   'Alf',
    },
    {
        id:     856,
        vendor: 'mznd',
        name:   'Mouzenidis',
    },
    {
        id:     1416,
        vendor: 'corl',
        name:   'Coral',
    },
    {
        id:     1897,
        vendor: 'lbst',
        name:   'Lyubosvit',
    },
    {
        id:     2700,
        vendor: 'tpg',
        name:   'TPG',
    },
    {
        id:     2835,
        vendor: 'join',
        name:   'JoinUP!',
    },
    {
        id:     3019,
        vendor: 'adry',
        name:   'AdriaHit',
    },
    {
        id:     3021,
        vendor: 'koms',
        name:   'Kompas',
    },
    {
        id:     3066,
        vendor: 'kndg',
        name:   'Kandagar',
    },
    {
        id:     3237,
        vendor: 'zeus',
        name:   'Zeus',
    },
    {
        id:     3251,
        vendor: 'vilr',
        name:   'Vilar',
    },
    {
        id:     3266,
        vendor: 'tlid',
        name:   'Tour Leader',
    },
    {
        id:     3276,
        vendor: 'drem',
        name:   'DreamTravel',
    },
    {
        id:     3306,
        vendor: 'aris',
        name:   'Aristeya',
    },
    {
        id:     3311,
        vendor: 'snta',
        name:   'Sonata',
    },
    {
        id:     3316,
        vendor: 'west',
        name:   'West Travel',
    },
    {
        id:     3321,
        vendor: 'ugc',
        name:   'UGC',
    },
    {
        id:     3326,
        vendor: 'tgaw',
        name:   'Tour-Group',
    },
    {
        id:     3331,
        vendor: 'tui2',
        name:   'TUI',
    },
    {
        id:     3336,
        vendor: 'fira',
        name:   'Feeria',
    },
    {
        id:     3341,
        vendor: 'vedi',
        name:   'VediTour',
    },
    {
        id:     3342,
        vendor: 'cntr',
        name:   'Центр',
    },
    {
        id:     3344,
        vendor: 'alli',
        name:   'Альянс',
    },
    {
        id:     3345,
        vendor: 'albn',
        name:   'Albena Travel',
    },
    {
        id:     3346,
        vendor: 'indi',
        name:   'Indiana Travel',
    }
];

export const SERVICES = {
    BEACH:      'beach',
    CHILD:      'child',
    MAIN:       'main',
    RENOVATION: 'renovation',
    SPORT:      'sport',
};

export const TOUR_OPTIONS = {
    TRANSFER:                  'transfer',
    INSURANCE:                 'insurance',
    VISA:                      'visa',
    GALA_DINNER:               'gala',
    INFANT:                    'infant',
    TWIN:                      'twin',
    AVIA:                      'avia',
    COVID19:                   'covid19',
    TOURIST_TAX:               'touristax',
    LUGGAGE:                   'luggage',
    NO_LUGGAGE:                'noluggage',
    CROSS_TOUR:                'crosstour',
    MOLDOVA:                   'moldova',
    REQUIREMENT_GALA_DINNER:   'galaCompulsory',
    NEVER_LAND:                'neverland',
    LUGGAGE_REQUEST:           'luggagerequest',
    TRAIN_TRANSFER_TO_AIRPORT: 'trainAirportTransfer',
    TOP_CHARTER:               'topCharter',
    NOT_NEED_VISA:             'notNeedVisa',
    EXCURSION:                 'excursion',
    PRESTIGE:                  'prestige',
    ELSE:                      'else',
    NO_TRANSFER:               'notransfer',
    TRAVEL_INSURANCE:          'travelinsurance',
};
