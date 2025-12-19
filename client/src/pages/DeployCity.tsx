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
  Rocket,
  Globe,
  MapPin,
  Users,
  Camera,
  Activity,
  CheckCircle,
  Zap,
  Server,
  Lock,
  Wifi,
  Database,
  Settings,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";

const countries = [
  "Tunisia", "USA", "UK", "France", "Germany", "Italy", "Spain",
  "China", "Japan", "UAE", "Saudi Arabia", "Egypt", "Morocco",
  "Brazil", "India", "Australia", "Canada", "Mexico", "Russia", "South Korea"
];

const deploymentTiers = [
  {
    id: "basic",
    name: "Basic Security",
    description: "Essential monitoring and reporting",
    features: ["Incident Reporting", "Basic Analytics", "Email Alerts"],
    patrolUnits: 10,
    cameras: 50,
    responseTime: "5 min",
  },
  {
    id: "standard",
    name: "Standard Security",
    description: "Enhanced protection with AI monitoring",
    features: ["AI Threat Detection", "Real-time Dashboard", "Multi-channel Alerts", "Authority Watch"],
    patrolUnits: 50,
    cameras: 200,
    responseTime: "2 min",
  },
  {
    id: "premium",
    name: "Premium Security",
    description: "Maximum protection with full integration",
    features: ["Full AI Suite", "Predictive Analysis", "24/7 Command Center", "Encrypted Communications", "Drone Surveillance"],
    patrolUnits: 100,
    cameras: 500,
    responseTime: "45 sec",
  },
];

export default function DeployCity() {
  const { t } = useTranslation();
  const [step, setStep] = useState(1);
  const [isDeploying, setIsDeploying] = useState(false);
  const [deployProgress, setDeployProgress] = useState(0);
  const [isDeployed, setIsDeployed] = useState(false);
  const [formData, setFormData] = useState({
    cityName: "",
    country: "",
    population: 100000,
    tier: "standard",
    enableAI: true,
    enableEncryption: true,
    enableAnonymous: true,
    enableMultiChannel: true,
  });

  const selectedTier = deploymentTiers.find((t) => t.id === formData.tier) || deploymentTiers[1];

  const handleDeploy = async () => {
    setIsDeploying(true);
    setDeployProgress(0);

    // Simulate deployment progress
    const stages = [
      { progress: 10, message: "Initializing secure connection..." },
      { progress: 25, message: "Deploying encryption protocols..." },
      { progress: 40, message: "Setting up monitoring nodes..." },
      { progress: 55, message: "Configuring AI threat detection..." },
      { progress: 70, message: "Establishing communication channels..." },
      { progress: 85, message: "Running security diagnostics..." },
      { progress: 100, message: "Deployment complete!" },
    ];

    for (const stage of stages) {
      await new Promise((resolve) => setTimeout(resolve, 800));
      setDeployProgress(stage.progress);
    }

    setIsDeploying(false);
    setIsDeployed(true);
    toast.success(`${formData.cityName} successfully deployed to INSOMNIA network!`);
  };

  if (isDeployed) {
    return (
      <div className="min-h-screen bg-background text-foreground relative">
        <ParticleBackground />
        <nav className="relative z-20 border-b border-primary/20 bg-background/80 backdrop-blur-xl">
          <div className="container flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-primary pulse-glow" />
              <span className="font-display text-xl font-bold tracking-wider text-primary">
                {t("app.name")}
              </span>
            </Link>
            <LanguageSelector />
          </div>
        </nav>
        <main className="relative z-10 container py-16">
          <Card className="max-w-2xl mx-auto holo-card bg-card/50">
            <CardContent className="p-12 text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center pulse-glow">
                <CheckCircle className="w-10 h-10 text-green-400" />
              </div>
              <h2 className="font-display text-2xl font-bold text-primary mb-4">
                {t("deploy.success")}
              </h2>
              <p className="text-muted-foreground mb-6">
                {formData.cityName}, {formData.country} {t("deploy.successDesc")}
              </p>
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="bg-card p-4 rounded-sm border border-primary/30">
                  <Users className="w-6 h-6 mx-auto text-primary mb-2" />
                  <p className="text-2xl font-display font-bold text-primary">{selectedTier.patrolUnits}</p>
                  <p className="text-xs text-muted-foreground">{t("cities.patrols")}</p>
                </div>
                <div className="bg-card p-4 rounded-sm border border-primary/30">
                  <Camera className="w-6 h-6 mx-auto text-primary mb-2" />
                  <p className="text-2xl font-display font-bold text-primary">{selectedTier.cameras}</p>
                  <p className="text-xs text-muted-foreground">CCTV</p>
                </div>
                <div className="bg-card p-4 rounded-sm border border-primary/30">
                  <Activity className="w-6 h-6 mx-auto text-primary mb-2" />
                  <p className="text-2xl font-display font-bold text-primary">{selectedTier.responseTime}</p>
                  <p className="text-xs text-muted-foreground">{t("home.stats.response")}</p>
                </div>
              </div>
              <div className="flex gap-4 justify-center">
                <Link href="/cities">
                  <Button variant="outline" className="border-primary/30">
                    {t("common.view")} {t("nav.cities")}
                  </Button>
                </Link>
                <Link href="/dashboard">
                  <Button className="btn-cyber">
                    {t("nav.dashboard")}
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  if (isDeploying) {
    return (
      <div className="min-h-screen bg-background text-foreground relative">
        <ParticleBackground />
        <nav className="relative z-20 border-b border-primary/20 bg-background/80 backdrop-blur-xl">
          <div className="container flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-primary pulse-glow" />
              <span className="font-display text-xl font-bold tracking-wider text-primary">
                {t("app.name")}
              </span>
            </Link>
            <LanguageSelector />
          </div>
        </nav>
        <main className="relative z-10 container py-16">
          <Card className="max-w-2xl mx-auto holo-card bg-card/50">
            <CardContent className="p-12 text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/20 flex items-center justify-center">
                <Rocket className="w-10 h-10 text-primary animate-pulse" />
              </div>
              <h2 className="font-display text-2xl font-bold text-primary mb-4">
                {t("deploy.deploying")}
              </h2>
              <p className="text-muted-foreground mb-8">
                {t("deploy.deployingDesc")} {formData.cityName}...
              </p>
              <Progress value={deployProgress} className="h-3 mb-4" />
              <p className="font-mono text-sm text-primary">{deployProgress}%</p>
              <div className="mt-8 grid grid-cols-4 gap-4">
                <div className={`p-3 rounded-sm ${deployProgress >= 25 ? "bg-primary/20" : "bg-card"}`}>
                  <Lock className={`w-6 h-6 mx-auto ${deployProgress >= 25 ? "text-primary" : "text-muted-foreground"}`} />
                  <p className="text-xs mt-2">{t("deploy.encryption")}</p>
                </div>
                <div className={`p-3 rounded-sm ${deployProgress >= 50 ? "bg-primary/20" : "bg-card"}`}>
                  <Server className={`w-6 h-6 mx-auto ${deployProgress >= 50 ? "text-primary" : "text-muted-foreground"}`} />
                  <p className="text-xs mt-2">{t("deploy.servers")}</p>
                </div>
                <div className={`p-3 rounded-sm ${deployProgress >= 75 ? "bg-primary/20" : "bg-card"}`}>
                  <Wifi className={`w-6 h-6 mx-auto ${deployProgress >= 75 ? "text-primary" : "text-muted-foreground"}`} />
                  <p className="text-xs mt-2">{t("deploy.network")}</p>
                </div>
                <div className={`p-3 rounded-sm ${deployProgress >= 100 ? "bg-primary/20" : "bg-card"}`}>
                  <Database className={`w-6 h-6 mx-auto ${deployProgress >= 100 ? "text-primary" : "text-muted-foreground"}`} />
                  <p className="text-xs mt-2">{t("deploy.database")}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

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
          <LanguageSelector />
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 container py-8">
        {/* Header */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-sm bg-primary/20">
              <Rocket className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold text-primary">
                {t("deploy.title")}
              </h1>
              <p className="text-muted-foreground">
                {t("deploy.subtitle")}
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto grid lg:grid-cols-3 gap-6">
          {/* Configuration Form */}
          <Card className="lg:col-span-2 holo-card bg-card/50">
            <CardHeader className="border-b border-primary/20">
              <CardTitle className="font-display flex items-center gap-2">
                <Settings className="w-5 h-5 text-primary" />
                {t("deploy.configuration")}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              {/* City Info */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>{t("deploy.cityName")}</Label>
                  <Input
                    value={formData.cityName}
                    onChange={(e) => setFormData({ ...formData, cityName: e.target.value })}
                    placeholder={t("deploy.cityNamePlaceholder")}
                    className="bg-background/50 border-primary/30"
                  />
                </div>
                <div className="space-y-2">
                  <Label>{t("deploy.country")}</Label>
                  <Select
                    value={formData.country}
                    onValueChange={(v) => setFormData({ ...formData, country: v })}
                  >
                    <SelectTrigger className="bg-background/50 border-primary/30">
                      <SelectValue placeholder={t("deploy.selectCountry")} />
                    </SelectTrigger>
                    <SelectContent>
                      {countries.map((country) => (
                        <SelectItem key={country} value={country}>
                          {country}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Population */}
              <div className="space-y-4">
                <Label>{t("deploy.population")}: {formData.population.toLocaleString()}</Label>
                <Slider
                  value={[formData.population]}
                  onValueChange={(v) => setFormData({ ...formData, population: v[0] })}
                  min={10000}
                  max={10000000}
                  step={10000}
                  className="py-4"
                />
              </div>

              {/* Deployment Tier */}
              <div className="space-y-4">
                <Label>{t("deploy.tier")}</Label>
                <div className="grid md:grid-cols-3 gap-4">
                  {deploymentTiers.map((tier) => (
                    <div
                      key={tier.id}
                      onClick={() => setFormData({ ...formData, tier: tier.id })}
                      className={`p-4 rounded-sm cursor-pointer transition-all ${
                        formData.tier === tier.id
                          ? "bg-primary/20 border-2 border-primary"
                          : "bg-card border border-primary/30 hover:border-primary/50"
                      }`}
                    >
                      <h4 className="font-display font-bold text-sm mb-1">{tier.name}</h4>
                      <p className="text-xs text-muted-foreground mb-2">{tier.description}</p>
                      <p className="text-xs text-primary">{tier.responseTime} response</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Features Toggle */}
              <div className="space-y-4">
                <Label>{t("deploy.features")}</Label>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between p-3 bg-card rounded-sm border border-primary/30">
                    <span className="text-sm">{t("deploy.aiDetection")}</span>
                    <Switch
                      checked={formData.enableAI}
                      onCheckedChange={(v) => setFormData({ ...formData, enableAI: v })}
                    />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-card rounded-sm border border-primary/30">
                    <span className="text-sm">{t("deploy.e2e")}</span>
                    <Switch
                      checked={formData.enableEncryption}
                      onCheckedChange={(v) => setFormData({ ...formData, enableEncryption: v })}
                    />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-card rounded-sm border border-primary/30">
                    <span className="text-sm">{t("deploy.anonymousReporting")}</span>
                    <Switch
                      checked={formData.enableAnonymous}
                      onCheckedChange={(v) => setFormData({ ...formData, enableAnonymous: v })}
                    />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-card rounded-sm border border-primary/30">
                    <span className="text-sm">{t("deploy.multiChannel")}</span>
                    <Switch
                      checked={formData.enableMultiChannel}
                      onCheckedChange={(v) => setFormData({ ...formData, enableMultiChannel: v })}
                    />
                  </div>
                </div>
              </div>

              <Button
                onClick={handleDeploy}
                className="w-full btn-cyber py-6 text-lg"
                disabled={!formData.cityName || !formData.country}
              >
                <Rocket className="w-5 h-5 mr-2" />
                {t("deploy.deployNow")}
              </Button>
            </CardContent>
          </Card>

          {/* Preview Panel */}
          <Card className="holo-card bg-card/50">
            <CardHeader className="border-b border-primary/20">
              <CardTitle className="font-display text-sm">
                {t("deploy.preview")}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
              <div className="text-center py-4">
                <Globe className="w-16 h-16 mx-auto text-primary mb-4 pulse-glow" />
                <h3 className="font-display font-bold text-lg">
                  {formData.cityName || t("deploy.newCity")}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {formData.country || t("deploy.selectCountry")}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center p-2 bg-card rounded-sm">
                  <span className="text-xs text-muted-foreground">{t("deploy.tier")}</span>
                  <span className="text-xs font-medium text-primary">{selectedTier.name}</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-card rounded-sm">
                  <span className="text-xs text-muted-foreground">{t("cities.patrols")}</span>
                  <span className="text-xs font-medium">{selectedTier.patrolUnits}</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-card rounded-sm">
                  <span className="text-xs text-muted-foreground">CCTV</span>
                  <span className="text-xs font-medium">{selectedTier.cameras}</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-card rounded-sm">
                  <span className="text-xs text-muted-foreground">{t("home.stats.response")}</span>
                  <span className="text-xs font-medium text-green-400">{selectedTier.responseTime}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-primary/20">
                <p className="text-xs text-muted-foreground mb-2">{t("deploy.features")}</p>
                <div className="flex flex-wrap gap-1">
                  {selectedTier.features.map((feature, i) => (
                    <span key={i} className="badge-cyber text-xs">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
