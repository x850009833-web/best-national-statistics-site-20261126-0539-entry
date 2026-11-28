// China in Numbers — the figures behind the site.
//
// Every number below comes from an official release, checked against the
// source before it was written in. The main source is the National Bureau
// of Statistics' "Statistical Communiqué of the People's Republic of China
// on the 2024 National Economic and Social Development" (28 February 2025);
// trade figures are from the General Administration of Customs release of
// 13 January 2025; provincial GDP is the NBS preliminary 2024 release as
// published in the China Statistical Yearbook series. Where a figure was
// later revised (the final 2024 GDP verification, December 2025), the site
// says so on the Sources page and keeps the communiqué's preliminary
// figures, so every page agrees with every other page.
//
// Units: yuan is CNY unless a figure says US dollars; "bn" is billions,
// "tn" is trillions. Growth rates are year on year at constant prices
// unless marked nominal.

export const META = {
  country: 'China',
  year: 2024,
  updated: '28 February 2025',
  sources: [
    {
      id: 'nbs-communique',
      name: "National Bureau of Statistics, Statistical Communiqué on the 2024 National Economic and Social Development",
      date: '28 February 2025',
    },
    {
      id: 'nbs-jan',
      name: 'National Bureau of Statistics, "National Economy Witnessed Steady Progress amidst Stability"',
      date: '17 January 2025',
    },
    {
      id: 'gac',
      name: 'General Administration of Customs, foreign trade release',
      date: '13 January 2025',
    },
    {
      id: 'nbs-provincial',
      name: 'National Bureau of Statistics, preliminary 2024 gross regional product by province',
      date: '2025',
    },
  ],
};

// Headline indicators shown on the home page.
export const HEADLINE = [
  { id: 'gdp', label: 'Gross domestic product', value: '¥134.91 tn', change: '+5.0% on 2023', note: 'Second-largest economy in the world' },
  { id: 'gdp-pc', label: 'GDP per person', value: '¥95,749', change: '+5.1% on 2023', note: 'About US$13,445 at the 2024 average exchange rate' },
  { id: 'population', label: 'Population, year-end', value: '1,408.28 m', change: '−1.39 m on 2023', note: 'Third straight year of decline' },
  { id: 'income', label: 'Disposable income per person', value: '¥41,314', change: '+5.3% nominal', note: '+5.1% after allowing for prices' },
  { id: 'jobs', label: 'Surveyed urban unemployment', value: '5.1%', change: '12.56 m new urban jobs', note: 'Average for the year' },
  { id: 'cpi', label: 'Consumer prices (CPI)', value: '+0.2%', change: 'Producer prices −2.2%', note: 'Prices were almost flat in 2024' },
];

// GDP at current prices, trillion yuan, 2015–2024 (NBS revised series,
// 5th National Economic Census basis), with real growth, %.
export const GDP_SERIES = [
  { year: 2015, gdp: 70.25, growth: 6.9 },
  { year: 2016, gdp: 76.12, growth: 6.7 },
  { year: 2017, gdp: 84.74, growth: 6.8 },
  { year: 2018, gdp: 93.60, growth: 6.6 },
  { year: 2019, gdp: 100.59, growth: 6.0 },
  { year: 2020, gdp: 103.49, growth: 2.2 },
  { year: 2021, gdp: 117.38, growth: 8.1 },
  { year: 2022, gdp: 123.40, growth: 3.0 },
  { year: 2023, gdp: 129.43, growth: 5.2 },
  { year: 2024, gdp: 134.91, growth: 5.0 },
];

// Value added by sector, 2024, billion yuan.
export const SECTORS = [
  { name: 'Primary', detail: 'Agriculture, forestry, fishing and mining', value: 9141.4, share: 6.8, growth: 3.5 },
  { name: 'Secondary', detail: 'Manufacturing, construction and utilities', value: 49208.7, share: 36.5, growth: 5.3 },
  { name: 'Tertiary', detail: 'Services', value: 76558.3, share: 56.7, growth: 5.0 },
];

// Quarterly real GDP growth, 2024, %.
export const QUARTERS = [
  { label: 'Q1', growth: 5.3 },
  { label: 'Q2', growth: 4.7 },
  { label: 'Q3', growth: 4.6 },
  { label: 'Q4', growth: 5.4 },
];

// What drove growth in 2024, percentage points of the 5.0% rise.
export const GROWTH_DRIVERS = [
  { name: 'Final consumption', points: 2.2 },
  { name: 'Gross capital formation', points: 1.3 },
  { name: 'Net exports of goods and services', points: 1.5 },
];

// Population at year-end, millions, 2015–2024.
export const POPULATION_SERIES = [
  { year: 2015, pop: 1374.62 },
  { year: 2016, pop: 1382.71 },
  { year: 2017, pop: 1390.08 },
  { year: 2018, pop: 1395.38 },
  { year: 2019, pop: 1400.05 },
  { year: 2020, pop: 1411.78 },
  { year: 2021, pop: 1412.60 },
  { year: 2022, pop: 1411.75 },
  { year: 2023, pop: 1409.67 },
  { year: 2024, pop: 1408.28 },
];

// Age structure at the end of 2024.
export const AGE_GROUPS = [
  { name: 'Aged 0–15', value: 239.99, share: 17.1 },
  { name: 'Aged 16–59', value: 857.98, share: 60.9 },
  { name: 'Aged 60 and above', value: 310.31, share: 22.0 },
  { name: 'of which: aged 65 and above', value: 220.23, share: 15.6 },
];

// People: work, income and living standards, 2024.
export const PEOPLE = {
  employed: { total: 734.39, urban: 473.45, urbanShare: 64.5, unit: 'million people' },
  newUrbanJobs: 12.56,
  unemployment: 5.1,
  migrantWorkers: { total: 299.73, change: 0.7, away: 178.71, local: 121.02 },
  income: {
    national: { value: 41314, nominal: 5.3, real: 5.1, median: 25978 },
    urban: { value: 54188, nominal: 4.6, real: 4.4, median: 49302 },
    rural: { value: 23119, nominal: 6.6, real: 6.3, median: 19605 },
    urbanRuralRatio: 2.34,
  },
  consumption: { national: 28227, urban: 34557, rural: 19280, engel: 29.8 },
  quintiles: [
    { name: 'Low-income group', value: 9542 },
    { name: 'Lower-middle group', value: 21608 },
    { name: 'Middle-income group', value: 33925 },
    { name: 'Upper-middle group', value: 53359 },
    { name: 'High-income group', value: 98809 },
  ],
  urbanization: { rate: 67.0, change: 0.84 },
  births: { count: 9.54, rate: 6.77 },
  deaths: { count: 10.93, rate: 7.76 },
  naturalGrowth: -0.99,
  male: { value: 719.09, share: 51.1 },
  female: { value: 689.19, share: 48.9 },
};

// Prices: CPI by category, 2024, % change on 2023.
export const CPI_CATEGORIES = [
  { name: 'All items', change: 0.2 },
  { name: 'Food, tobacco and alcohol', change: -0.1 },
  { name: 'Clothing', change: 1.4 },
  { name: 'Housing', change: 0.1 },
  { name: 'Articles and services for daily use', change: 0.5 },
  { name: 'Transport and communications', change: -1.9 },
  { name: 'Education, culture and recreation', change: 1.5 },
  { name: 'Medical services and health care', change: 1.3 },
  { name: 'Other articles and services', change: 3.8 },
];

// Foreign trade, 2024, trillion yuan.
export const TRADE = {
  total: { value: 43.85, change: 5.0 },
  exports: { value: 25.45, change: 7.1 },
  imports: { value: 18.39, change: 2.3 },
  surplus: 7.06,
  machineryShare: 59.4,
  machineryGrowth: 8.7,
  crossBorderEcommerce: 2.63,
  beltAndRoadShare: 50.3,
};

// Consumption and retail, 2024, billion yuan.
export const RETAIL = {
  total: { value: 48334.5, change: 3.5 },
  urban: { value: 41781.3, change: 3.4 },
  rural: { value: 6553.1, change: 4.3 },
  goods: { value: 42716.5, change: 3.2 },
  onlinePhysical: { value: 12787.8, change: 6.5, shareOfTotal: 26.5 },
  ecommerceTransactions: { value: 46409.1, change: 3.9 },
  onlineRetail: { value: 15228.7, change: 7.2 },
};

// Industry and new productive forces, 2024.
export const INDUSTRY = {
  industrialValueAdded: { value: 40544.2, change: 5.7 },
  aboveScale: 5.8,
  equipmentManufacturing: { growth: 7.7, share: 34.6 },
  highTechManufacturing: { growth: 8.9, share: 16.3 },
  newEnergyVehicles: { value: 13.168, unit: 'million', change: 38.7 },
  solarCells: { value: 0.68, unit: 'billion kW', change: 15.7 },
  serviceRobots: { value: 10.519, unit: 'million', change: 15.6 },
  printers3d: { value: 3.418, unit: 'million', change: 11.3 },
  highTechInvestment: 8.0,
  newBusinesses: { total: 27.37, perDay: 24000 },
};

// Agriculture, 2024, million tonnes.
export const AGRICULTURE = {
  grain: { value: 706.5, change: 1.6 },
  rice: { value: 207.53, change: 0.5 },
  wheat: { value: 140.1, change: 2.6 },
  corn: { value: 294.92, change: 2.1 },
  soybean: { value: 20.65, change: -0.9 },
  cotton: { value: 6.16, change: 9.7 },
  meat: { value: 96.63, change: 0.2 },
  pork: { value: 57.06, change: -1.5 },
  beef: { value: 7.79, change: 3.5 },
  mutton: { value: 5.18, change: -2.5 },
  poultry: { value: 26.6, change: 3.8 },
  aquatic: { value: 73.66, change: 3.5 },
};

// Green transition, 2024.
export const GREEN = {
  co2PerGdp: -3.4,
  cleanEnergyGeneration: { value: 3712.6, unit: 'billion kWh', change: 16.4 },
  citiesMeetingAirStandard: 65.5,
  citiesMonitored: 339,
  waterGradeItoIII: 90.4,
};

// Regions: GDP by broad region, 2024, billion yuan.
export const REGIONS = [
  { name: 'Eastern region', value: 70235.6, growth: 5.0 },
  { name: 'Central region', value: 28715.6, growth: 5.0 },
  { name: 'Western region', value: 28735.0, growth: 5.2 },
  { name: 'Northeastern region', value: 6345.1, growth: 4.4 },
];

export const ECONOMIC_ZONES = [
  { name: 'Yangtze River Economic Belt', value: 63022.8, growth: 5.4 },
  { name: 'Yangtze River Delta', value: 33169.1, growth: 5.5 },
  { name: 'Beijing–Tianjin–Hebei', value: 11539.4, growth: 5.2 },
];

// Top 10 provinces by GDP, 2024 (preliminary). GDP in billion yuan,
// share of national GDP in %, real growth in %. GDP per person in yuan
// is shown where the provincial release gives it.
export const PROVINCES = [
  { rank: 1, name: 'Guangdong', gdp: 14163.4, share: 10.5, growth: 3.5, perCapita: 111146 },
  { rank: 2, name: 'Jiangsu', gdp: 13700.8, share: 10.2, growth: 5.8, perCapita: 160694 },
  { rank: 3, name: 'Shandong', gdp: 9856.6, share: 7.3, growth: 5.7, perCapita: 97782 },
  { rank: 4, name: 'Zhejiang', gdp: 9013.1, share: 6.7, growth: 5.5, perCapita: 135565 },
  { rank: 5, name: 'Sichuan', gdp: 6469.7, share: 4.8, growth: 5.7, perCapita: 77333 },
  { rank: 6, name: 'Henan', gdp: 6359.0, share: 4.7, growth: 5.1, perCapita: 64888 },
  { rank: 7, name: 'Hubei', gdp: 6001.3, share: 4.5, growth: 5.8, perCapita: null },
  { rank: 8, name: 'Fujian', gdp: 5776.1, share: 4.3, growth: 5.5, perCapita: null },
  { rank: 9, name: 'Shanghai', gdp: 5392.7, share: 4.0, growth: 5.0, perCapita: null },
  { rank: 10, name: 'Hunan', gdp: 5323.1, share: 4.0, growth: 4.8, perCapita: null },
];

// Money and the wider economy, 2024.
export const MONEY = {
  forexReserves: { value: 3202.4, unit: 'billion US dollars', change: -35.6 },
  exchangeRate: 7.1217,
  gni: { value: 133967.2, change: 5.1 },
  labourProductivity: { value: 173898, change: 4.9 },
};

// Every indicator the home page's finder can reach, with the page it
// lives on. The finder filters this list as you type.
export const INDICATOR_INDEX = [
  { name: 'Gross domestic product (GDP)', page: '#/economy', value: '¥134.91 trillion, +5.0%' },
  { name: 'GDP per person', page: '#/economy', value: '¥95,749, +5.1%' },
  { name: 'GDP by sector — primary, secondary, tertiary', page: '#/economy', value: '6.8% / 36.5% / 56.7%' },
  { name: 'Quarterly GDP growth', page: '#/economy', value: 'Q1 5.3% · Q2 4.7% · Q3 4.6% · Q4 5.4%' },
  { name: 'Retail sales of consumer goods', page: '#/economy', value: '¥48,334.5 billion, +3.5%' },
  { name: 'Industrial value added', page: '#/economy', value: '¥40,544.2 billion, +5.7%' },
  { name: 'New energy vehicle output', page: '#/economy', value: '13.168 million, +38.7%' },
  { name: 'Foreign exchange reserves', page: '#/economy', value: 'US$3,202.4 billion' },
  { name: 'Population at year-end', page: '#/people', value: '1,408.28 million, −1.39 million' },
  { name: 'Age structure — 60 and above', page: '#/people', value: '310.31 million, 22.0%' },
  { name: 'Urbanisation rate', page: '#/people', value: '67.0%, +0.84 points' },
  { name: 'Employed people', page: '#/people', value: '734.39 million' },
  { name: 'Surveyed urban unemployment rate', page: '#/people', value: '5.1% on average' },
  { name: 'Disposable income per person', page: '#/people', value: '¥41,314, +5.3% nominal' },
  { name: 'Income by quintile', page: '#/people', value: '¥9,542 to ¥98,809' },
  { name: 'Engel coefficient', page: '#/people', value: '29.8% of spending on food' },
  { name: 'Consumer prices (CPI)', page: '#/trade', value: '+0.2% on 2023' },
  { name: 'Producer prices (PPI)', page: '#/trade', value: '−2.2% on 2023' },
  { name: 'Total foreign trade', page: '#/trade', value: '¥43.85 trillion, +5.0%' },
  { name: 'Exports', page: '#/trade', value: '¥25.45 trillion, +7.1%' },
  { name: 'Imports', page: '#/trade', value: '¥18.39 trillion, +2.3%' },
  { name: 'Trade surplus', page: '#/trade', value: '¥7.06 trillion' },
  { name: 'Grain output', page: '#/economy', value: '706.50 million tonnes, +1.6%' },
  { name: 'Clean-energy electricity generation', page: '#/economy', value: '3,712.6 billion kWh, +16.4%' },
  { name: 'Provincial GDP ranking', page: '#/regions', value: 'Guangdong ¥14.16 trillion, first' },
  { name: 'GDP by broad region', page: '#/regions', value: 'East ¥70.24 trillion' },
  { name: 'Yangtze River Economic Belt GDP', page: '#/regions', value: '¥63.02 trillion, +5.4%' },
];
