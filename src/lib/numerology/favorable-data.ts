export interface StrongPeriod {
  label: string;
  startMonth: number;
  startDay: number;
  endMonth: number;
  endDay: number;
}

export interface NumerologyFavorableData {
  weakMonths: number[];
  weakMonthsLabel: string;
  strongPeriods: StrongPeriod[];
  goodDates: number[];
  specialDates: number[];
  goodDays: number[];
  goodDaysLabel: string;
  goodYears: number[];
  favorableColors: string;
  stones: string;
  fasting: string;
  health: string;
  warningNote: string;
  strongNote: string;
}

const data: Record<number, NumerologyFavorableData> = {
  1: {
    weakMonths: [10, 11, 12],
    weakMonthsLabel: "October, November & December",
    strongPeriods: [
      { label: "Mar 21 – Apr 28", startMonth: 3, startDay: 21, endMonth: 4, endDay: 28 },
      { label: "Jul 10 – Aug 20", startMonth: 7, startDay: 10, endMonth: 8, endDay: 20 },
    ],
    goodDates: [1, 4, 10, 13, 19, 22, 28, 31],
    specialDates: [1, 19, 28],
    goodDays: [0, 1],
    goodDaysLabel: "Sunday & Monday",
    goodYears: [1, 10, 19, 28, 37, 46, 55, 64, 73, 82, 91],
    favorableColors: "Orange, yellow, golden yellow, copper, gold",
    stones: "Ruby, Garnet, Red Spinel",
    fasting: "Sunday",
    health: "Circulatory system, blood pressure, eyes. Use pearl and ruby remedies.",
    warningNote: "Caution period for Number 1. Avoid new investments, contracts, or major decisions. Guard your health and conserve energy.",
    strongNote: "Your power window is open. Excellent time to launch plans, sign contracts, and pursue bold ambitions.",
  },
  2: {
    weakMonths: [12, 1, 2],
    weakMonthsLabel: "December, January & February",
    strongPeriods: [
      { label: "Jun 20 – Jul 27", startMonth: 6, startDay: 20, endMonth: 7, endDay: 27 },
    ],
    goodDates: [1, 2, 4, 7, 10, 11, 13, 16, 19, 20, 22, 25, 29],
    specialDates: [2, 11, 20, 29],
    goodDays: [0, 1],
    goodDaysLabel: "Monday & Sunday",
    goodYears: [2, 11, 20, 29, 38, 47, 56, 65, 74, 83],
    favorableColors: "White, light green, blue, cream, or grape colors",
    stones: "Pearls, crystal, quartz, moonstone, agate, jade",
    fasting: "Mondays and Full Moon days",
    health: "Stress, heart/emotional sensitivity, weak digestion or immune system.",
    warningNote: "Sensitive phase for Number 2. Physiological and psychological pressures are heightened — rest, avoid confrontations, and protect your nervous system.",
    strongNote: "House of the Moon — your peak cycle. Channel energy into business, travel, and future planning.",
  },
  3: {
    weakMonths: [10, 11],
    weakMonthsLabel: "October & November",
    strongPeriods: [
      { label: "Feb 19 – Mar 20", startMonth: 2, startDay: 19, endMonth: 3, endDay: 20 },
      { label: "Nov 21 – Dec 20", startMonth: 11, startDay: 21, endMonth: 12, endDay: 20 },
    ],
    goodDates: [3, 6, 9, 12, 15, 18, 21, 24, 27, 30],
    specialDates: [3, 12, 21, 30],
    goodDays: [1, 3, 4],
    goodDaysLabel: "Thursday (primary), Monday & Wednesday",
    goodYears: [3, 12, 21, 30, 33, 36, 48, 57, 66, 75],
    favorableColors: "Yellow, pink, blue, light purple",
    stones: "Yellow sapphire, yellow topaz",
    fasting: "Thursdays and Full Moon days",
    health: "Frail nerves, skin problems due to wind (vatta) element, worrying and uneasiness of mind.",
    warningNote: "Unfavorable window for Number 3. Postpone long journeys and new projects. Rest the nervous system.",
    strongNote: "Jupiter's blessing is upon you. Ideal for new ventures, travel, and long-lasting investments.",
  },
  4: {
    weakMonths: [10, 11, 12],
    weakMonthsLabel: "October, November & December",
    strongPeriods: [
      { label: "Mar 21 – Apr 28", startMonth: 3, startDay: 21, endMonth: 4, endDay: 28 },
      { label: "Jul 10 – Aug 20", startMonth: 7, startDay: 10, endMonth: 8, endDay: 20 },
    ],
    goodDates: [1, 3, 4, 5, 12, 13, 14, 19, 21, 22, 31],
    specialDates: [4, 13, 22, 31],
    goodDays: [6, 0, 1],
    goodDaysLabel: "Saturday, Sunday & Monday",
    goodYears: [4, 8, 13, 17, 22, 26, 31, 35, 40, 44, 48, 49, 53, 58, 62, 67, 71, 76, 80, 85],
    favorableColors: "Blue, grey, khaki, and all shining colors",
    stones: "Hessonite",
    fasting: "Monday, and the fourth day of each ascending/descending Moon cycle",
    health: "Colds, coughs, shortage of blood, blood pressure, undiagnosable diseases.",
    warningNote: "Sadness and obstacles intensify. Physical energy drops and motivation wanes — avoid new undertakings, legal matters, and apartment changes.",
    strongNote: "A window of strength is open. Start new jobs, execute plans, finish pending tasks, and map your future.",
  },
  5: {
    weakMonths: [5, 9, 12],
    weakMonthsLabel: "May, September & December",
    strongPeriods: [
      { label: "May 21 – Jun 20", startMonth: 5, startDay: 21, endMonth: 6, endDay: 20 },
      { label: "Aug 21 – Sep 20", startMonth: 8, startDay: 21, endMonth: 9, endDay: 20 },
    ],
    goodDates: [5, 14, 23],
    specialDates: [5, 14, 23],
    goodDays: [3, 5],
    goodDaysLabel: "Wednesday & Friday",
    goodYears: [1, 5, 10, 14, 19, 23, 28, 32, 37, 41, 46, 50, 55, 59, 64, 68, 73, 77, 82, 86, 91],
    favorableColors: "All shades of green, turquoise, light brown, smoky grey, and white",
    stones: "Emerald",
    fasting: "Full moon days (and Wednesdays if born on Wednesday)",
    health: "Gastritis, indigestion, restlessness, flu, weak memory, skin problems.",
    warningNote: "Mercury retrograde shadow is strongest now. Feelings of deception, loneliness, and financial strain may arise — guard partnerships carefully.",
    strongNote: "Your Mercury peak. Pursue new contracts, better housing, fresh starts, and communication-driven ventures.",
  },
  6: {
    weakMonths: [4, 10, 11],
    weakMonthsLabel: "April, October & November",
    strongPeriods: [
      { label: "Apr 20 – May 18", startMonth: 4, startDay: 20, endMonth: 5, endDay: 18 },
      { label: "Sep 21 – Oct 19", startMonth: 9, startDay: 21, endMonth: 10, endDay: 19 },
    ],
    goodDates: [3, 6, 9, 12, 15, 18, 21, 24, 27, 30],
    specialDates: [6, 15, 24],
    goodDays: [3, 5],
    goodDaysLabel: "Wednesday & Friday",
    goodYears: [6, 15, 24, 33, 42, 51, 63, 69, 78],
    favorableColors: "White, light blue, pink, chrome yellow",
    stones: "Diamonds, white sapphire, white zircon, white tourmaline",
    fasting: "Fridays",
    health: "Lung congestion, emotional strains, kidney/urinary problems, susceptible to cold.",
    warningNote: "Venus dims and emotional turbulence rises. Pride, indecisiveness, and jealousy may surface — protect relationships and avoid blind trust.",
    strongNote: "Venus at her finest. New jobs, contracts, home searches, and creative projects will flourish now.",
  },
  7: {
    weakMonths: [1, 2],
    weakMonthsLabel: "January & February",
    strongPeriods: [
      { label: "Jun 21 – Jul 20", startMonth: 6, startDay: 21, endMonth: 7, endDay: 20 },
    ],
    goodDates: [1, 2, 7, 10, 11, 13, 16, 19, 20, 22, 25, 28, 29, 31],
    specialDates: [7, 16, 25],
    goodDays: [0, 1, 3],
    goodDaysLabel: "Sunday, Monday & Wednesday",
    goodYears: [7, 10, 16, 19, 21, 25, 28, 34, 35, 37, 42, 43, 46, 49, 52, 55, 61, 64, 70, 73, 82],
    favorableColors: "Light green, light blue, white",
    stones: "Cat's eye",
    fasting: "Tuesday",
    health: "Infections, stomach problems, gout, arthritis.",
    warningNote: "Courage falters and idleness beckons. Shyness, dependence, and misunderstandings with friends are heightened — stay organized and grounded.",
    strongNote: "Neptune / Ketu's peak tide. Shed shyness, sign contracts, improve living conditions, and trust your gifts fully.",
  },
  8: {
    weakMonths: [1, 2, 3, 4, 12],
    weakMonthsLabel: "December, January (first 20 days), February (last week), March & April",
    strongPeriods: [
      { label: "Sep 20 – Oct 25", startMonth: 9, startDay: 20, endMonth: 10, endDay: 25 },
      { label: "Jan 20 – Feb 20", startMonth: 1, startDay: 20, endMonth: 2, endDay: 20 },
    ],
    goodDates: [1, 3, 6, 8, 10, 12, 15, 17, 19, 21, 24, 26, 28, 30],
    specialDates: [8, 17, 26],
    goodDays: [6],
    goodDaysLabel: "Saturday",
    goodYears: [4, 8, 12, 16, 17, 20, 24, 26, 28, 32, 35, 36, 40, 44, 48, 52, 53, 56, 60, 62, 64, 68, 71, 72, 76, 80, 84, 88, 89],
    favorableColors: "Black, dark blue, grey, purple",
    stones: "Blue sapphire, amethyst, black pearl, lapis lazuli",
    fasting: "Saturday",
    health: "Paralysis, rheumatism, gout, depression, constipation, blood pressure.",
    warningNote: "Saturn's trials are sharpest now. Losses, blame, separations, and stubbornness may dominate — avoid new ventures, legal papers, and moving home.",
    strongNote: "Saturn rewards discipline. Launch ventures, complete all pending projects, travel for business, and plan your future boldly.",
  },
  9: {
    weakMonths: [3, 5, 6, 10, 11, 12],
    weakMonthsLabel: "Early March, May, June, October 1–21 & late November–December",
    strongPeriods: [
      { label: "Mar 21 – Apr 26", startMonth: 3, startDay: 21, endMonth: 4, endDay: 26 },
      { label: "Oct 21 – Nov 27", startMonth: 10, startDay: 21, endMonth: 11, endDay: 27 },
    ],
    goodDates: [3, 6, 9, 15, 18, 21, 24, 27, 30],
    specialDates: [9, 18, 27],
    goodDays: [2, 5],
    goodDaysLabel: "Tuesday & Friday",
    goodYears: [9, 18, 27, 36, 45, 54, 63, 72, 81, 90, 99],
    favorableColors: "All shades of red and pink",
    stones: "Coral, carnelian, red agate",
    fasting: "Tuesday",
    health: "Fevers, infections, cuts, bone disorders, stomach/liver problems.",
    warningNote: "Mars scatters its fire. Defeats, conspiracies, lawsuits, and health setbacks are elevated risks — stay composed.",
    strongNote: "Mars burns bright for you. Dare new ventures, tackle bold tasks, complete old projects, and explore new horizons.",
  },
};

export default data;
