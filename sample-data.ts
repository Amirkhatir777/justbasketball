export const liveGame = {
  home: { abbr: "PET", name: "پتروشیمی بندرامام", record: "۱۴ برد – ۳ باخت" },
  away: { abbr: "MEH", name: "مهرام تهران", record: "۱۱ برد – ۶ باخت" },
  homeScore: 89,
  awayScore: 86,
  status: "کوارتر ۴ · ۰۲:۱۸",
};

export const nbaMarquee = [
  { home: "LAL", away: "BOS", homeScore: 112, awayScore: 104, status: "FINAL" },
  { home: "DEN", away: "PHX", homeScore: 98, awayScore: 101, status: "FINAL" },
  { home: "GSW", away: "MIA", homeScore: null, awayScore: null, status: "21:30" },
  { home: "MIL", away: "NYK", homeScore: null, awayScore: null, status: "00:00" },
];

export const recentResults = [
  {
    status: "دیروز",
    tag: "پایان یافته",
    teamA: { name: "ذوب‌آهن اصفهان", score: 94, win: true },
    teamB: { name: "شیمیدر قم", score: 81, win: false },
  },
  {
    status: "دیروز",
    tag: "پایان یافته",
    teamA: { name: "شهرداری گرگان", score: 77, win: false },
    teamB: { name: "پالایش نفت آبادان", score: 85, win: true },
  },
  {
    status: "فردا",
    tag: "۱۸:۰۰",
    teamA: { name: "نفت آبادان", score: null, win: false },
    teamB: { name: "مهرام تهران", score: null, win: false },
  },
  {
    status: "فردا",
    tag: "۲۰:۳۰",
    teamA: { name: "پتروشیمی", score: null, win: false },
    teamB: { name: "ذوب‌آهن", score: null, win: false },
  },
];

export const standings = [
  { rank: 1, team: "پتروشیمی بندرامام", w: 14, l: 3, pts: 28, diff: "+89" },
  { rank: 2, team: "ذوب‌آهن اصفهان", w: 13, l: 4, pts: 26, diff: "+64" },
  { rank: 3, team: "مهرام تهران", w: 11, l: 6, pts: 22, diff: "+31" },
  { rank: 4, team: "پالایش نفت آبادان", w: 10, l: 7, pts: 20, diff: "+12" },
  { rank: 5, team: "شهرداری گرگان", w: 8, l: 9, pts: 16, diff: "-9" },
];

export const schedule = [
  { day: "پنجشنبه", date: "18", matchup: "نفت آبادان × مهرام تهران", time: "۱۸:۰۰" },
  { day: "پنجشنبه", date: "18", matchup: "پتروشیمی × ذوب‌آهن اصفهان", time: "۲۰:۳۰" },
  { day: "جمعه", date: "19", matchup: "شیمیدر قم × شهرداری گرگان", time: "۱۷:۰۰" },
];

export const newsIran = {
  feature: {
    tag: "تیم ملی",
    title: "اردوی تیم ملی بسکتبال ایران برای مرحله انتخابی جام جهانی آغاز شد",
    meta: "۲ ساعت پیش · نویسنده تحریریه",
  },
  side: [
    { icon: "🏆", tag: "لیگ برتر", title: "صدرنشینی پتروشیمی با هفتمین برد متوالی فصل", meta: "۵ ساعت پیش" },
    { icon: "🎙️", tag: "مصاحبه", title: "گفت‌وگو با سرمربی مهرام درباره نیم‌فصل دوم", meta: "دیروز" },
    { icon: "📋", tag: "نقل و انتقالات", title: "جزئیات جدیدترین انتقال قطعی فصل جاری", meta: "دیروز" },
  ],
};

export const newsNba = {
  feature: {
    tag: "NBA",
    title: "پیشتازی غرب در آستانه پلی‌آف؛ رقابت فشرده بر سر رتبه‌های پایانی",
    meta: "۸ ساعت پیش · نویسنده تحریریه",
  },
  side: [
    { icon: "🌍", tag: "NBA", title: "بررسی عملکرد مدعیان قهرمانی در هفته‌های پایانی فصل", meta: "۳ ساعت پیش" },
    { icon: "🏀", tag: "آنالیز", title: "چرا دفاع تیمی امسال تعیین‌کننده‌تر از همیشه شده است", meta: "۱۰ ساعت پیش" },
    { icon: "📰", tag: "خبر", title: "آخرین وضعیت مصدومیت ستاره‌های لیگ پیش از پلی‌آف", meta: "دیروز" },
  ],
};
