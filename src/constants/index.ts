export const THEMES = {
  london:    { id:"london",    emoji:"🏴󠁧󠁢󠁥󠁮󠁧󠁿", label:{en:"London",   ar:"لندن"},     bg:"#080810", surface:"#10101e", card:"#181828", border:"#28284a", primary:"#e63946", accent:"#457b9d", text:"#edf2f4", muted:"#6e7a8a", glow:"rgba(230,57,70,0.2)",  df:"Oswald",    bf:"Barlow" },
  madrid:    { id:"madrid",    emoji:"🇪🇸", label:{en:"Madrid",   ar:"مدريد"},    bg:"#07070f", surface:"#0f0f1c", card:"#171728", border:"#242440", primary:"#f0c040", accent:"#7b6fdb", text:"#f5f0e8", muted:"#8080a8", glow:"rgba(240,192,64,0.2)",  df:"Bebas Neue",bf:"Nunito" },
  paris:     { id:"paris",     emoji:"🗼", label:{en:"Paris",    ar:"باريس"},    bg:"#050510", surface:"#0b0b18", card:"#121224", border:"#1e1e38", primary:"#00b4d8", accent:"#e63946", text:"#e8eaf4", muted:"#607090", glow:"rgba(0,180,216,0.2)",   df:"Exo 2",     bf:"Source Sans 3" },
  dubai:     { id:"dubai",     emoji:"🌆", label:{en:"Dubai",    ar:"دبي"},      bg:"#070908", surface:"#0e110a", card:"#15180e", border:"#22271a", primary:"#c9a84c", accent:"#2d6a4f", text:"#ece8d8", muted:"#888860", glow:"rgba(201,168,76,0.2)",  df:"Cairo",     bf:"Cairo" },
  barcelona: { id:"barcelona", emoji:"🔵", label:{en:"Barcelona",ar:"برشلونة"},  bg:"#050810", surface:"#0c1018", card:"#121825", border:"#1d2535", primary:"#a50044", accent:"#004d98", text:"#e8ecf5", muted:"#607090", glow:"rgba(165,0,68,0.2)",   df:"Teko",      bf:"Karla" },
};

export const FONTS = [
  { id:"oswald",  name:"Oswald / Barlow",       df:"Oswald",     bf:"Barlow" },
  { id:"bebas",   name:"Bebas / Nunito",         df:"Bebas Neue", bf:"Nunito" },
  { id:"cairo",   name:"Cairo (Arabic)",         df:"Cairo",      bf:"Cairo" },
  { id:"teko",    name:"Teko / Karla",           df:"Teko",       bf:"Karla" },
  { id:"exo",     name:"Exo 2 / Source Sans",   df:"Exo 2",      bf:"Source Sans 3" },
];

export const L = {
  en:{dir:"ltr",  nav:{home:"Home",players:"Players",league:"League",dashboard:"Dashboard"},
      home:{title:"Live Scores",subtitle:"Today's Matches",noMatches:"No matches found",apiNote:"Enter your free API key from football-data.org to load real matches"},
      match:{live:"LIVE",ft:"FT",ht:"HT",ns:"Soon",pg:"Postponed",goals:"Goals",assists:"Assists",events:"Match Events",stats:"Statistics",min:"'",vs:"vs",back:"← Back",loading:"Fetching live data…",scorers:"Top Scorers"},
      player:{title:"Top Scorers",goals:"Goals",assists:"Assists",appearances:"Apps"},
      league:{title:"Standings",p:"P",w:"W",d:"D",l:"L",gd:"GD",pts:"Pts"},
      dash:{title:"Dashboard",sub:"Customize your experience",cityTheme:"City Theme",fontStyle:"Font Style",language:"Language",apiKey:"API Key (football-data.org)",active:"Active",save:"Save",keyNote:"Get a free key at football-data.org — 100 requests/month"},
      common:{loading:"Loading…",error:"Failed to load",retry:"Retry",noData:"No data available"}},
  ar:{dir:"rtl",  nav:{home:"الرئيسية",players:"اللاعبون",league:"الدوري",dashboard:"لوحة التحكم"},
      home:{title:"النتائج المباشرة",subtitle:"مباريات اليوم",noMatches:"لا توجد مباريات",apiNote:"أدخل مفتاح API المجاني من football-data.org لتحميل المباريات الحقيقية"},
      match:{live:"مباشر",ft:"انتهت",ht:"استراحة",ns:"قريباً",pg:"مؤجلة",goals:"أهداف",assists:"تمريرات",events:"أحداث المباراة",stats:"إحصائيات",min:"د",vs:"ضد",back:"→ رجوع",loading:"جارٍ التحميل…",scorers:"هدافون"},
      player:{title:"هدافون",goals:"نقاط",assists:"اصابات",appearances:"مباريات"},
      league:{title:"ترتيب الدوري",p:"م",w:"ف",d:"ت",l:"خ",gd:"فا",pts:"نقاط"},
      dash:{title:"لوحة التحكم",sub:"خصّص تجربتك",cityTheme:"ثيم المدينة",fontStyle:"نوع الخط",language:"اللغة",apiKey:"مفتاح API",active:"نشط",save:"حفظ",keyNote:"احصل على مفتاح مجاني من football-data.org"},
      common:{loading:"جارٍ التحميل…",error:"فشل التحميل",retry:"إعادة",noData:"لا توجد بيانات"}},
};

export const LEAGUES = [
  { id: "PL",  code:"PL",  name:{en:"Premier League", ar:"الدوري الإنجليزي"}, flag:"🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
  { id: "PD",  code:"PD",  name:{en:"La Liga",         ar:"الليغا"},           flag:"🇪🇸" },
  { id: "SA",  code:"SA",  name:{en:"Serie A",         ar:"سيري أ"},           flag:"🇮🇹" },
  { id: "BL1", code:"BL1", name:{en:"Bundesliga",      ar:"البوندسليغا"},      flag:"🇩🇪" },
  { id: "FL1", code:"FL1", name:{en:"Ligue 1",         ar:"ليغ 1"},            flag:"🇫🇷" },
  { id: "CL",  code:"CL",  name:{en:"Champions League",ar:"دوري الأبطال"},     flag:"🏆" },
];

export type Theme = typeof THEMES['london'];
export type Locale = typeof L['en'];
export type Language = 'en' | 'ar';

export interface Team {
  id: number;
  name: string;
  crest?: string;
  shortName?: string;
}

export interface Match {
  id: number;
  utcDate: string;
  status: 'TIMED' | 'LIVE' | 'IN_PLAY' | 'PAUSED' | 'FINISHED' | 'SUSPENDED' | 'POSTPONED' | 'CANCELLED';
  minute?: number | null;
  injuryTime?: number | null;
  score: {
    winner: 'HOME' | 'AWAY' | 'DRAW' | null;
    duration: 'REGULAR' | 'EXTRA_TIME' | 'PENALTY_SHOOTOUT';
    fullTime: {
      home: number | null;
      away: number | null;
    };
    halfTime: {
      home: number | null;
      away: number | null;
    };
  };
  homeTeam: Team;
  awayTeam: Team;
  competition: {
    id: number;
    name: string;
    code: string;
    type: string;
    emblem?: string;
  };
  season?: {
    id: number;
    startDate: string;
    endDate: string;
    currentMatchday?: number;
  };
  lastUpdated?: string;
  events?: unknown[];
  lineups?: unknown[];
}

export interface StandingRow {
  position: number;
  team: Team;
  playedGames: number;
  form?: string;
  won: number;
  draw: number;
  lost: number;
  points: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
}

export interface Scorer {
  player: {
    id: number;
    name: string;
    firstName?: string;
    lastName?: string;
    dateOfBirth?: string;
    nationality?: string;
    shirtNumber?: number;
    position?: string;
  };
  team: {
    id: number;
    name: string;
    crest?: string;
  };
  numberOfGoals: number;
  numberOfAssists?: number | null;
  playedMatches?: number;
}
