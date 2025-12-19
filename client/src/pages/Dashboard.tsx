import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LanguageSelector } from "@/components/LanguageSelector";
import { ParticleBackground } from "@/components/ParticleBackground";
import {
  Shield,
  Activity,
  MapPin,
  AlertTriangle,
  Users,
  Eye,
  MessageSquare,
  TrendingUp,
  Globe,
  Zap,
  Clock,
  CheckCircle,
} from "lucide-react";

export default function Dashboard() {
  const { t } = useTranslation();

  const stats = [
    { label: t("status.cities"), value: "1,000", icon: Globe, color: "text-primary" },
    { label: t("cities.incidents"), value: "127", icon: AlertTriangle, color: "text-red-400" },
    { label: t("cities.patrols"), value: "4,892", icon: Users, color: "text-green-400" },
    { label: t("home.stats.response"), value: "45s", icon: Clock, color: "text-yellow-400" },
  ];

  const recentIncidents = [
    { id: 1, type: "robbery", city: "New York", severity: "high", time: "2 min ago" },
    { id: 2, type: "corruption", city: "London", severity: "critical", time: "5 min ago" },
    { id: 3, type: "assault", city: "Tokyo", severity: "medium", time: "12 min ago" },
    { id: 4, type: "threat", city: "Paris", severity: "low", time: "18 min ago" },
    { id: 5, type: "fraud", city: "Berlin", severity: "high", time: "25 min ago" },
  ];

  const topCities = [
    { name: "Sayada", country: "Tunisia", threat: "critical", incidents: 12 },
    { name: "New York", country: "USA", threat: "high", incidents: 8 },
    { name: "London", country: "UK", threat: "high", incidents: 6 },
    { name: "Tokyo", country: "Japan", threat: "medium", incidents: 4 },
    { name: "Paris", country: "France", threat: "medium", incidents: 3 },
  ];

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
            <Link href="/dashboard" className="text-sm text-primary font-medium">
              {t("nav.dashboard")}
            </Link>
            <Link href="/cities" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              {t("nav.cities")}
            </Link>
            <Link href="/map" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              {t("nav.map")}
            </Link>
            <Link href="/incidents" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              {t("nav.incidents")}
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
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold text-primary mb-2">
              {t("nav.dashboard")}
            </h1>
            <p className="text-muted-foreground">
              {t("app.tagline")}
            </p>
          </div>
          <div className="flex gap-3">
            <Link href="/report">
              <Button className="bg-red-500 hover:bg-red-600">
                <AlertTriangle className="w-4 h-4 mr-2" />
                {t("incidents.report")}
              </Button>
            </Link>
            <Link href="/deploy">
              <Button className="btn-cyber">
                <Zap className="w-4 h-4 mr-2" />
                {t("cities.deploy")}
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="holo-card bg-card/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                    <p className={`text-3xl font-display font-bold ${stat.color}`}>
                      {stat.value}
                    </p>
                  </div>
                  <stat.icon className={`w-10 h-10 ${stat.color} opacity-50`} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Recent Incidents */}
          <Card className="lg:col-span-2 holo-card bg-card/50">
            <CardHeader className="border-b border-primary/20">
              <CardTitle className="flex items-center gap-2 font-display">
                <Activity className="w-5 h-5 text-primary" />
                {t("incidents.feed")}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-primary/10">
                {recentIncidents.map((incident) => (
                  <div
                    key={incident.id}
                    className="p-4 flex items-center justify-between hover:bg-primary/5 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-2 h-2 rounded-full ${
                        incident.severity === "critical" ? "bg-red-500 animate-pulse" :
                        incident.severity === "high" ? "bg-orange-500" :
                        incident.severity === "medium" ? "bg-yellow-500" :
                        "bg-green-500"
                      }`} />
                      <div>
                        <p className="font-medium capitalize">{incident.type}</p>
                        <p className="text-sm text-muted-foreground">{incident.city}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`text-xs px-2 py-1 rounded ${
                        incident.severity === "critical" ? "threat-critical" :
                        incident.severity === "high" ? "threat-high" :
                        incident.severity === "medium" ? "threat-medium" :
                        "threat-low"
                      }`}>
                        {incident.severity.toUpperCase()}
                      </span>
                      <p className="text-xs text-muted-foreground mt-1">{incident.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-primary/20">
                <Link href="/incidents">
                  <Button variant="outline" className="w-full border-primary/30">
                    {t("common.view")} {t("nav.incidents")}
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Top Threat Cities */}
          <Card className="holo-card bg-card/50">
            <CardHeader className="border-b border-primary/20">
              <CardTitle className="flex items-center gap-2 font-display">
                <MapPin className="w-5 h-5 text-red-400" />
                Top Threat Cities
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-primary/10">
                {topCities.map((city, index) => (
                  <div
                    key={index}
                    className="p-4 flex items-center justify-between hover:bg-primary/5 transition-colors"
                  >
                    <div>
                      <p className="font-medium">{city.name}</p>
                      <p className="text-sm text-muted-foreground">{city.country}</p>
                    </div>
                    <div className="text-right">
                      <span className={`text-xs px-2 py-1 rounded ${
                        city.threat === "critical" ? "threat-critical" :
                        city.threat === "high" ? "threat-high" :
                        "threat-medium"
                      }`}>
                        {city.incidents} incidents
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-primary/20">
                <Link href="/cities">
                  <Button variant="outline" className="w-full border-primary/30">
                    {t("common.view")} {t("nav.cities")}
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-4 gap-4 mt-8">
          <Link href="/map">
            <Card className="holo-card bg-card/50 hover:border-primary/50 transition-all cursor-pointer">
              <CardContent className="p-6 flex items-center gap-4">
                <MapPin className="w-8 h-8 text-primary" />
                <div>
                  <p className="font-display font-medium">{t("nav.map")}</p>
                  <p className="text-xs text-muted-foreground">{t("map.liveFeed")}</p>
                </div>
              </CardContent>
            </Card>
          </Link>
          <Link href="/authority">
            <Card className="holo-card bg-card/50 hover:border-primary/50 transition-all cursor-pointer">
              <CardContent className="p-6 flex items-center gap-4">
                <Eye className="w-8 h-8 text-primary" />
                <div>
                  <p className="font-display font-medium">{t("nav.authority")}</p>
                  <p className="text-xs text-muted-foreground">{t("authority.encrypted")}</p>
                </div>
              </CardContent>
            </Card>
          </Link>
          <Link href="/chat">
            <Card className="holo-card bg-card/50 hover:border-primary/50 transition-all cursor-pointer">
              <CardContent className="p-6 flex items-center gap-4">
                <MessageSquare className="w-8 h-8 text-primary" />
                <div>
                  <p className="font-display font-medium">{t("nav.chat")}</p>
                  <p className="text-xs text-muted-foreground">{t("chat.encrypted")}</p>
                </div>
              </CardContent>
            </Card>
          </Link>
          <Link href="/deploy">
            <Card className="holo-card bg-card/50 hover:border-primary/50 transition-all cursor-pointer">
              <CardContent className="p-6 flex items-center gap-4">
                <Zap className="w-8 h-8 text-primary" />
                <div>
                  <p className="font-display font-medium">{t("nav.deploy")}</p>
                  <p className="text-xs text-muted-foreground">{t("features.deploy")}</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>
      </main>
    </div>
  );
}
