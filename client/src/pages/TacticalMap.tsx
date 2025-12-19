import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LanguageSelector } from "@/components/LanguageSelector";
import {
  Shield,
  AlertTriangle,
  MapPin,
  Activity,
  Layers,
  ZoomIn,
  ZoomOut,
  Maximize,
  Filter,
  Radio,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Simulated live incidents for map
const liveIncidents = [
  { id: 1, lat: 35.8, lng: 10.6, city: "Sayada", type: "corruption", severity: "critical" },
  { id: 2, lat: 40.7, lng: -74.0, city: "New York", type: "robbery", severity: "high" },
  { id: 3, lat: 51.5, lng: -0.1, city: "London", type: "fraud", severity: "high" },
  { id: 4, lat: 48.9, lng: 2.3, city: "Paris", type: "assault", severity: "medium" },
  { id: 5, lat: 35.7, lng: 139.7, city: "Tokyo", type: "cyber", severity: "critical" },
  { id: 6, lat: 52.5, lng: 13.4, city: "Berlin", type: "vandalism", severity: "low" },
  { id: 7, lat: 25.2, lng: 55.3, city: "Dubai", type: "robbery", severity: "high" },
  { id: 8, lat: 30.0, lng: 31.2, city: "Cairo", type: "corruption", severity: "high" },
  { id: 9, lat: -23.5, lng: -46.6, city: "São Paulo", type: "assault", severity: "medium" },
  { id: 10, lat: 19.4, lng: -99.1, city: "Mexico City", type: "robbery", severity: "high" },
];

// SVG World Map Component
function WorldMapSVG({ incidents, filter }: { incidents: typeof liveIncidents; filter: string }) {
  const [hoveredIncident, setHoveredIncident] = useState<typeof liveIncidents[0] | null>(null);

  // Convert lat/lng to SVG coordinates (simple mercator projection)
  const latLngToXY = (lat: number, lng: number) => {
    const x = ((lng + 180) / 360) * 1000;
    const y = ((90 - lat) / 180) * 500;
    return { x, y };
  };

  const filteredIncidents = filter === "all" 
    ? incidents 
    : incidents.filter(i => i.severity === filter);

  return (
    <div className="relative w-full h-full">
      <svg
        viewBox="0 0 1000 500"
        className="w-full h-full"
        style={{ background: "transparent" }}
      >
        {/* Grid lines */}
        <defs>
          <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(0,255,255,0.1)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />

        {/* Simplified continent outlines */}
        <g fill="none" stroke="rgba(0,255,255,0.3)" strokeWidth="1">
          {/* North America */}
          <path d="M 100,100 L 150,80 200,90 250,100 280,130 290,180 270,220 230,230 180,210 140,180 120,140 Z" />
          {/* South America */}
          <path d="M 230,250 L 260,260 280,300 290,350 270,400 240,420 210,390 200,340 210,290 Z" />
          {/* Europe */}
          <path d="M 450,100 L 480,90 520,95 550,110 540,140 510,150 470,145 450,130 Z" />
          {/* Africa */}
          <path d="M 450,180 L 500,170 540,200 550,260 530,320 490,350 450,340 430,290 440,230 Z" />
          {/* Asia */}
          <path d="M 560,80 L 650,70 750,90 820,120 850,180 830,220 780,200 700,190 620,170 580,140 Z" />
          {/* Australia */}
          <path d="M 780,320 L 830,310 870,330 880,370 850,400 800,390 770,360 Z" />
        </g>

        {/* Incident markers */}
        {filteredIncidents.map((incident) => {
          const { x, y } = latLngToXY(incident.lat, incident.lng);
          const color = 
            incident.severity === "critical" ? "#ef4444" :
            incident.severity === "high" ? "#f97316" :
            incident.severity === "medium" ? "#eab308" :
            "#22c55e";

          return (
            <g
              key={incident.id}
              onMouseEnter={() => setHoveredIncident(incident)}
              onMouseLeave={() => setHoveredIncident(null)}
              style={{ cursor: "pointer" }}
            >
              {/* Pulse animation */}
              <circle
                cx={x}
                cy={y}
                r="15"
                fill={color}
                opacity="0.3"
              >
                <animate
                  attributeName="r"
                  values="10;20;10"
                  dur="2s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values="0.3;0.1;0.3"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </circle>
              {/* Main marker */}
              <circle
                cx={x}
                cy={y}
                r="6"
                fill={color}
                stroke="white"
                strokeWidth="1"
              />
            </g>
          );
        })}
      </svg>

      {/* Hover tooltip */}
      {hoveredIncident && (
        <div
          className="absolute z-50 p-3 glass-card rounded-sm text-sm pointer-events-none"
          style={{
            left: `${((hoveredIncident.lng + 180) / 360) * 100}%`,
            top: `${((90 - hoveredIncident.lat) / 180) * 100}%`,
            transform: "translate(-50%, -120%)",
          }}
        >
          <p className="font-display font-bold text-primary">{hoveredIncident.city}</p>
          <p className="text-xs text-muted-foreground capitalize">{hoveredIncident.type}</p>
          <span className={`text-xs px-2 py-0.5 rounded ${
            hoveredIncident.severity === "critical" ? "threat-critical" :
            hoveredIncident.severity === "high" ? "threat-high" :
            hoveredIncident.severity === "medium" ? "threat-medium" :
            "threat-low"
          }`}>
            {hoveredIncident.severity.toUpperCase()}
          </span>
        </div>
      )}
    </div>
  );
}

export default function TacticalMap() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState("all");
  const [liveCount, setLiveCount] = useState(0);

  // Simulate live updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveCount((c) => c + Math.floor(Math.random() * 3));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      {/* Cyber grid background */}
      <div className="absolute inset-0 cyber-grid opacity-50" />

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
            <Link href="/cities" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              {t("nav.cities")}
            </Link>
            <Link href="/map" className="text-sm text-primary font-medium">
              {t("nav.map")}
            </Link>
            <Link href="/incidents" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              {t("nav.incidents")}
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <LanguageSelector />
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 h-[calc(100vh-4rem)]">
        {/* Map Header */}
        <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Card className="holo-card bg-card/90 backdrop-blur-xl">
              <CardContent className="p-3 flex items-center gap-3">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                <span className="font-mono text-sm text-primary">{t("map.liveFeed")}</span>
                <span className="font-mono text-xs text-muted-foreground">
                  {liveIncidents.length + liveCount} {t("map.activeIncidents")}
                </span>
              </CardContent>
            </Card>
          </div>

          <div className="flex items-center gap-2">
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-[150px] bg-card/90 backdrop-blur-xl border-primary/30">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("map.filter.all")}</SelectItem>
                <SelectItem value="critical">{t("incidents.severity.critical")}</SelectItem>
                <SelectItem value="high">{t("incidents.severity.high")}</SelectItem>
                <SelectItem value="medium">{t("incidents.severity.medium")}</SelectItem>
                <SelectItem value="low">{t("incidents.severity.low")}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Map Container */}
        <div className="absolute inset-0 pt-16">
          <WorldMapSVG incidents={liveIncidents} filter={filter} />
        </div>

        {/* Map Controls */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-2">
          <Button variant="outline" size="icon" className="bg-card/90 backdrop-blur-xl border-primary/30">
            <ZoomIn className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="icon" className="bg-card/90 backdrop-blur-xl border-primary/30">
            <ZoomOut className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="icon" className="bg-card/90 backdrop-blur-xl border-primary/30">
            <Layers className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="icon" className="bg-card/90 backdrop-blur-xl border-primary/30">
            <Maximize className="w-4 h-4" />
          </Button>
        </div>

        {/* Legend */}
        <Card className="absolute bottom-4 left-4 z-20 holo-card bg-card/90 backdrop-blur-xl">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-display">{t("map.legend")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
              <span className="text-xs">{t("incidents.severity.critical")}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-orange-500" />
              <span className="text-xs">{t("incidents.severity.high")}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <span className="text-xs">{t("incidents.severity.medium")}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-xs">{t("incidents.severity.low")}</span>
            </div>
          </CardContent>
        </Card>

        {/* Stats Panel */}
        <Card className="absolute bottom-4 right-4 z-20 holo-card bg-card/90 backdrop-blur-xl w-64">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-display flex items-center gap-2">
              <Activity className="w-4 h-4 text-primary" />
              {t("map.stats")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground">{t("status.cities")}</span>
              <span className="font-mono text-sm text-primary">1,000</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground">{t("map.activeIncidents")}</span>
              <span className="font-mono text-sm text-red-400">{liveIncidents.length}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground">{t("cities.patrols")}</span>
              <span className="font-mono text-sm text-green-400">4,892</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground">{t("home.stats.response")}</span>
              <span className="font-mono text-sm text-yellow-400">45s</span>
            </div>
          </CardContent>
        </Card>

        {/* Scan line effect */}
        <div className="absolute inset-0 pointer-events-none scan-line overflow-hidden" />
      </main>
    </div>
  );
}
