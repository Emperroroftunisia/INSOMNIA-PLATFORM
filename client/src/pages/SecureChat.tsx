import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LanguageSelector } from "@/components/LanguageSelector";
import { ParticleBackground } from "@/components/ParticleBackground";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Shield,
  MessageSquare,
  Send,
  Lock,
  User,
  Phone,
  Video,
  Paperclip,
  Smile,
  MoreVertical,
  Check,
  CheckCheck,
  Search,
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

// Platform icons as simple components
const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const TelegramIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

// Sample chat data
const chatContacts = [
  { id: 1, name: "Anonymous Reporter #1", platform: "anonymous", lastMessage: "I have evidence of corruption...", time: "2m", unread: 3, online: true },
  { id: 2, name: "+216 XX XXX XXX", platform: "whatsapp", lastMessage: "The documents are ready", time: "15m", unread: 1, online: true },
  { id: 3, name: "@secure_citizen", platform: "telegram", lastMessage: "Meeting confirmed for tomorrow", time: "1h", unread: 0, online: false },
  { id: 4, name: "Whistleblower Group", platform: "facebook", lastMessage: "New members joined", time: "2h", unread: 5, online: true },
  { id: 5, name: "Anonymous Reporter #2", platform: "anonymous", lastMessage: "Check the attached files", time: "3h", unread: 0, online: false },
];

const sampleMessages = [
  { id: 1, sender: "them", text: "I have important information about local government corruption.", time: "10:30 AM", status: "read" },
  { id: 2, sender: "me", text: "Thank you for reaching out. Your identity is protected. Please share the details.", time: "10:32 AM", status: "read" },
  { id: 3, sender: "them", text: "I work in the municipality. I've witnessed systematic bribery involving construction permits.", time: "10:35 AM", status: "read" },
  { id: 4, sender: "me", text: "This is very serious. Do you have any documentation or evidence?", time: "10:36 AM", status: "read" },
  { id: 5, sender: "them", text: "Yes, I have copies of falsified documents and recorded conversations. I'm scared to share them directly.", time: "10:40 AM", status: "read" },
  { id: 6, sender: "me", text: "Your safety is our priority. We can arrange a secure file transfer. All communications are end-to-end encrypted.", time: "10:41 AM", status: "delivered" },
];

export default function SecureChat() {
  const { t } = useTranslation();
  const [selectedContact, setSelectedContact] = useState(chatContacts[0]);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState(sampleMessages);
  const [searchQuery, setSearchQuery] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!message.trim()) return;
    setMessages([
      ...messages,
      {
        id: messages.length + 1,
        sender: "me",
        text: message,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        status: "sent",
      },
    ]);
    setMessage("");
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case "whatsapp": return <WhatsAppIcon />;
      case "telegram": return <TelegramIcon />;
      case "facebook": return <FacebookIcon />;
      default: return <Lock className="w-5 h-5" />;
    }
  };

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case "whatsapp": return "text-green-500";
      case "telegram": return "text-blue-400";
      case "facebook": return "text-blue-600";
      default: return "text-primary";
    }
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
            <Link href="/chat" className="text-sm text-primary font-medium">
              {t("nav.chat")}
            </Link>
            <Link href="/authority" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              {t("nav.authority")}
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <LanguageSelector />
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 container py-4 h-[calc(100vh-4rem)]">
        <div className="grid lg:grid-cols-4 gap-4 h-full">
          {/* Contacts Sidebar */}
          <Card className="holo-card bg-card/50 overflow-hidden">
            <CardHeader className="border-b border-primary/20 pb-3">
              <CardTitle className="font-display flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-primary" />
                {t("chat.title")}
              </CardTitle>
              <div className="flex items-center gap-2 mt-2">
                <span className="badge-cyber text-xs">{t("chat.encrypted")}</span>
              </div>
            </CardHeader>
            <div className="p-3 border-b border-primary/20">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder={t("chat.search")}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-background/50 border-primary/30 h-9"
                />
              </div>
            </div>
            <Tabs defaultValue="all" className="w-full">
              <TabsList className="w-full grid grid-cols-4 bg-transparent border-b border-primary/20 rounded-none h-10">
                <TabsTrigger value="all" className="text-xs data-[state=active]:bg-primary/10">All</TabsTrigger>
                <TabsTrigger value="anonymous" className="text-xs data-[state=active]:bg-primary/10">
                  <Lock className="w-3 h-3" />
                </TabsTrigger>
                <TabsTrigger value="whatsapp" className="text-xs data-[state=active]:bg-primary/10">
                  <WhatsAppIcon />
                </TabsTrigger>
                <TabsTrigger value="telegram" className="text-xs data-[state=active]:bg-primary/10">
                  <TelegramIcon />
                </TabsTrigger>
              </TabsList>
              <TabsContent value="all" className="m-0">
                <ScrollArea className="h-[calc(100vh-20rem)]">
                  {chatContacts.map((contact) => (
                    <div
                      key={contact.id}
                      onClick={() => setSelectedContact(contact)}
                      className={`p-3 cursor-pointer transition-colors border-b border-primary/10 ${
                        selectedContact.id === contact.id ? "bg-primary/10" : "hover:bg-primary/5"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center bg-card ${getPlatformColor(contact.platform)}`}>
                            {getPlatformIcon(contact.platform)}
                          </div>
                          {contact.online && (
                            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-card" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <p className="font-medium text-sm truncate">{contact.name}</p>
                            <span className="text-xs text-muted-foreground">{contact.time}</span>
                          </div>
                          <p className="text-xs text-muted-foreground truncate">{contact.lastMessage}</p>
                        </div>
                        {contact.unread > 0 && (
                          <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                            {contact.unread}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </ScrollArea>
              </TabsContent>
            </Tabs>
          </Card>

          {/* Chat Area */}
          <Card className="lg:col-span-3 holo-card bg-card/50 overflow-hidden flex flex-col">
            {/* Chat Header */}
            <div className="p-4 border-b border-primary/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center bg-card ${getPlatformColor(selectedContact.platform)}`}>
                  {getPlatformIcon(selectedContact.platform)}
                </div>
                <div>
                  <p className="font-display font-medium">{selectedContact.name}</p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <Lock className="w-3 h-3" />
                    {t("chat.e2e")}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                  <Phone className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                  <Video className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                  <MoreVertical className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {/* Encryption notice */}
                <div className="text-center py-4">
                  <span className="text-xs text-muted-foreground bg-card/50 px-3 py-1 rounded-full">
                    <Lock className="w-3 h-3 inline mr-1" />
                    {t("chat.e2e")}
                  </span>
                </div>

                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[70%] p-3 rounded-lg ${
                        msg.sender === "me"
                          ? "bg-primary text-primary-foreground rounded-br-none"
                          : "bg-card border border-primary/20 rounded-bl-none"
                      }`}
                    >
                      <p className="text-sm">{msg.text}</p>
                      <div className={`flex items-center justify-end gap-1 mt-1 ${
                        msg.sender === "me" ? "text-primary-foreground/70" : "text-muted-foreground"
                      }`}>
                        <span className="text-xs">{msg.time}</span>
                        {msg.sender === "me" && (
                          msg.status === "read" ? (
                            <CheckCheck className="w-4 h-4" />
                          ) : (
                            <Check className="w-4 h-4" />
                          )
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>

            {/* Message Input */}
            <div className="p-4 border-t border-primary/20">
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                  <Paperclip className="w-5 h-5" />
                </Button>
                <Input
                  placeholder={t("chat.placeholder")}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  className="flex-1 bg-background/50 border-primary/30"
                />
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                  <Smile className="w-5 h-5" />
                </Button>
                <Button onClick={handleSend} className="btn-cyber">
                  <Send className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
