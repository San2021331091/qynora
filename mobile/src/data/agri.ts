export const farmer = { name: 'Santosh Saha', village: 'Golapganj, Sylhet', farm: 'Saha Agro Farm', land: '4.2 acre', phone: '+880 1XXX-XXXXXX' };
export const weather = { temp: 28, condition: 'Partly cloudy', rainChance: 40, humidity: 78, wind: 9, soilMoisture: 62, forecast: [
  { day: 'Today', icon: 'weather-partly-cloudy', hi: 30, lo: 21, rain: 40 },
  { day: 'Mon', icon: 'weather-rainy', hi: 28, lo: 20, rain: 80 },
  { day: 'Tue', icon: 'weather-pouring', hi: 27, lo: 20, rain: 90 },
  { day: 'Wed', icon: 'weather-partly-cloudy', hi: 29, lo: 21, rain: 30 },
  { day: 'Thu', icon: 'weather-sunny', hi: 31, lo: 22, rain: 10 },
  { day: 'Fri', icon: 'weather-sunny', hi: 32, lo: 22, rain: 5 },
]};
export interface Crop { id:string; image:any; name:string; bangla:string; icon:string; color:string; soft:string; area:string; stage:string; day:number; totalDays:number; health:number; water:string; nextTask:string; planted:string; harvest:string; }
export const crops: Crop[] = [
  { id:'boro-rice', image:require('../../assets/crops/boro-rice.jpg'), name:'Boro Rice', bangla:'বোরো ধান', icon:'sprout', color:'#16a34a', soft:'#dcfce7', area:'1.8 acre', stage:'Tillering', day:42, totalDays:140, health:86, water:'Flooded 3 cm', nextTask:'Apply urea top-dress', planted:'15 Nov', harvest:'Early April' },
  { id:'potato', image:require('../../assets/crops/potato.jpg'), name:'Potato', bangla:'আলু', icon:'circle-outline', color:'#b45309', soft:'#fef3c7', area:'0.9 acre', stage:'Tuber bulking', day:55, totalDays:95, health:78, water:'Irrigate in 2 days', nextTask:'Spray for late blight', planted:'2 Nov', harvest:'Early Feb' },
  { id:'tomato', image:require('../../assets/crops/tomato.jpg'), name:'Tomato', bangla:'টমেটো', icon:'food-apple', color:'#dc2626', soft:'#fee2e2', area:'0.6 acre', stage:'Flowering', day:38, totalDays:110, health:72, water:'Drip daily', nextTask:'Stake & prune suckers', planted:'20 Nov', harvest:'Late Feb' },
  { id:'chilli', image:require('../../assets/crops/chilli.jpg'), name:'Green Chilli', bangla:'কাঁচা মরিচ', icon:'chili-hot', color:'#ea580c', soft:'#ffedd5', area:'0.5 acre', stage:'Fruiting', day:64, totalDays:150, health:91, water:'Moist, not wet', nextTask:'Pick ripe chillies', planted:'25 Oct', harvest:'Ongoing' },
  { id:'mustard', image:require('../../assets/crops/mustard.jpg'), name:'Mustard', bangla:'সরিষা', icon:'flower', color:'#ca8a04', soft:'#fef9c3', area:'0.4 acre', stage:'Pod filling', day:58, totalDays:85, health:83, water:'No irrigation', nextTask:'Watch aphids', planted:'30 Oct', harvest:'Late Jan' },
];
export const tasks = [
  { id:'1', title:'Urea top-dress — Boro Rice', time:'Today, morning', icon:'flask-outline', color:'#16a34a', done:false },
  { id:'2', title:'Late blight spray — Potato', time:'Today, afternoon', icon:'spray', color:'#dc2626', done:false },
  { id:'3', title:'Pick green chillies (est. 18 kg)', time:'Tomorrow', icon:'basket', color:'#ea580c', done:false },
  { id:'4', title:'Check irrigation pump fuel', time:'Tomorrow', icon:'water-pump', color:'#0284c7', done:true },
];
export const diseases = [
  { id:'rice-blast', image:require('../../assets/crops/rice-blast.jpg'), crop:'Rice', name:'Rice Blast', bangla:'ধানের ব্লাস্ট', severity:'High', color:'#dc2626', soft:'#fee2e2', icon:'bug', symptoms:'Spindle-shaped spots with grey centres on leaves; neck rot near panicle.', treatment:'Spray Tricyclazole 75 WP @ 0.6 g/L water. Avoid excess urea. Keep field water level steady.', prevention:'Use resistant variety (BRRI dhan89), balanced fertilizer, destroy infected straw.' },
  { id:'late-blight', image:require('../../assets/crops/late-blight.jpg'), crop:'Potato', name:'Late Blight', bangla:'আলুর মড়ক', severity:'High', color:'#dc2626', soft:'#fee2e2', icon:'virus', symptoms:'Water-soaked dark patches on leaves, white mould underneath in humid mornings.', treatment:'Spray Mancozeb 80 WP @ 2 g/L, repeat after 7 days. Remove infected plants.', prevention:'Certified seed, wide spacing, avoid overhead irrigation in evening.' },
  { id:'bacterial-wilt', image:require('../../assets/crops/tomato.jpg'), crop:'Tomato', name:'Bacterial Wilt', bangla:'ঢলে পড়া রোগ', severity:'Medium', color:'#f59e0b', soft:'#fef3c7', icon:'leaf-off', symptoms:'Sudden wilting while leaves stay green; brown ring inside stem.', treatment:'Uproot infected plants with soil. Apply bleaching powder in pit. No cure spray.', prevention:'Rotate crops, grafted seedlings, raised beds with drainage.' },
  { id:'aphid', image:require('../../assets/crops/mustard.jpg'), crop:'Mustard', name:'Aphid Attack', bangla:'জাব পোকা', severity:'Medium', color:'#f59e0b', soft:'#fef3c7', icon:'bug-outline', symptoms:'Clusters of small green insects on shoots and pods; sticky honeydew.', treatment:'Spray Imidacloprid 17.8 SL @ 0.5 ml/L or neem oil 5 ml/L.', prevention:'Early sowing, yellow sticky traps, conserve ladybird beetles.' },
  { id:'stem-borer', image:require('../../assets/crops/boro-rice.jpg'), crop:'Rice', name:'Stem Borer', bangla:'মাজরা পোকা', severity:'Low', color:'#16a34a', soft:'#dcfce7', icon:'caterpillar', symptoms:'Dead heart in tillering stage; white head at flowering.', treatment:'Install pheromone traps 3/acre. Spray Cartap 50 SP if >10% dead heart.', prevention:'Clip seedling tips before transplant, synchronous planting.' },
];
export const prices = [
  { item:'Boro Paddy', image:require('../../assets/crops/boro-rice.jpg'), bangla:'ধান', unit:'per maund (40kg)', price:1180, change:+2.4, icon:'sprout', color:'#16a34a' },
  { item:'Potato (Diamond)', image:require('../../assets/crops/potato.jpg'), bangla:'আলু', unit:'per kg', price:32, change:-4.1, icon:'circle-outline', color:'#b45309' },
  { item:'Tomato', image:require('../../assets/crops/tomato.jpg'), bangla:'টমেটো', unit:'per kg', price:55, change:+8.2, icon:'food-apple', color:'#dc2626' },
  { item:'Green Chilli', image:require('../../assets/crops/chilli.jpg'), bangla:'কাঁচা মরিচ', unit:'per kg', price:85, change:+12.5, icon:'chili-hot', color:'#ea580c' },
  { item:'Mustard Seed', image:require('../../assets/crops/mustard.jpg'), bangla:'সরিষা', unit:'per maund', price:3400, change:+1.2, icon:'flower', color:'#ca8a04' },
  { item:'Onion (local)', image:null, bangla:'পেঁয়াজ', unit:'per kg', price:72, change:-2.0, icon:'circle-half-full', color:'#7c3aed' },
  { item:'Urea Fertilizer', image:null, bangla:'ইউরিয়া', unit:'per 50kg bag', price:1350, change:0, icon:'flask-outline', color:'#0284c7' },
  { item:'TSP Fertilizer', image:null, bangla:'টিএসপি', unit:'per 50kg bag', price:1450, change:+0.7, icon:'flask', color:'#0f766e' },
];
export const calendar = [
  { month:'December', season:'Rabi', items:['Transplant Boro seedlings','Potato earthing-up + 2nd irrigation','Mustard aphid watch'] },
  { month:'January', season:'Rabi', items:['Boro urea top-dress (2nd split)','Harvest mustard','Tomato staking & pruning'] },
  { month:'February', season:'Rabi → Kharif-1', items:['Harvest potato','Boro panicle initiation — keep water','Sow Aus nursery beds'] },
  { month:'March', season:'Kharif-1', items:['Boro flowering — no spray at noon','Harvest tomato & chilli','Prepare jute land'] },
];
export const tips = [
  { id:'1', title:'Alternate wetting & drying saves 30% water in Boro', tag:'Irrigation', icon:'water', color:'#0284c7', soft:'#e0f2fe', mins:4, body:'Let field water drop 15 cm below surface before re-irrigating. Roots get oxygen, methane falls, yield stays.' },
  { id:'2', title:'Leaf colour chart: urea only when leaves turn pale', tag:'Fertilizer', icon:'leaf', color:'#16a34a', soft:'#dcfce7', mins:3, body:'Compare the topmost fully opened leaf with the chart weekly. Below shade 4, apply 25 kg urea per acre.' },
  { id:'3', title:'Pheromone traps beat calendar spraying for stem borer', tag:'Pest control', icon:'bug', color:'#dc2626', soft:'#fee2e2', mins:5, body:'Three traps per acre, lure changed every 30 days. Spray only when trap catch crosses threshold.' },
  { id:'4', title:'Mulching tomato beds cuts blight and weeds', tag:'Vegetables', icon:'layers', color:'#ea580c', soft:'#ffedd5', mins:4, body:'Straw or poly mulch keeps soil splash off leaves — the main late-blight highway — and holds moisture.' },
];
export const alerts = [
  { id:'1', title:'Heavy rain expected Tuesday', body:'90% chance, 35–50 mm. Drain potato field and delay urea application.', time:'2h ago', icon:'weather-pouring', color:'#0284c7', soft:'#e0f2fe', unread:true },
  { id:'2', title:'Late blight risk: HIGH in Sylhet', body:'Humid nights favour blight. Spray potato within 24 hours.', time:'5h ago', icon:'virus', color:'#dc2626', soft:'#fee2e2', unread:true },
  { id:'3', title:'Chilli price up 12.5% this week', body:'Green chilli now ৳85/kg at Sylhet wholesale market.', time:'Yesterday', icon:'trending-up', color:'#16a34a', soft:'#dcfce7', unread:false },
  { id:'4', title:'Irrigation due: Tomato plot', body:'Soil moisture 38%. Drip run recommended this evening.', time:'Yesterday', icon:'water', color:'#0284c7', soft:'#e0f2fe', unread:false },
];
export const irrigation = [
  { crop:'Boro Rice', plot:'Plot A · 1.8 acre', moisture:82, next:'Keep flooded', icon:'sprout', color:'#16a34a' },
  { crop:'Potato', plot:'Plot B · 0.9 acre', moisture:54, next:'Irrigate in 2 days', icon:'circle-outline', color:'#b45309' },
  { crop:'Tomato', plot:'Plot C · 0.6 acre', moisture:38, next:'Drip today evening', icon:'food-apple', color:'#dc2626' },
  { crop:'Green Chilli', plot:'Plot D · 0.5 acre', moisture:61, next:'Check tomorrow', icon:'chili-hot', color:'#ea580c' },
  { crop:'Mustard', plot:'Plot E · 0.4 acre', moisture:45, next:'No irrigation needed', icon:'flower', color:'#ca8a04' },
];
