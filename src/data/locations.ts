export interface Song {
  id: string;
  name: string;
  artist: string;
  year: number;
  album?: string;
}

export interface Location {
  id: string;
  name: string;
  nameEn: string;
  lat: number;
  lng: number;
  country: string;
  city: string;
  description: string;
  cover: string;
  songs: Song[];
  checkinCount: number;
  isHot?: boolean;
}

export const LOCATIONS: Location[] = [
  {
    id: "victoria-harbour",
    name: "维多利亚港",
    nameEn: "Victoria Harbour",
    lat: 22.2855,
    lng: 114.1577,
    country: "中国香港",
    city: "香港",
    description: "维多利亚港是香港的标志性地标，夜晚的夜景如梦如幻。陈奕迅无数首歌曲都承载着这片海湾的记忆，是所有香港故事的起点。",
    cover: "https://images.unsplash.com/photo-1536599018102-9f803c140fc1?w=800&q=80",
    songs: [
      { id: "hk-story", name: "香港地", artist: "陈奕迅", year: 2004 },
      { id: "next-year-today", name: "明年今日", artist: "陈奕迅", year: 2003 },
    ],
    checkinCount: 1842,
    isHot: true,
  },
  {
    id: "causeway-bay",
    name: "铜锣湾",
    nameEn: "Causeway Bay",
    lat: 22.2810,
    lng: 114.1837,
    country: "中国香港",
    city: "香港",
    description: "铜锣湾是香港最繁华的购物区之一，川流不息的人群中，每个人都骑着属于自己故事的单车，匆匆驶过。",
    cover: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    songs: [
      { id: "danche", name: "单车", artist: "陈奕迅", year: 2005, album: "U87" },
    ],
    checkinCount: 967,
    isHot: true,
  },
  {
    id: "tsim-sha-tsui",
    name: "尖沙咀",
    nameEn: "Tsim Sha Tsui",
    lat: 22.2988,
    lng: 114.1722,
    country: "中国香港",
    city: "香港",
    description: "尖沙咀海滨长廊是观赏维多利亚港最佳地点之一，无数情侣在此见证过爱情的开始与结束。",
    cover: "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?w=800&q=80",
    songs: [
      { id: "ten-years", name: "十年", artist: "陈奕迅", year: 2003 },
      { id: "fuwua", name: "浮夸", artist: "陈奕迅", year: 2005 },
    ],
    checkinCount: 1203,
    isHot: true,
  },
  {
    id: "central-hk",
    name: "中环",
    nameEn: "Central",
    lat: 22.2819,
    lng: 114.1580,
    country: "中国香港",
    city: "香港",
    description: "中环是香港的心脏，也是无数打工人梦想与现实交汇的地方。《富士山下》的前奏在这里最有共鸣。",
    cover: "https://images.unsplash.com/photo-1572960783399-c06e6af5c012?w=800&q=80",
    songs: [
      { id: "fuji-mountain", name: "富士山下", artist: "陈奕迅", year: 2006 },
    ],
    checkinCount: 734,
  },
  {
    id: "mong-kok",
    name: "旺角",
    nameEn: "Mong Kok",
    lat: 22.3193,
    lng: 114.1694,
    country: "中国香港",
    city: "香港",
    description: "旺角的霓虹灯和嘈杂市井，是香港最真实的烟火气。在这里感受《葡萄成熟时》里的那种热闹与孤独。",
    cover: "https://images.unsplash.com/photo-1564502911-3dcbf56e7b83?w=800&q=80",
    songs: [
      { id: "grape", name: "葡萄成熟时", artist: "陈奕迅", year: 2000 },
    ],
    checkinCount: 612,
  },
  {
    id: "victoria-peak",
    name: "太平山顶",
    nameEn: "The Peak",
    lat: 22.2756,
    lng: 114.1455,
    country: "中国香港",
    city: "香港",
    description: "站在太平山顶俯瞰整个香港，城市的喧嚣在这里化为宁静。无论爱过多少人，故事都从山顶开始。",
    cover: "https://images.unsplash.com/photo-1517030330234-94c4fb948ebc?w=800&q=80",
    songs: [
      { id: "next-year-today", name: "明年今日", artist: "陈奕迅", year: 2003 },
    ],
    checkinCount: 889,
    isHot: true,
  },
  {
    id: "mt-fuji",
    name: "富士山",
    nameEn: "Mt. Fuji",
    lat: 35.3606,
    lng: 138.7274,
    country: "日本",
    city: "静冈/山梨",
    description: "富士山是无法占有的美丽象征。陈奕迅的《富士山下》以它比喻一段无法挽留的爱情——纵使再美，也只能远远凝望。",
    cover: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=800&q=80",
    songs: [
      { id: "fuji-mountain", name: "富士山下", artist: "陈奕迅", year: 2006, album: "What's Going On…?" },
    ],
    checkinCount: 2341,
    isHot: true,
  },
  {
    id: "tokyo-tower",
    name: "东京塔",
    nameEn: "Tokyo Tower",
    lat: 35.6586,
    lng: 139.7454,
    country: "日本",
    city: "东京",
    description: "东京塔的橙红色灯光映照着夜空，城市的喧嚣与孤独并存。在这里，每一首歌都变成了一个漂泊异乡的故事。",
    cover: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80",
    songs: [
      { id: "stranger", name: "陌生人", artist: "陈奕迅", year: 2004 },
    ],
    checkinCount: 1456,
    isHot: true,
  },
  {
    id: "shibuya",
    name: "涩谷",
    nameEn: "Shibuya",
    lat: 35.6598,
    lng: 139.7004,
    country: "日本",
    city: "东京",
    description: "涩谷十字路口是世界上最繁忙的路口之一，数以千计的人同时穿越，却彼此陌生。这里最适合感受《不要说话》。",
    cover: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80",
    songs: [
      { id: "dont-speak", name: "不要说话", artist: "陈奕迅", year: 2012 },
    ],
    checkinCount: 1089,
  },
  {
    id: "shinjuku",
    name: "新宿",
    nameEn: "Shinjuku",
    lat: 35.6896,
    lng: 139.6917,
    country: "日本",
    city: "东京",
    description: "新宿的夜晚热闹非凡，歌舞伎町的霓虹与居酒屋的温暖交织。在这里喝一杯，听《想听你》最合适。",
    cover: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=800&q=80",
    songs: [
      { id: "want-hear-you", name: "想听你", artist: "陈奕迅", year: 2010 },
    ],
    checkinCount: 643,
  },
  {
    id: "bund-shanghai",
    name: "上海外滩",
    nameEn: "The Bund",
    lat: 31.2397,
    lng: 121.4897,
    country: "中国大陆",
    city: "上海",
    description: "外滩的万国建筑群与对岸陆家嘴的现代摩天大楼形成强烈对比，就像《浮夸》里那种渴望被看见的矛盾心情。",
    cover: "https://images.unsplash.com/photo-1474181487882-5abf3f0ba6c2?w=800&q=80",
    songs: [
      { id: "fuwua", name: "浮夸", artist: "陈奕迅", year: 2005, album: "U87" },
      { id: "love-transfer", name: "爱情转移", artist: "陈奕迅", year: 2007 },
    ],
    checkinCount: 1567,
    isHot: true,
  },
  {
    id: "forbidden-city",
    name: "北京故宫",
    nameEn: "Forbidden City",
    lat: 39.9163,
    lng: 116.3972,
    country: "中国大陆",
    city: "北京",
    description: "故宫承载着数百年的沧桑历史。在朱红色的宫墙前，感受《时间的背后》里那种穿越时光的厚重感。",
    cover: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=800&q=80",
    songs: [
      { id: "behind-time", name: "时间的背后", artist: "陈奕迅", year: 2008 },
    ],
    checkinCount: 876,
  },
  {
    id: "canton-tower",
    name: "广州珠江",
    nameEn: "Pearl River Guangzhou",
    lat: 23.1167,
    lng: 113.3250,
    country: "中国大陆",
    city: "广州",
    description: "珠江两岸是广州最美的夜景，广州塔倒映在水中。粤语歌的故乡，每一首粤语歌都在这里有了根。",
    cover: "https://images.unsplash.com/photo-1592483657936-c4c0c7ccadfe?w=800&q=80",
    songs: [
      { id: "hk-story", name: "香港地", artist: "陈奕迅", year: 2004 },
    ],
    checkinCount: 521,
  },
  {
    id: "shenzhen-bay",
    name: "深圳湾",
    nameEn: "Shenzhen Bay",
    lat: 22.5091,
    lng: 113.9300,
    country: "中国大陆",
    city: "深圳",
    description: "深圳湾公园遥望香港，隔海相望的距离让人想起无数跨境的故事与思念。",
    cover: "https://images.unsplash.com/photo-1517197242929-e5de4de4ec95?w=800&q=80",
    songs: [
      { id: "last-love", name: "最后一次", artist: "陈奕迅", year: 2011 },
    ],
    checkinCount: 445,
  },
  {
    id: "eiffel-tower",
    name: "埃菲尔铁塔",
    nameEn: "Eiffel Tower",
    lat: 48.8584,
    lng: 2.2945,
    country: "法国",
    city: "巴黎",
    description: "巴黎是《爱情转移》里那个在异乡开始新生活的城市。铁塔下的塞纳河边，爱情转移，生命流转。",
    cover: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80",
    songs: [
      { id: "love-transfer", name: "爱情转移", artist: "陈奕迅", year: 2007, album: "认了吧" },
    ],
    checkinCount: 1987,
    isHot: true,
  },
  {
    id: "big-ben",
    name: "大本钟",
    nameEn: "Big Ben",
    lat: 51.5007,
    lng: -0.1246,
    country: "英国",
    city: "伦敦",
    description: "伦敦的钟声跨越时区响彻世界。在大本钟下驻足，感受时间的流逝与《时代巨轮》里那种无力阻挡的感动。",
    cover: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80",
    songs: [
      { id: "wheel-of-time", name: "时代巨轮", artist: "陈奕迅", year: 2012 },
    ],
    checkinCount: 1124,
  },
  {
    id: "times-square-ny",
    name: "纽约时代广场",
    nameEn: "Times Square",
    lat: 40.7580,
    lng: -73.9855,
    country: "美国",
    city: "纽约",
    description: "时代广场是世界的十字路口，无数梦想在此相遇又分离。《好久不见》里的那种久别重逢感，在这里最能体会。",
    cover: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80",
    songs: [
      { id: "long-time-no-see", name: "好久不见", artist: "陈奕迅", year: 2010 },
    ],
    checkinCount: 1654,
    isHot: true,
  },
  {
    id: "colosseum",
    name: "罗马斗兽场",
    nameEn: "Colosseum",
    lat: 41.8902,
    lng: 12.4922,
    country: "意大利",
    city: "罗马",
    description: "罗马斗兽场见证了两千年的人类故事。在这片废墟前，时间变得微不足道，一切得失都是过眼云烟。",
    cover: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=80",
    songs: [
      { id: "behind-time", name: "时间的背后", artist: "陈奕迅", year: 2008 },
    ],
    checkinCount: 934,
  },
  {
    id: "sydney-opera",
    name: "悉尼歌剧院",
    nameEn: "Sydney Opera House",
    lat: -33.8568,
    lng: 151.2153,
    country: "澳大利亚",
    city: "悉尼",
    description: "悉尼歌剧院是建筑与艺术的完美融合。在这里听一场音乐会，感受《music is life》的真谛。",
    cover: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=800&q=80",
    songs: [
      { id: "danche", name: "单车", artist: "陈奕迅", year: 2005 },
    ],
    checkinCount: 789,
  },
  {
    id: "santorini",
    name: "圣托里尼",
    nameEn: "Santorini",
    lat: 36.3932,
    lng: 25.4615,
    country: "希腊",
    city: "圣托里尼",
    description: "蓝白相间的圣托里尼是爱琴海上最浪漫的地方。《爱情转移》里说爱情需要转移，也许转移到这里才是最好的归宿。",
    cover: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80",
    songs: [
      { id: "love-transfer", name: "爱情转移", artist: "陈奕迅", year: 2007 },
    ],
    checkinCount: 1233,
    isHot: true,
  },
];

export const getLocationById = (id: string): Location | undefined =>
  LOCATIONS.find((l) => l.id === id);
