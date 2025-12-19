import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LanguageSelector } from "@/components/LanguageSelector";
import { ParticleBackground } from "@/components/ParticleBackground";
import {
  Shield,
  Search,
  AlertTriangle,
  MapPin,
  Clock,
  User,
  Filter,
  ChevronDown,
  Eye,
  MessageSquare,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Sample incidents data
const incidentsData = [
  {
    id: "INC-2024-001",
    type: "corruption",
    title: "Government Official Bribery Report",
    city: "Sayada",
    country: "Tunisia",
    severity: "critical",
    status: "investigating",
    reportedAt: "2024-12-19T10:30:00Z",
    description: "Anonymous report of systematic bribery involving local officials.",
    witnesses: 3,
    evidence: 5,
  },
  {
    id: "INC-2024-002",
    type: "robbery",
    title: "Armed Robbery at Commercial District",
    city: "New York",
    country: "USA",
    severity: "high",
    status: "active",
    reportedAt: "2024-12-19T09:15:00Z",
    description: "Multiple armed individuals reported at downtown commercial area.",
    witnesses: 12,
    evidence: 8,
  },
  {
    id: "INC-2024-003",
    type: "assault",
    title: "Assault Near Metro Station",
    city: "Paris",
    country: "France",
    severity: "medium",
    status: "resolved",
    reportedAt: "2024-12-19T08:45:00Z",
    description: "Physical assault reported near Châtelet metro station.",
    witnesses: 5,
    evidence: 3,
  },
  {
    id: "INC-2024-004",
    type: "fraud",
    title: "Financial Fraud Scheme Detected",
    city: "London",
    country: "UK",
    severity: "high",
    status: "investigating",
    reportedAt: "2024-12-19T07:20:00Z",
    description: "Large-scale financial fraud affecting multiple victims.",
    witnesses: 8,
    evidence: 15,
  },
  {
    id: "INC-2024-005",
    type: "threat",
    title: "Cyber Threat Alert",
    city: "Tokyo",
    country: "Japan",
    severity: "critical",
    status: "active",
    reportedAt: "2024-12-19T06:00:00Z",
    description: "Critical infrastructure cyber attack detected.",
    witnesses: 0,
    evidence: 20,
  },
  {
    id: "INC-2024-006",
    type: "vandalism",
    title: "Public Property Vandalism",
    city: "Berlin",
    country: "Germany",
    severity: "low",
    status: "resolved",
    reportedAt: "2024-12-18T22:30:00Z",
    description: "Graffiti and damage to public monuments.",
    witnesses: 2,
    evidence: 4,
  },
  {
    id: "INC-2024-007",
    type: "corruption",
    title: "Police Misconduct Report",
    city: "Cairo",
    country: "Egypt",
    severity: "high",
    status: "investigating",
    reportedAt: "2024-12-18T20:15:00Z",
    description: "Multiple reports of police abuse of power.",
    witnesses: 15,
    evidence: 7,
  },
  {
    id: "INC-2024-008",
    type: "robbery",
    title: "Bank Heist Attempt",
    city: "Dubai",
    country: "UAE",
    severity: "critical",
    status: "resolved",
    reportedAt: "2024-12-18T18:00:00Z",
    description: "Attempted armed robbery at central bank branch.",
    witnesses: 20,
    evidence: 12,
  },
];

export default function Incidents() {
  const { t } = useTranslation();
  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedIncident, setSelectedIncident] = useState<typeof incidentsData[0] | null>(null);

  const filteredIncidents = incidentsData.filter((incident) => {
    const matchesSearch =
      incident.title.toLowerCase().includes(search.toLowerCase()) ||
      incident.city.toLowerCase().includes(search.toLowerCase()) ||
      incident.id.toLowerCase().includes(search.toLowerCase());
    const matchesSeverity = severityFilter === "all" || incident.severity === severityFilter;
    const matchesStatus = statusFilter === "all" || incident.status === statusFilter;
    return matchesSearch && matchesSeverity && matchesStatus;
  });

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    if (hours < 1) return "Just now";
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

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
            <Link href="/cities" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              {t("nav.cities")}
            </Link>
            <Link href="/incidents" className="text-sm text-primary font-medium">
              {t("nav.incidents")}
            </Link>
            <Link href="/map" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              {t("nav.map")}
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
              {t("incidents.title")}
            </h1>
            <p className="text-muted-foreground">
              {t("incidents.subtitle")}
            </p>
          </div>
          <Link href="/report">
            <Button className="bg-red-500 hover:bg-red-600">
              <AlertTriangle className="w-4 h-4 mr-2" />
              {t("incidents.report")}
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="holo-card bg-card/50">
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-display font-bold text-red-400">
                {incidentsData.filter(i => i.severity === "critical").length}
              </p>
              <p className="text-xs text-muted-foreground">{t("incidents.severity.critical")}</p>
            </CardContent>
          </Card>
          <Card className="holo-card bg-card/50">
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-display font-bold text-orange-400">
                {incidentsData.filter(i => i.severity === "high").length}
              </p>
              <p className="text-xs text-muted-foreground">{t("incidents.severity.high")}</p>
            </CardContent>
          </Card>
          <Card className="holo-card bg-card/50">
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-display font-bold text-yellow-400">
                {incidentsData.filter(i => i.status === "investigating").length}
              </p>
              <p className="text-xs text-muted-foreground">{t("incidents.status.investigating")}</p>
            </CardContent>
          </Card>
          <Card className="holo-card bg-card/50">
            <CardContent className="p-4 text-center">
              <p className="text-3xl font-display font-bold text-green-400">
                {incidentsData.filter(i => i.status === "resolved").length}
              </p>
              <p className="text-xs text-muted-foreground">{t("incidents.status.resolved")}</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder={t("incidents.search")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-background/50 border-primary/30"
            />
          </div>
          <Select value={severityFilter} onValueChange={setSeverityFilter}>
            <SelectTrigger className="w-[180px] bg-background/50 border-primary/30">
              <AlertTriangle className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Severity" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("map.filter.all")}</SelectItem>
              <SelectItem value="critical">{t("incidents.severity.critical")}</SelectItem>
              <SelectItem value="high">{t("incidents.severity.high")}</SelectItem>
              <SelectItem value="medium">{t("incidents.severity.medium")}</SelectItem>
              <SelectItem value="low">{t("incidents.severity.low")}</SelectItem>
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px] bg-background/50 border-primary/30">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("cities.filter.all")}</SelectItem>
              <SelectItem value="active">{t("incidents.status.active")}</SelectItem>
              <SelectItem value="investigating">{t("incidents.status.investigating")}</SelectItem>
              <SelectItem value="resolved">{t("incidents.status.resolved")}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Incidents List */}
        <div className="space-y-4">
          {filteredIncidents.map((incident) => (
            <Card
              key={incident.id}
              className={`holo-card bg-card/50 cursor-pointer transition-all hover:border-primary/50 ${
                selectedIncident?.id === incident.id ? "border-primary" : ""
              }`}
              onClick={() => setSelectedIncident(incident)}
            >
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className={`w-3 h-3 rounded-full mt-1.5 ${
                      incident.severity === "critical" ? "bg-red-500 animate-pulse" :
                      incident.severity === "high" ? "bg-orange-500" :
                      incident.severity === "medium" ? "bg-yellow-500" :
                      "bg-green-500"
                    }`} />
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-muted-foreground">{incident.id}</span>
                        <span className={`text-xs px-2 py-0.5 rounded ${
                          incident.severity === "critical" ? "threat-critical" :
                          incident.severity === "high" ? "threat-high" :
                          incident.severity === "medium" ? "threat-medium" :
                          "threat-low"
                        }`}>
                          {incident.severity.toUpperCase()}
                        </span>
                        <span className={`text-xs px-2 py-0.5 rounded badge-cyber ${
                          incident.status === "active" ? "text-green-400 border-green-400/30" :
                          incident.status === "investigating" ? "text-yellow-400 border-yellow-400/30" :
                          "text-blue-400 border-blue-400/30"
                        }`}>
                          {incident.status.toUpperCase()}
                        </span>
                      </div>
                      <h3 className="font-display font-medium text-lg">{incident.title}</h3>
                      <p className="text-sm text-muted-foreground">{incident.description}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground pt-2">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {incident.city}, {incident.country}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {formatTime(incident.reportedAt)}
                        </span>
                        <span className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {incident.witnesses} witnesses
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="w-3 h-3" />
                          {incident.evidence} evidence
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="border-primary/30">
                      <Eye className="w-4 h-4 mr-1" />
                      {t("common.view")}
                    </Button>
                    <Button variant="outline" size="sm" className="border-primary/30">
                      <MessageSquare className="w-4 h-4 mr-1" />
                      {t("nav.chat")}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredIncidents.length === 0 && (
          <Card className="holo-card bg-card/50">
            <CardContent className="p-12 text-center">
              <AlertTriangle className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">{t("incidents.noResults")}</p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
