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
  Eye,
  Search,
  AlertTriangle,
  User,
  Building,
  FileText,
  Lock,
  TrendingUp,
  TrendingDown,
  Clock,
  MapPin,
} from "lucide-react";
import { Progress } from "@/components/ui/progress";

// Sample authority data
const authorities = [
  {
    id: 1,
    name: "Ministry of Interior",
    country: "Tunisia",
    type: "government",
    trustScore: 45,
    trend: "down",
    reports: 127,
    verified: 89,
    lastReport: "2 hours ago",
    status: "under_watch",
  },
  {
    id: 2,
    name: "Metropolitan Police",
    country: "UK",
    type: "police",
    trustScore: 72,
    trend: "up",
    reports: 45,
    verified: 38,
    lastReport: "5 hours ago",
    status: "monitored",
  },
  {
    id: 3,
    name: "City Council",
    country: "USA",
    type: "government",
    trustScore: 58,
    trend: "stable",
    reports: 89,
    verified: 67,
    lastReport: "1 day ago",
    status: "monitored",
  },
  {
    id: 4,
    name: "National Guard",
    country: "France",
    type: "military",
    trustScore: 81,
    trend: "up",
    reports: 23,
    verified: 21,
    lastReport: "3 days ago",
    status: "trusted",
  },
  {
    id: 5,
    name: "Tax Authority",
    country: "Germany",
    type: "government",
    trustScore: 34,
    trend: "down",
    reports: 156,
    verified: 134,
    lastReport: "6 hours ago",
    status: "under_watch",
  },
  {
    id: 6,
    name: "Border Control",
    country: "UAE",
    type: "security",
    trustScore: 67,
    trend: "stable",
    reports: 34,
    verified: 28,
    lastReport: "12 hours ago",
    status: "monitored",
  },
];

const recentReports = [
  {
    id: 1,
    authority: "Ministry of Interior",
    type: "Bribery",
    status: "verified",
    time: "2 hours ago",
    severity: "critical",
  },
  {
    id: 2,
    authority: "Metropolitan Police",
    type: "Misconduct",
    status: "investigating",
    time: "5 hours ago",
    severity: "high",
  },
  {
    id: 3,
    authority: "Tax Authority",
    type: "Fraud",
    status: "verified",
    time: "6 hours ago",
    severity: "high",
  },
  {
    id: 4,
    authority: "City Council",
    type: "Nepotism",
    status: "pending",
    time: "1 day ago",
    severity: "medium",
  },
];

export default function AuthorityWatch() {
  const { t } = useTranslation();
  const [search, setSearch] = useState("");

  const filteredAuthorities = authorities.filter(
    (auth) =>
      auth.name.toLowerCase().includes(search.toLowerCase()) ||
      auth.country.toLowerCase().includes(search.toLowerCase())
  );

  const getTrustColor = (score: number) => {
    if (score >= 70) return "text-green-400";
    if (score >= 50) return "text-yellow-400";
    return "text-red-400";
  };

  const getTrustBg = (score: number) => {
    if (score >= 70) return "bg-green-400";
    if (score >= 50) return "bg-yellow-400";
    return "bg-red-400";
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
            <Link href="/authority" className="text-sm text-primary font-medium">
              {t("nav.authority")}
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
            <h1 className="font-display text-3xl font-bold text-primary mb-2 flex items-center gap-3">
              <Eye className="w-8 h-8" />
              {t("authority.title")}
            </h1>
            <p className="text-muted-foreground">
              {t("authority.description")}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="badge-cyber flex items-center gap-1">
              <Lock className="w-3 h-3" />
              {t("authority.encrypted")}
            </span>
            <span className="badge-cyber flex items-center gap-1">
              <User className="w-3 h-3" />
              {t("authority.anonymous")}
            </span>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-8">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder={t("authority.search")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 bg-background/50 border-primary/30 max-w-md"
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Authorities List */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-display text-xl font-bold mb-4">{t("authority.monitored")}</h2>
            {filteredAuthorities.map((auth) => (
              <Card key={auth.id} className="holo-card bg-card/50 hover:border-primary/50 transition-all">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-sm bg-primary/10">
                        {auth.type === "government" && <Building className="w-6 h-6 text-primary" />}
                        {auth.type === "police" && <Shield className="w-6 h-6 text-primary" />}
                        {auth.type === "military" && <Shield className="w-6 h-6 text-primary" />}
                        {auth.type === "security" && <Eye className="w-6 h-6 text-primary" />}
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-lg">{auth.name}</h3>
                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {auth.country}
                        </p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <FileText className="w-3 h-3" />
                            {auth.reports} reports
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {auth.lastReport}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`text-2xl font-display font-bold ${getTrustColor(auth.trustScore)}`}>
                          {auth.trustScore}%
                        </span>
                        {auth.trend === "up" && <TrendingUp className="w-4 h-4 text-green-400" />}
                        {auth.trend === "down" && <TrendingDown className="w-4 h-4 text-red-400" />}
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">{t("authority.trust")}</p>
                      <Progress value={auth.trustScore} className={`h-2 ${getTrustBg(auth.trustScore)}`} />
                      <span className={`text-xs mt-2 inline-block px-2 py-0.5 rounded ${
                        auth.status === "trusted" ? "threat-low" :
                        auth.status === "monitored" ? "threat-medium" :
                        "threat-high"
                      }`}>
                        {auth.status.replace("_", " ").toUpperCase()}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Recent Reports */}
          <div>
            <Card className="holo-card bg-card/50 sticky top-4">
              <CardHeader className="border-b border-primary/20">
                <CardTitle className="font-display flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-400" />
                  {t("authority.recent")}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-primary/10">
                  {recentReports.map((report) => (
                    <div key={report.id} className="p-4 hover:bg-primary/5 transition-colors">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-medium text-sm">{report.authority}</p>
                          <p className="text-xs text-muted-foreground">{report.type}</p>
                        </div>
                        <span className={`text-xs px-2 py-0.5 rounded ${
                          report.severity === "critical" ? "threat-critical" :
                          report.severity === "high" ? "threat-high" :
                          "threat-medium"
                        }`}>
                          {report.severity.toUpperCase()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <span className={`text-xs ${
                          report.status === "verified" ? "text-green-400" :
                          report.status === "investigating" ? "text-yellow-400" :
                          "text-blue-400"
                        }`}>
                          {report.status}
                        </span>
                        <span className="text-xs text-muted-foreground">{report.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-4 border-t border-primary/20">
                  <Link href="/report">
                    <Button className="w-full bg-red-500 hover:bg-red-600">
                      <AlertTriangle className="w-4 h-4 mr-2" />
                      {t("authority.submit")}
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
