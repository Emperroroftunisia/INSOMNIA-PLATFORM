import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LanguageSelector } from "@/components/LanguageSelector";
import { ParticleBackground } from "@/components/ParticleBackground";
import {
  Shield,
  Search,
  MapPin,
  AlertTriangle,
  Users,
  Camera,
  Globe,
  Zap,
  ChevronLeft,
  ChevronRight,
  Filter,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Generate 1000 cities data
const generateCities = () => {
  const countries = [
    { name: "USA", cities: ["New York", "Los Angeles", "Chicago", "Houston", "Phoenix", "Philadelphia", "San Antonio", "San Diego", "Dallas", "San Jose"] },
    { name: "UK", cities: ["London", "Birmingham", "Manchester", "Leeds", "Glasgow", "Liverpool", "Bristol", "Sheffield", "Edinburgh", "Cardiff"] },
    { name: "France", cities: ["Paris", "Marseille", "Lyon", "Toulouse", "Nice", "Nantes", "Strasbourg", "Montpellier", "Bordeaux", "Lille"] },
    { name: "Germany", cities: ["Berlin", "Hamburg", "Munich", "Cologne", "Frankfurt", "Stuttgart", "Düsseldorf", "Leipzig", "Dortmund", "Essen"] },
    { name: "Italy", cities: ["Rome", "Milan", "Naples", "Turin", "Palermo", "Genoa", "Bologna", "Florence", "Bari", "Catania"] },
    { name: "Spain", cities: ["Madrid", "Barcelona", "Valencia", "Seville", "Zaragoza", "Málaga", "Murcia", "Palma", "Bilbao", "Alicante"] },
    { name: "China", cities: ["Beijing", "Shanghai", "Guangzhou", "Shenzhen", "Chengdu", "Hangzhou", "Wuhan", "Xi'an", "Nanjing", "Tianjin"] },
    { name: "Japan", cities: ["Tokyo", "Osaka", "Nagoya", "Sapporo", "Fukuoka", "Kobe", "Kyoto", "Kawasaki", "Saitama", "Hiroshima"] },
    { name: "Brazil", cities: ["São Paulo", "Rio de Janeiro", "Brasília", "Salvador", "Fortaleza", "Belo Horizonte", "Manaus", "Curitiba", "Recife", "Porto Alegre"] },
    { name: "India", cities: ["Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai", "Kolkata", "Ahmedabad", "Pune", "Jaipur", "Surat"] },
    { name: "Tunisia", cities: ["Tunis", "Sfax", "Sousse", "Kairouan", "Bizerte", "Gabès", "Ariana", "Gafsa", "Monastir", "Sayada"] },
    { name: "UAE", cities: ["Dubai", "Abu Dhabi", "Sharjah", "Al Ain", "Ajman", "Ras Al Khaimah", "Fujairah", "Umm Al Quwain", "Khor Fakkan", "Dibba"] },
    { name: "Saudi Arabia", cities: ["Riyadh", "Jeddah", "Mecca", "Medina", "Dammam", "Khobar", "Tabuk", "Buraidah", "Khamis Mushait", "Abha"] },
    { name: "Egypt", cities: ["Cairo", "Alexandria", "Giza", "Shubra El Kheima", "Port Said", "Suez", "Luxor", "Mansoura", "Tanta", "Asyut"] },
    { name: "Morocco", cities: ["Casablanca", "Rabat", "Fes", "Marrakech", "Tangier", "Agadir", "Meknes", "Oujda", "Kenitra", "Tetouan"] },
    { name: "Australia", cities: ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide", "Gold Coast", "Canberra", "Newcastle", "Wollongong", "Hobart"] },
    { name: "Canada", cities: ["Toronto", "Montreal", "Vancouver", "Calgary", "Edmonton", "Ottawa", "Winnipeg", "Quebec City", "Hamilton", "Kitchener"] },
    { name: "Mexico", cities: ["Mexico City", "Guadalajara", "Monterrey", "Puebla", "Tijuana", "León", "Juárez", "Zapopan", "Mérida", "Cancún"] },
    { name: "Russia", cities: ["Moscow", "Saint Petersburg", "Novosibirsk", "Yekaterinburg", "Kazan", "Nizhny Novgorod", "Chelyabinsk", "Samara", "Omsk", "Rostov-on-Don"] },
    { name: "South Korea", cities: ["Seoul", "Busan", "Incheon", "Daegu", "Daejeon", "Gwangju", "Suwon", "Ulsan", "Changwon", "Goyang"] },
  ];

  const threatLevels = ["low", "medium", "high", "critical"] as const;
  const statuses = ["active", "deploying", "pending", "offline"] as const;

  const cities: any[] = [];
  let id = 1;

  // First add all predefined cities
  for (const country of countries) {
    for (const cityName of country.cities) {
      cities.push({
        id: id++,
        name: cityName,
        country: country.name,
        population: Math.floor(Math.random() * 10000000) + 100000,
        threatLevel: threatLevels[Math.floor(Math.random() * threatLevels.length)],
        status: statuses[Math.floor(Math.random() * 4) === 0 ? Math.floor(Math.random() * 4) : 0], // 75% active
        activeIncidents: Math.floor(Math.random() * 20),
        patrolUnits: Math.floor(Math.random() * 100) + 10,
        cctvCameras: Math.floor(Math.random() * 500) + 50,
        riskScore: Math.floor(Math.random() * 100),
      });
    }
  }

  // Fill remaining to reach 1000
  const additionalCities = [
    "Alpha City", "Beta Town", "Gamma Metro", "Delta Hub", "Epsilon Center",
    "Zeta District", "Eta Zone", "Theta Point", "Iota Base", "Kappa Station"
  ];

  while (cities.length < 1000) {
    const suffix = Math.floor((cities.length - 200) / 10) + 1;
    const baseCity = additionalCities[(cities.length - 200) % 10];
    const country = countries[Math.floor(Math.random() * countries.length)].name;
    
    cities.push({
      id: id++,
      name: `${baseCity} ${suffix}`,
      country,
      population: Math.floor(Math.random() * 5000000) + 50000,
      threatLevel: threatLevels[Math.floor(Math.random() * threatLevels.length)],
      status: statuses[Math.floor(Math.random() * 4) === 0 ? Math.floor(Math.random() * 4) : 0],
      activeIncidents: Math.floor(Math.random() * 15),
      patrolUnits: Math.floor(Math.random() * 80) + 5,
      cctvCameras: Math.floor(Math.random() * 300) + 20,
      riskScore: Math.floor(Math.random() * 100),
    });
  }

  return cities;
};

const allCities = generateCities();

export default function Cities() {
  const { t } = useTranslation();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [threatFilter, setThreatFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  const filteredCities = useMemo(() => {
    return allCities.filter((city) => {
      const matchesSearch = 
        city.name.toLowerCase().includes(search.toLowerCase()) ||
        city.country.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "all" || city.status === statusFilter;
      const matchesThreat = threatFilter === "all" || city.threatLevel === threatFilter;
      return matchesSearch && matchesStatus && matchesThreat;
    });
  }, [search, statusFilter, threatFilter]);

  const totalPages = Math.ceil(filteredCities.length / itemsPerPage);
  const paginatedCities = filteredCities.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const statusCounts = useMemo(() => ({
    active: allCities.filter(c => c.status === "active").length,
    deploying: allCities.filter(c => c.status === "deploying").length,
    pending: allCities.filter(c => c.status === "pending").length,
    offline: allCities.filter(c => c.status === "offline").length,
  }), []);

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <ParticleBackground />

      {/* Navigation */}
      <nav className="relative z-20 border-b border-primary/20 bg-background/80 backdrop-blur-xl">
        <div className="container flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-primary pulse-glow" />
            <span className="font-display text-xl font-bold tracking-wider text-primary">
              {t("app.name")}
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              {t("nav.dashboard")}
            </Link>
            <Link href="/cities" className="text-sm text-primary font-medium">
              {t("nav.cities")}
            </Link>
            <Link href="/map" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              {t("nav.map")}
            </Link>
            <Link href="/chat" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              {t("nav.chat")}
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <LanguageSelector />
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 container py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold text-primary mb-2">
              {t("cities.title")}
            </h1>
            <p className="text-muted-foreground">
              {t("cities.subtitle")}
            </p>
          </div>
          <Link href="/deploy">
            <Button className="btn-cyber">
              <Zap className="w-4 h-4 mr-2" />
              {t("cities.deploy")}
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="holo-card bg-card/50">
            <CardContent className="p-4 flex items-center gap-3">
              <Globe className="w-8 h-8 text-green-400" />
              <div>
                <p className="text-2xl font-display font-bold text-green-400">{statusCounts.active}</p>
                <p className="text-xs text-muted-foreground">{t("cities.filter.active")}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="holo-card bg-card/50">
            <CardContent className="p-4 flex items-center gap-3">
              <Zap className="w-8 h-8 text-yellow-400" />
              <div>
                <p className="text-2xl font-display font-bold text-yellow-400">{statusCounts.deploying}</p>
                <p className="text-xs text-muted-foreground">{t("cities.filter.deploying")}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="holo-card bg-card/50">
            <CardContent className="p-4 flex items-center gap-3">
              <AlertTriangle className="w-8 h-8 text-blue-400" />
              <div>
                <p className="text-2xl font-display font-bold text-blue-400">{statusCounts.pending}</p>
                <p className="text-xs text-muted-foreground">{t("cities.filter.pending")}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="holo-card bg-card/50">
            <CardContent className="p-4 flex items-center gap-3">
              <Globe className="w-8 h-8 text-gray-400" />
              <div>
                <p className="text-2xl font-display font-bold text-gray-400">{statusCounts.offline}</p>
                <p className="text-xs text-muted-foreground">Offline</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder={t("cities.search")}
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="pl-10 bg-background/50 border-primary/30"
            />
          </div>
          <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v); setCurrentPage(1); }}>
            <SelectTrigger className="w-[180px] bg-background/50 border-primary/30">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("cities.filter.all")}</SelectItem>
              <SelectItem value="active">{t("cities.filter.active")}</SelectItem>
              <SelectItem value="deploying">{t("cities.filter.deploying")}</SelectItem>
              <SelectItem value="pending">{t("cities.filter.pending")}</SelectItem>
              <SelectItem value="offline">Offline</SelectItem>
            </SelectContent>
          </Select>
          <Select value={threatFilter} onValueChange={(v) => { setThreatFilter(v); setCurrentPage(1); }}>
            <SelectTrigger className="w-[180px] bg-background/50 border-primary/30">
              <AlertTriangle className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Threat Level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("map.filter.all")}</SelectItem>
              <SelectItem value="low">{t("incidents.severity.low")}</SelectItem>
              <SelectItem value="medium">{t("incidents.severity.medium")}</SelectItem>
              <SelectItem value="high">{t("incidents.severity.high")}</SelectItem>
              <SelectItem value="critical">{t("incidents.severity.critical")}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Results count */}
        <p className="text-sm text-muted-foreground mb-4">
          Showing {paginatedCities.length} of {filteredCities.length} cities
        </p>

        {/* Cities Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {paginatedCities.map((city) => (
            <Card
              key={city.id}
              className="holo-card bg-card/50 hover:border-primary/50 transition-all cursor-pointer"
            >
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center justify-between">
                  <span className="font-display text-sm truncate">{city.name}</span>
                  <span className={`w-2 h-2 rounded-full ${
                    city.status === "active" ? "bg-green-400" :
                    city.status === "deploying" ? "bg-yellow-400 animate-pulse" :
                    city.status === "pending" ? "bg-blue-400" :
                    "bg-gray-400"
                  }`} />
                </CardTitle>
                <p className="text-xs text-muted-foreground">{city.country}</p>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{t("cities.threat")}</span>
                  <span className={`text-xs px-2 py-0.5 rounded ${
                    city.threatLevel === "critical" ? "threat-critical" :
                    city.threatLevel === "high" ? "threat-high" :
                    city.threatLevel === "medium" ? "threat-medium" :
                    "threat-low"
                  }`}>
                    {city.threatLevel.toUpperCase()}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div>
                    <AlertTriangle className="w-4 h-4 mx-auto text-red-400 mb-1" />
                    <p className="text-xs font-mono">{city.activeIncidents}</p>
                  </div>
                  <div>
                    <Users className="w-4 h-4 mx-auto text-primary mb-1" />
                    <p className="text-xs font-mono">{city.patrolUnits}</p>
                  </div>
                  <div>
                    <Camera className="w-4 h-4 mx-auto text-primary mb-1" />
                    <p className="text-xs font-mono">{city.cctvCameras}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="border-primary/30"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <span className="text-sm text-muted-foreground px-4">
            Page {currentPage} of {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="border-primary/30"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </main>
    </div>
  );
}
