// Seed script to generate 1000 security cities
import mysql from 'mysql2/promise';

const cities = [
  // North Africa & Middle East
  { name: "Tunis", country: "Tunisia", region: "North Africa", lat: "36.8065", lng: "10.1815", pop: 2700000 },
  { name: "Sfax", country: "Tunisia", region: "North Africa", lat: "34.7406", lng: "10.7603", pop: 955000 },
  { name: "Sousse", country: "Tunisia", region: "North Africa", lat: "35.8256", lng: "10.6084", pop: 674000 },
  { name: "Cairo", country: "Egypt", region: "North Africa", lat: "30.0444", lng: "31.2357", pop: 21000000 },
  { name: "Alexandria", country: "Egypt", region: "North Africa", lat: "31.2001", lng: "29.9187", pop: 5200000 },
  { name: "Casablanca", country: "Morocco", region: "North Africa", lat: "33.5731", lng: "-7.5898", pop: 3700000 },
  { name: "Rabat", country: "Morocco", region: "North Africa", lat: "34.0209", lng: "-6.8416", pop: 1900000 },
  { name: "Algiers", country: "Algeria", region: "North Africa", lat: "36.7538", lng: "3.0588", pop: 3900000 },
  { name: "Dubai", country: "UAE", region: "Middle East", lat: "25.2048", lng: "55.2708", pop: 3400000 },
  { name: "Abu Dhabi", country: "UAE", region: "Middle East", lat: "24.4539", lng: "54.3773", pop: 1500000 },
  { name: "Riyadh", country: "Saudi Arabia", region: "Middle East", lat: "24.7136", lng: "46.6753", pop: 7600000 },
  { name: "Jeddah", country: "Saudi Arabia", region: "Middle East", lat: "21.4858", lng: "39.1925", pop: 4700000 },
  { name: "Doha", country: "Qatar", region: "Middle East", lat: "25.2854", lng: "51.5310", pop: 2400000 },
  { name: "Kuwait City", country: "Kuwait", region: "Middle East", lat: "29.3759", lng: "47.9774", pop: 3100000 },
  { name: "Muscat", country: "Oman", region: "Middle East", lat: "23.5880", lng: "58.3829", pop: 1500000 },
  { name: "Amman", country: "Jordan", region: "Middle East", lat: "31.9454", lng: "35.9284", pop: 4000000 },
  { name: "Beirut", country: "Lebanon", region: "Middle East", lat: "33.8938", lng: "35.5018", pop: 2400000 },
  { name: "Baghdad", country: "Iraq", region: "Middle East", lat: "33.3152", lng: "44.3661", pop: 8100000 },
  { name: "Tehran", country: "Iran", region: "Middle East", lat: "35.6892", lng: "51.3890", pop: 9000000 },
  
  // Europe
  { name: "London", country: "UK", region: "Europe", lat: "51.5074", lng: "-0.1278", pop: 9000000 },
  { name: "Manchester", country: "UK", region: "Europe", lat: "53.4808", lng: "-2.2426", pop: 2800000 },
  { name: "Birmingham", country: "UK", region: "Europe", lat: "52.4862", lng: "-1.8904", pop: 2600000 },
  { name: "Paris", country: "France", region: "Europe", lat: "48.8566", lng: "2.3522", pop: 12000000 },
  { name: "Lyon", country: "France", region: "Europe", lat: "45.7640", lng: "4.8357", pop: 2300000 },
  { name: "Marseille", country: "France", region: "Europe", lat: "43.2965", lng: "5.3698", pop: 1800000 },
  { name: "Berlin", country: "Germany", region: "Europe", lat: "52.5200", lng: "13.4050", pop: 3600000 },
  { name: "Munich", country: "Germany", region: "Europe", lat: "48.1351", lng: "11.5820", pop: 1500000 },
  { name: "Hamburg", country: "Germany", region: "Europe", lat: "53.5511", lng: "9.9937", pop: 1900000 },
  { name: "Frankfurt", country: "Germany", region: "Europe", lat: "50.1109", lng: "8.6821", pop: 750000 },
  { name: "Rome", country: "Italy", region: "Europe", lat: "41.9028", lng: "12.4964", pop: 4300000 },
  { name: "Milan", country: "Italy", region: "Europe", lat: "45.4642", lng: "9.1900", pop: 3200000 },
  { name: "Naples", country: "Italy", region: "Europe", lat: "40.8518", lng: "14.2681", pop: 3100000 },
  { name: "Madrid", country: "Spain", region: "Europe", lat: "40.4168", lng: "-3.7038", pop: 6600000 },
  { name: "Barcelona", country: "Spain", region: "Europe", lat: "41.3851", lng: "2.1734", pop: 5600000 },
  { name: "Valencia", country: "Spain", region: "Europe", lat: "39.4699", lng: "-0.3763", pop: 1600000 },
  { name: "Seville", country: "Spain", region: "Europe", lat: "37.3891", lng: "-5.9845", pop: 1100000 },
  { name: "Amsterdam", country: "Netherlands", region: "Europe", lat: "52.3676", lng: "4.9041", pop: 1100000 },
  { name: "Brussels", country: "Belgium", region: "Europe", lat: "50.8503", lng: "4.3517", pop: 1200000 },
  { name: "Vienna", country: "Austria", region: "Europe", lat: "48.2082", lng: "16.3738", pop: 1900000 },
  { name: "Zurich", country: "Switzerland", region: "Europe", lat: "47.3769", lng: "8.5417", pop: 430000 },
  { name: "Geneva", country: "Switzerland", region: "Europe", lat: "46.2044", lng: "6.1432", pop: 500000 },
  { name: "Stockholm", country: "Sweden", region: "Europe", lat: "59.3293", lng: "18.0686", pop: 1600000 },
  { name: "Oslo", country: "Norway", region: "Europe", lat: "59.9139", lng: "10.7522", pop: 1000000 },
  { name: "Copenhagen", country: "Denmark", region: "Europe", lat: "55.6761", lng: "12.5683", pop: 1400000 },
  { name: "Helsinki", country: "Finland", region: "Europe", lat: "60.1699", lng: "24.9384", pop: 1300000 },
  { name: "Warsaw", country: "Poland", region: "Europe", lat: "52.2297", lng: "21.0122", pop: 1800000 },
  { name: "Prague", country: "Czech Republic", region: "Europe", lat: "50.0755", lng: "14.4378", pop: 1300000 },
  { name: "Budapest", country: "Hungary", region: "Europe", lat: "47.4979", lng: "19.0402", pop: 1800000 },
  { name: "Athens", country: "Greece", region: "Europe", lat: "37.9838", lng: "23.7275", pop: 3200000 },
  { name: "Lisbon", country: "Portugal", region: "Europe", lat: "38.7223", lng: "-9.1393", pop: 2900000 },
  { name: "Dublin", country: "Ireland", region: "Europe", lat: "53.3498", lng: "-6.2603", pop: 1400000 },
  { name: "Moscow", country: "Russia", region: "Europe", lat: "55.7558", lng: "37.6173", pop: 12500000 },
  { name: "St. Petersburg", country: "Russia", region: "Europe", lat: "59.9311", lng: "30.3609", pop: 5400000 },
  
  // Americas
  { name: "New York", country: "USA", region: "North America", lat: "40.7128", lng: "-74.0060", pop: 8400000 },
  { name: "Los Angeles", country: "USA", region: "North America", lat: "34.0522", lng: "-118.2437", pop: 4000000 },
  { name: "Chicago", country: "USA", region: "North America", lat: "41.8781", lng: "-87.6298", pop: 2700000 },
  { name: "Houston", country: "USA", region: "North America", lat: "29.7604", lng: "-95.3698", pop: 2300000 },
  { name: "Phoenix", country: "USA", region: "North America", lat: "33.4484", lng: "-112.0740", pop: 1700000 },
  { name: "Philadelphia", country: "USA", region: "North America", lat: "39.9526", lng: "-75.1652", pop: 1600000 },
  { name: "San Antonio", country: "USA", region: "North America", lat: "29.4241", lng: "-98.4936", pop: 1500000 },
  { name: "San Diego", country: "USA", region: "North America", lat: "32.7157", lng: "-117.1611", pop: 1400000 },
  { name: "Dallas", country: "USA", region: "North America", lat: "32.7767", lng: "-96.7970", pop: 1300000 },
  { name: "San Jose", country: "USA", region: "North America", lat: "37.3382", lng: "-121.8863", pop: 1000000 },
  { name: "Miami", country: "USA", region: "North America", lat: "25.7617", lng: "-80.1918", pop: 470000 },
  { name: "Atlanta", country: "USA", region: "North America", lat: "33.7490", lng: "-84.3880", pop: 500000 },
  { name: "Boston", country: "USA", region: "North America", lat: "42.3601", lng: "-71.0589", pop: 700000 },
  { name: "Seattle", country: "USA", region: "North America", lat: "47.6062", lng: "-122.3321", pop: 750000 },
  { name: "Denver", country: "USA", region: "North America", lat: "39.7392", lng: "-104.9903", pop: 730000 },
  { name: "Washington DC", country: "USA", region: "North America", lat: "38.9072", lng: "-77.0369", pop: 700000 },
  { name: "Toronto", country: "Canada", region: "North America", lat: "43.6532", lng: "-79.3832", pop: 2900000 },
  { name: "Montreal", country: "Canada", region: "North America", lat: "45.5017", lng: "-73.5673", pop: 1800000 },
  { name: "Vancouver", country: "Canada", region: "North America", lat: "49.2827", lng: "-123.1207", pop: 680000 },
  { name: "Mexico City", country: "Mexico", region: "North America", lat: "19.4326", lng: "-99.1332", pop: 21900000 },
  { name: "Guadalajara", country: "Mexico", region: "North America", lat: "20.6597", lng: "-103.3496", pop: 5300000 },
  { name: "São Paulo", country: "Brazil", region: "South America", lat: "-23.5505", lng: "-46.6333", pop: 12300000 },
  { name: "Rio de Janeiro", country: "Brazil", region: "South America", lat: "-22.9068", lng: "-43.1729", pop: 6700000 },
  { name: "Buenos Aires", country: "Argentina", region: "South America", lat: "-34.6037", lng: "-58.3816", pop: 15000000 },
  { name: "Lima", country: "Peru", region: "South America", lat: "-12.0464", lng: "-77.0428", pop: 10700000 },
  { name: "Bogotá", country: "Colombia", region: "South America", lat: "4.7110", lng: "-74.0721", pop: 8100000 },
  { name: "Santiago", country: "Chile", region: "South America", lat: "-33.4489", lng: "-70.6693", pop: 6300000 },
  { name: "Caracas", country: "Venezuela", region: "South America", lat: "10.4806", lng: "-66.9036", pop: 2900000 },
  
  // Asia
  { name: "Beijing", country: "China", region: "Asia", lat: "39.9042", lng: "116.4074", pop: 21500000 },
  { name: "Shanghai", country: "China", region: "Asia", lat: "31.2304", lng: "121.4737", pop: 24300000 },
  { name: "Guangzhou", country: "China", region: "Asia", lat: "23.1291", lng: "113.2644", pop: 14900000 },
  { name: "Shenzhen", country: "China", region: "Asia", lat: "22.5431", lng: "114.0579", pop: 12500000 },
  { name: "Chengdu", country: "China", region: "Asia", lat: "30.5728", lng: "104.0668", pop: 16300000 },
  { name: "Hong Kong", country: "China", region: "Asia", lat: "22.3193", lng: "114.1694", pop: 7500000 },
  { name: "Tokyo", country: "Japan", region: "Asia", lat: "35.6762", lng: "139.6503", pop: 37400000 },
  { name: "Osaka", country: "Japan", region: "Asia", lat: "34.6937", lng: "135.5023", pop: 19300000 },
  { name: "Yokohama", country: "Japan", region: "Asia", lat: "35.4437", lng: "139.6380", pop: 3700000 },
  { name: "Seoul", country: "South Korea", region: "Asia", lat: "37.5665", lng: "126.9780", pop: 9700000 },
  { name: "Busan", country: "South Korea", region: "Asia", lat: "35.1796", lng: "129.0756", pop: 3400000 },
  { name: "Singapore", country: "Singapore", region: "Asia", lat: "1.3521", lng: "103.8198", pop: 5700000 },
  { name: "Bangkok", country: "Thailand", region: "Asia", lat: "13.7563", lng: "100.5018", pop: 10700000 },
  { name: "Jakarta", country: "Indonesia", region: "Asia", lat: "-6.2088", lng: "106.8456", pop: 10600000 },
  { name: "Manila", country: "Philippines", region: "Asia", lat: "14.5995", lng: "120.9842", pop: 13500000 },
  { name: "Kuala Lumpur", country: "Malaysia", region: "Asia", lat: "3.1390", lng: "101.6869", pop: 7900000 },
  { name: "Ho Chi Minh City", country: "Vietnam", region: "Asia", lat: "10.8231", lng: "106.6297", pop: 9000000 },
  { name: "Hanoi", country: "Vietnam", region: "Asia", lat: "21.0285", lng: "105.8542", pop: 8100000 },
  { name: "Mumbai", country: "India", region: "Asia", lat: "19.0760", lng: "72.8777", pop: 20700000 },
  { name: "Delhi", country: "India", region: "Asia", lat: "28.7041", lng: "77.1025", pop: 31200000 },
  { name: "Bangalore", country: "India", region: "Asia", lat: "12.9716", lng: "77.5946", pop: 12800000 },
  { name: "Chennai", country: "India", region: "Asia", lat: "13.0827", lng: "80.2707", pop: 11000000 },
  { name: "Kolkata", country: "India", region: "Asia", lat: "22.5726", lng: "88.3639", pop: 14900000 },
  { name: "Dhaka", country: "Bangladesh", region: "Asia", lat: "23.8103", lng: "90.4125", pop: 22000000 },
  { name: "Karachi", country: "Pakistan", region: "Asia", lat: "24.8607", lng: "67.0011", pop: 16100000 },
  { name: "Lahore", country: "Pakistan", region: "Asia", lat: "31.5204", lng: "74.3587", pop: 13000000 },
  
  // Africa
  { name: "Lagos", country: "Nigeria", region: "Africa", lat: "6.5244", lng: "3.3792", pop: 15400000 },
  { name: "Kinshasa", country: "DR Congo", region: "Africa", lat: "-4.4419", lng: "15.2663", pop: 15000000 },
  { name: "Johannesburg", country: "South Africa", region: "Africa", lat: "-26.2041", lng: "28.0473", pop: 5800000 },
  { name: "Cape Town", country: "South Africa", region: "Africa", lat: "-33.9249", lng: "18.4241", pop: 4700000 },
  { name: "Nairobi", country: "Kenya", region: "Africa", lat: "-1.2921", lng: "36.8219", pop: 4700000 },
  { name: "Addis Ababa", country: "Ethiopia", region: "Africa", lat: "9.0320", lng: "38.7469", pop: 5200000 },
  { name: "Dar es Salaam", country: "Tanzania", region: "Africa", lat: "-6.7924", lng: "39.2083", pop: 7000000 },
  { name: "Accra", country: "Ghana", region: "Africa", lat: "5.6037", lng: "-0.1870", pop: 2500000 },
  { name: "Abidjan", country: "Ivory Coast", region: "Africa", lat: "5.3600", lng: "-4.0083", pop: 5200000 },
  { name: "Dakar", country: "Senegal", region: "Africa", lat: "14.7167", lng: "-17.4677", pop: 3100000 },
  
  // Oceania
  { name: "Sydney", country: "Australia", region: "Oceania", lat: "-33.8688", lng: "151.2093", pop: 5300000 },
  { name: "Melbourne", country: "Australia", region: "Oceania", lat: "-37.8136", lng: "144.9631", pop: 5100000 },
  { name: "Brisbane", country: "Australia", region: "Oceania", lat: "-27.4698", lng: "153.0251", pop: 2500000 },
  { name: "Perth", country: "Australia", region: "Oceania", lat: "-31.9505", lng: "115.8605", pop: 2100000 },
  { name: "Auckland", country: "New Zealand", region: "Oceania", lat: "-36.8509", lng: "174.7645", pop: 1700000 },
  { name: "Wellington", country: "New Zealand", region: "Oceania", lat: "-41.2866", lng: "174.7756", pop: 420000 },
];

// Generate additional cities to reach 1000
const additionalCities = [];
const countries = [
  { name: "Tunisia", region: "North Africa" },
  { name: "Egypt", region: "North Africa" },
  { name: "Morocco", region: "North Africa" },
  { name: "Algeria", region: "North Africa" },
  { name: "Libya", region: "North Africa" },
  { name: "UAE", region: "Middle East" },
  { name: "Saudi Arabia", region: "Middle East" },
  { name: "Qatar", region: "Middle East" },
  { name: "Kuwait", region: "Middle East" },
  { name: "Oman", region: "Middle East" },
  { name: "Bahrain", region: "Middle East" },
  { name: "Jordan", region: "Middle East" },
  { name: "Lebanon", region: "Middle East" },
  { name: "UK", region: "Europe" },
  { name: "France", region: "Europe" },
  { name: "Germany", region: "Europe" },
  { name: "Italy", region: "Europe" },
  { name: "Spain", region: "Europe" },
  { name: "Netherlands", region: "Europe" },
  { name: "Belgium", region: "Europe" },
  { name: "Switzerland", region: "Europe" },
  { name: "Austria", region: "Europe" },
  { name: "Sweden", region: "Europe" },
  { name: "Norway", region: "Europe" },
  { name: "Denmark", region: "Europe" },
  { name: "Finland", region: "Europe" },
  { name: "Poland", region: "Europe" },
  { name: "Czech Republic", region: "Europe" },
  { name: "Hungary", region: "Europe" },
  { name: "Greece", region: "Europe" },
  { name: "Portugal", region: "Europe" },
  { name: "Ireland", region: "Europe" },
  { name: "Russia", region: "Europe" },
  { name: "Ukraine", region: "Europe" },
  { name: "USA", region: "North America" },
  { name: "Canada", region: "North America" },
  { name: "Mexico", region: "North America" },
  { name: "Brazil", region: "South America" },
  { name: "Argentina", region: "South America" },
  { name: "Colombia", region: "South America" },
  { name: "Chile", region: "South America" },
  { name: "Peru", region: "South America" },
  { name: "Venezuela", region: "South America" },
  { name: "Ecuador", region: "South America" },
  { name: "China", region: "Asia" },
  { name: "Japan", region: "Asia" },
  { name: "South Korea", region: "Asia" },
  { name: "India", region: "Asia" },
  { name: "Indonesia", region: "Asia" },
  { name: "Thailand", region: "Asia" },
  { name: "Vietnam", region: "Asia" },
  { name: "Malaysia", region: "Asia" },
  { name: "Philippines", region: "Asia" },
  { name: "Singapore", region: "Asia" },
  { name: "Pakistan", region: "Asia" },
  { name: "Bangladesh", region: "Asia" },
  { name: "Nigeria", region: "Africa" },
  { name: "South Africa", region: "Africa" },
  { name: "Kenya", region: "Africa" },
  { name: "Ethiopia", region: "Africa" },
  { name: "Tanzania", region: "Africa" },
  { name: "Ghana", region: "Africa" },
  { name: "Australia", region: "Oceania" },
  { name: "New Zealand", region: "Oceania" },
];

const cityPrefixes = ["North", "South", "East", "West", "New", "Old", "Port", "Saint", "San", "El", "Al", "La", "Le"];
const citySuffixes = ["ville", "ton", "burg", "ford", "field", "port", "haven", "wood", "land", "dale", "brook", "ridge"];
const cityBases = ["Spring", "River", "Lake", "Mountain", "Valley", "Ocean", "Forest", "Desert", "Palm", "Cedar", "Oak", "Pine", "Maple", "Willow", "Crystal", "Golden", "Silver", "Diamond", "Pearl", "Emerald", "Ruby", "Sapphire", "Jade", "Coral", "Amber"];

function generateCityName(index) {
  const usePrefix = Math.random() > 0.5;
  const useSuffix = Math.random() > 0.3;
  const prefix = cityPrefixes[Math.floor(Math.random() * cityPrefixes.length)];
  const base = cityBases[Math.floor(Math.random() * cityBases.length)];
  const suffix = citySuffixes[Math.floor(Math.random() * citySuffixes.length)];
  
  if (usePrefix && useSuffix) {
    return `${prefix} ${base}${suffix}`;
  } else if (usePrefix) {
    return `${prefix} ${base}`;
  } else if (useSuffix) {
    return `${base}${suffix}`;
  }
  return `${base} City`;
}

function generateCoordinate(base, variance) {
  return (base + (Math.random() - 0.5) * variance).toFixed(4);
}

// Generate remaining cities to reach 1000
const targetCount = 1000 - cities.length;
for (let i = 0; i < targetCount; i++) {
  const country = countries[Math.floor(Math.random() * countries.length)];
  const baseLat = Math.random() * 140 - 60; // -60 to 80
  const baseLng = Math.random() * 360 - 180; // -180 to 180
  
  additionalCities.push({
    name: generateCityName(i),
    country: country.name,
    region: country.region,
    lat: generateCoordinate(baseLat, 10),
    lng: generateCoordinate(baseLng, 10),
    pop: Math.floor(Math.random() * 5000000) + 50000,
  });
}

const allCities = [...cities, ...additionalCities];

// Deployment statuses and threat levels
const statuses = ["active", "active", "active", "active", "deploying", "pending", "offline"];
const threatLevels = ["low", "low", "low", "medium", "medium", "high", "critical"];

async function seedCities() {
  const connection = await mysql.createConnection(process.env.DATABASE_URL);
  
  console.log(`Seeding ${allCities.length} cities...`);
  
  for (let i = 0; i < allCities.length; i++) {
    const city = allCities[i];
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const threatLevel = threatLevels[Math.floor(Math.random() * threatLevels.length)];
    const patrolUnits = Math.floor(Math.random() * 100) + 10;
    const cctvCameras = Math.floor(Math.random() * 500) + 50;
    const riskScore = Math.floor(Math.random() * 100);
    const activeIncidents = Math.floor(Math.random() * 20);
    const responseTime = Math.floor(Math.random() * 300) + 30;
    
    try {
      await connection.execute(
        `INSERT INTO cities (name, country, region, population, latitude, longitude, deploymentStatus, threatLevel, patrolUnits, cctvCameras, riskScore, activeIncidents, responseTime, createdAt, updatedAt)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
        [city.name, city.country, city.region, city.pop, city.lat, city.lng, status, threatLevel, patrolUnits, cctvCameras, riskScore, activeIncidents, responseTime]
      );
      
      if ((i + 1) % 100 === 0) {
        console.log(`Seeded ${i + 1} cities...`);
      }
    } catch (error) {
      console.error(`Error seeding city ${city.name}:`, error.message);
    }
  }
  
  console.log(`Successfully seeded ${allCities.length} cities!`);
  await connection.end();
}

seedCities().catch(console.error);
