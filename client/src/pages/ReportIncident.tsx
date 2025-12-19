import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { LanguageSelector } from "@/components/LanguageSelector";
import { ParticleBackground } from "@/components/ParticleBackground";
import {
  Shield,
  AlertTriangle,
  Lock,
  Upload,
  MapPin,
  Camera,
  FileText,
  Send,
  CheckCircle,
  Eye,
  User,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const incidentTypes = [
  { value: "corruption", label: "Corruption / Bribery" },
  { value: "robbery", label: "Robbery / Theft" },
  { value: "assault", label: "Assault / Violence" },
  { value: "fraud", label: "Fraud / Scam" },
  { value: "threat", label: "Threat / Intimidation" },
  { value: "misconduct", label: "Official Misconduct" },
  { value: "abuse", label: "Abuse of Power" },
  { value: "other", label: "Other" },
];

const severityLevels = [
  { value: "low", label: "Low - Minor incident" },
  { value: "medium", label: "Medium - Moderate concern" },
  { value: "high", label: "High - Serious threat" },
  { value: "critical", label: "Critical - Immediate danger" },
];

export default function ReportIncident() {
  const { t } = useTranslation();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    type: "",
    severity: "",
    title: "",
    description: "",
    location: "",
    date: "",
    time: "",
    witnesses: "",
    evidence: [] as File[],
    anonymous: true,
    contactMethod: "",
    contact: "",
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFormData({ ...formData, evidence: Array.from(e.target.files) });
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSubmitted(true);
    toast.success(t("report.success"));
  };

  const generateReportId = () => {
    return `INS-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
  };

  if (isSubmitted) {
    const reportId = generateReportId();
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
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center">
                <CheckCircle className="w-10 h-10 text-green-400" />
              </div>
              <h2 className="font-display text-2xl font-bold text-primary mb-4">
                {t("report.submitted")}
              </h2>
              <p className="text-muted-foreground mb-6">
                {t("report.submittedDesc")}
              </p>
              <div className="bg-card p-4 rounded-sm border border-primary/30 mb-6">
                <p className="text-xs text-muted-foreground mb-1">{t("report.trackingId")}</p>
                <p className="font-mono text-xl text-primary">{reportId}</p>
              </div>
              <p className="text-sm text-muted-foreground mb-8">
                {t("report.saveId")}
              </p>
              <div className="flex gap-4 justify-center">
                <Link href="/dashboard">
                  <Button variant="outline" className="border-primary/30">
                    {t("nav.dashboard")}
                  </Button>
                </Link>
                <Link href="/incidents">
                  <Button className="btn-cyber">
                    {t("report.track")}
                  </Button>
                </Link>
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
        <div className="max-w-3xl mx-auto mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-sm bg-red-500/20">
              <AlertTriangle className="w-8 h-8 text-red-400" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold text-primary">
                {t("report.title")}
              </h1>
              <p className="text-muted-foreground">
                {t("report.description")}
              </p>
            </div>
          </div>

          {/* Security badges */}
          <div className="flex flex-wrap gap-2 mb-8">
            <span className="badge-cyber flex items-center gap-1">
              <Lock className="w-3 h-3" />
              {t("authority.encrypted")}
            </span>
            <span className="badge-cyber flex items-center gap-1">
              <User className="w-3 h-3" />
              {t("authority.anonymous")}
            </span>
            <span className="badge-cyber flex items-center gap-1">
              <Eye className="w-3 h-3" />
              {t("report.protected")}
            </span>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-between mb-8">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-display font-bold ${
                    step >= s
                      ? "bg-primary text-primary-foreground"
                      : "bg-card border border-primary/30 text-muted-foreground"
                  }`}
                >
                  {s}
                </div>
                {s < 3 && (
                  <div
                    className={`w-24 md:w-32 h-1 mx-2 ${
                      step > s ? "bg-primary" : "bg-primary/20"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <Card className="max-w-3xl mx-auto holo-card bg-card/50">
          <CardContent className="p-8">
            {step === 1 && (
              <div className="space-y-6">
                <h2 className="font-display text-xl font-bold mb-4">{t("report.step1")}</h2>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>{t("report.type")}</Label>
                    <Select
                      value={formData.type}
                      onValueChange={(v) => setFormData({ ...formData, type: v })}
                    >
                      <SelectTrigger className="bg-background/50 border-primary/30">
                        <SelectValue placeholder={t("report.selectType")} />
                      </SelectTrigger>
                      <SelectContent>
                        {incidentTypes.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>{t("report.severity")}</Label>
                    <Select
                      value={formData.severity}
                      onValueChange={(v) => setFormData({ ...formData, severity: v })}
                    >
                      <SelectTrigger className="bg-background/50 border-primary/30">
                        <SelectValue placeholder={t("report.selectSeverity")} />
                      </SelectTrigger>
                      <SelectContent>
                        {severityLevels.map((level) => (
                          <SelectItem key={level.value} value={level.value}>
                            {level.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>{t("report.incidentTitle")}</Label>
                  <Input
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder={t("report.titlePlaceholder")}
                    className="bg-background/50 border-primary/30"
                  />
                </div>

                <div className="space-y-2">
                  <Label>{t("report.details")}</Label>
                  <Textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder={t("report.detailsPlaceholder")}
                    className="bg-background/50 border-primary/30 min-h-[150px]"
                  />
                </div>

                <Button
                  onClick={() => setStep(2)}
                  className="w-full btn-cyber"
                  disabled={!formData.type || !formData.severity || !formData.title}
                >
                  {t("report.continue")}
                </Button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <h2 className="font-display text-xl font-bold mb-4">{t("report.step2")}</h2>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      {t("report.location")}
                    </Label>
                    <Input
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      placeholder={t("report.locationPlaceholder")}
                      className="bg-background/50 border-primary/30"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>{t("report.date")}</Label>
                    <Input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="bg-background/50 border-primary/30"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>{t("report.witnesses")}</Label>
                  <Input
                    value={formData.witnesses}
                    onChange={(e) => setFormData({ ...formData, witnesses: e.target.value })}
                    placeholder={t("report.witnessesPlaceholder")}
                    className="bg-background/50 border-primary/30"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Camera className="w-4 h-4" />
                    {t("report.evidence")}
                  </Label>
                  <div className="border-2 border-dashed border-primary/30 rounded-sm p-8 text-center hover:border-primary/50 transition-colors">
                    <input
                      type="file"
                      multiple
                      onChange={handleFileChange}
                      className="hidden"
                      id="evidence-upload"
                      accept="image/*,video/*,.pdf,.doc,.docx"
                    />
                    <label htmlFor="evidence-upload" className="cursor-pointer">
                      <Upload className="w-10 h-10 mx-auto text-muted-foreground mb-4" />
                      <p className="text-sm text-muted-foreground">
                        {t("report.uploadEvidence")}
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">
                        {t("report.fileTypes")}
                      </p>
                    </label>
                  </div>
                  {formData.evidence.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {formData.evidence.map((file, i) => (
                        <span key={i} className="badge-cyber text-xs flex items-center gap-1">
                          <FileText className="w-3 h-3" />
                          {file.name}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    onClick={() => setStep(1)}
                    className="flex-1 border-primary/30"
                  >
                    {t("report.back")}
                  </Button>
                  <Button onClick={() => setStep(3)} className="flex-1 btn-cyber">
                    {t("report.continue")}
                  </Button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <h2 className="font-display text-xl font-bold mb-4">{t("report.step3")}</h2>

                <div className="bg-card p-4 rounded-sm border border-primary/30 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{t("report.type")}</span>
                    <span className="font-medium capitalize">{formData.type}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{t("report.severity")}</span>
                    <span className={`px-2 py-0.5 rounded text-xs ${
                      formData.severity === "critical" ? "threat-critical" :
                      formData.severity === "high" ? "threat-high" :
                      formData.severity === "medium" ? "threat-medium" :
                      "threat-low"
                    }`}>
                      {formData.severity.toUpperCase()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{t("report.incidentTitle")}</span>
                    <span className="font-medium">{formData.title}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{t("report.location")}</span>
                    <span className="font-medium">{formData.location || "Not specified"}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{t("report.evidence")}</span>
                    <span className="font-medium">{formData.evidence.length} files</span>
                  </div>
                </div>

                <div className="bg-yellow-500/10 border border-yellow-500/30 p-4 rounded-sm">
                  <p className="text-sm text-yellow-400 flex items-start gap-2">
                    <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                    {t("report.disclaimer")}
                  </p>
                </div>

                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    onClick={() => setStep(2)}
                    className="flex-1 border-primary/30"
                  >
                    {t("report.back")}
                  </Button>
                  <Button
                    onClick={handleSubmit}
                    className="flex-1 bg-red-500 hover:bg-red-600"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        {t("report.submitting")}
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="w-4 h-4" />
                        {t("report.submit")}
                      </span>
                    )}
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
