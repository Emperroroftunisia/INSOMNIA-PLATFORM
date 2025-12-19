import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LanguageSelector } from "@/components/LanguageSelector";
import { ParticleBackground } from "@/components/ParticleBackground";
import {
  Shield,
  Eye,
  MessageSquare,
  Rocket,
  Activity,
  Cpu,
  Globe,
  Lock,
  AlertTriangle,
  MapPin,
  Users,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";

// Live status indicator
function StatusIndicator() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center gap-2 text-xs font-mono">
      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(74,222,128,0.5)]" />
      <span className="text-primary">{time.toLocaleTimeString()}</span>
    </div>
  );
}

// Animated counter
function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <span className="font-display text-4xl md:text-5xl text-primary neon-glow-subtle">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function Home() {
  const { t } = useTranslation();

  const features = [
    {
      icon: Activity,
      title: t("features.realtime"),
      description: t("features.realtime.desc"),
    },
    {
      icon: Cpu,
      title: t("features.ai"),
      description: t("features.ai.desc"),
    },
    {
      icon: Lock,
      title: t("features.anonymous"),
      description: t("features.anonymous.desc"),
    },
    {
      icon: MessageSquare,
      title: t("features.multichat"),
      description: t("features.multichat.desc"),
    },
    {
      icon: Rocket,
      title: t("features.deploy"),
      description: t("features.deploy.desc"),
    },
    {
      icon: Eye,
      title: t("features.authority"),
      description: t("features.authority.desc"),
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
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
            <Link href="/map" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              {t("nav.map")}
            </Link>
            <Link href="/chat" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              {t("nav.chat")}
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <LanguageSelector />
            <Link href="/deploy">
              <Button className="btn-cyber font-display tracking-wider">
                {t("home.hero.cta")}
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 py-20 md:py-32">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            {/* Status Bar */}
            <div className="flex justify-center gap-4 flex-wrap">
              <div className="holo-card px-4 py-2 flex items-center gap-2">
                <Activity className="w-4 h-4 text-green-400" />
                <span className="text-xs font-mono text-green-400">{t("status.active")}</span>
              </div>
              <div className="holo-card px-4 py-2 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-orange-400 animate-pulse" />
                <span className="text-xs font-mono text-orange-400">{t("status.threat")}</span>
              </div>
              <div className="holo-card px-4 py-2">
                <StatusIndicator />
              </div>
            </div>

            {/* Main Title */}
            <div className="space-y-4">
              <h1 className="font-display text-6xl md:text-8xl font-black tracking-wider text-primary neon-glow">
                {t("home.hero.title")}
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground tracking-[0.3em] uppercase font-mono">
                {t("home.hero.subtitle")}
              </p>
            </div>

            {/* Description */}
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {t("home.hero.description")}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/deploy">
                <Button size="lg" className="btn-cyber font-display tracking-wider px-8 py-6 text-lg">
                  <Rocket className="w-5 h-5 mr-2" />
                  {t("home.hero.cta")}
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button size="lg" variant="outline" className="font-display tracking-wider px-8 py-6 text-lg border-primary/50 hover:bg-primary/10">
                  <Globe className="w-5 h-5 mr-2" />
                  {t("home.hero.explore")}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 py-16 border-y border-primary/20 bg-background/50 backdrop-blur-sm">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center space-y-2">
              <AnimatedCounter target={1000} />
              <p className="text-sm text-muted-foreground uppercase tracking-wider">{t("home.stats.cities")}</p>
            </div>
            <div className="text-center space-y-2">
              <AnimatedCounter target={847293} />
              <p className="text-sm text-muted-foreground uppercase tracking-wider">{t("home.stats.incidents")}</p>
            </div>
            <div className="text-center space-y-2">
              <AnimatedCounter target={45} suffix="s" />
              <p className="text-sm text-muted-foreground uppercase tracking-wider">{t("home.stats.response")}</p>
            </div>
            <div className="text-center space-y-2">
              <AnimatedCounter target={99} suffix="%" />
              <p className="text-sm text-muted-foreground uppercase tracking-wider">{t("home.stats.uptime")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 py-20">
        <div className="container">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-12 text-primary">
            {t("features.title")}
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="holo-card bg-card/50 border-primary/20 hover:border-primary/50 transition-all duration-300 hover:scale-[1.02]"
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-lg">
                    <feature.icon className="w-6 h-6 text-primary pulse-glow" />
                    <span className="font-display tracking-wider">{feature.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Access Cards */}
      <section className="relative z-10 py-20 border-t border-primary/20">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Tactical Map */}
            <Link href="/map">
              <Card className="group cursor-pointer h-full holo-card overflow-hidden relative transition-all duration-500 hover:scale-[1.02]">
                <div className="absolute inset-0 data-stream opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <CardHeader className="relative z-10 border-b border-primary/20 pb-3">
                  <CardTitle className="flex items-center gap-3 text-xl uppercase font-display tracking-wider">
                    <MapPin className="w-6 h-6 text-red-400 pulse-glow" />
                    <span className="text-primary">{t("map.title")}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="relative z-10 pt-4">
                  <p className="text-sm text-muted-foreground">{t("map.description")}</p>
                  <div className="flex gap-2 pt-4">
                    <span className="badge-alert">{t("map.liveFeed")}</span>
                    <span className="badge-cyber">{t("map.dataLinked")}</span>
                  </div>
                </CardContent>
              </Card>
            </Link>

            {/* Authority Watch */}
            <Link href="/authority">
              <Card className="group cursor-pointer h-full holo-card overflow-hidden relative transition-all duration-500 hover:scale-[1.02]">
                <div className="absolute inset-0 data-stream opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <CardHeader className="relative z-10 border-b border-primary/20 pb-3">
                  <CardTitle className="flex items-center gap-3 text-xl uppercase font-display tracking-wider">
                    <Eye className="w-6 h-6 text-primary pulse-glow" />
                    <span className="text-primary">{t("authority.title")}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="relative z-10 pt-4">
                  <p className="text-sm text-muted-foreground">{t("authority.description")}</p>
                  <div className="flex gap-2 pt-4">
                    <span className="badge-cyber">{t("authority.encrypted")}</span>
                    <span className="badge-cyber">{t("authority.anonymous")}</span>
                  </div>
                </CardContent>
              </Card>
            </Link>

            {/* Secure Chat */}
            <Link href="/chat">
              <Card className="group cursor-pointer h-full holo-card overflow-hidden relative transition-all duration-500 hover:scale-[1.02]">
                <div className="absolute inset-0 data-stream opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <CardHeader className="relative z-10 border-b border-primary/20 pb-3">
                  <CardTitle className="flex items-center gap-3 text-xl uppercase font-display tracking-wider">
                    <MessageSquare className="w-6 h-6 text-primary pulse-glow" />
                    <span className="text-primary">{t("chat.title")}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="relative z-10 pt-4">
                  <p className="text-sm text-muted-foreground">
                    WhatsApp, Telegram, Facebook - {t("chat.encrypted")}
                  </p>
                  <div className="flex gap-2 pt-4">
                    <span className="badge-cyber">{t("chat.whatsapp")}</span>
                    <span className="badge-cyber">{t("chat.telegram")}</span>
                    <span className="badge-cyber">{t("chat.facebook")}</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Report CTA */}
      <section className="relative z-10 py-16">
        <div className="container">
          <Link href="/report">
            <div className="relative overflow-hidden group cursor-pointer transition-all duration-500 hover:scale-[1.01]">
              <div className="absolute inset-0 rounded-sm">
                <div className="absolute inset-0 bg-gradient-to-r from-red-500 via-orange-500 to-red-500 opacity-50 blur-sm group-hover:opacity-80 transition-opacity" />
              </div>
              <div className="relative m-[2px] p-8 bg-background/95 backdrop-blur-xl rounded-sm">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="flex items-center gap-4">
                    <AlertTriangle className="w-12 h-12 text-red-400 animate-pulse" />
                    <div>
                      <h3 className="font-display text-2xl font-bold text-red-400">
                        {t("report.title")}
                      </h3>
                      <p className="text-muted-foreground text-sm max-w-xl">
                        {t("report.description")}
                      </p>
                    </div>
                  </div>
                  <Button size="lg" className="bg-red-500 hover:bg-red-600 font-display tracking-wider">
                    {t("report.button")}
                  </Button>
                </div>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-primary/20 py-8 bg-background/80 backdrop-blur-xl">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Shield className="w-6 h-6 text-primary" />
              <span className="font-display text-sm text-primary">{t("footer.copyright")}</span>
            </div>
            <p className="text-xs text-muted-foreground font-mono tracking-wider">
              {t("footer.motto")}
            </p>
            <div className="flex gap-4 text-xs text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">{t("footer.privacy")}</a>
              <a href="#" className="hover:text-primary transition-colors">{t("footer.terms")}</a>
              <a href="#" className="hover:text-primary transition-colors">{t("footer.manifesto")}</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
