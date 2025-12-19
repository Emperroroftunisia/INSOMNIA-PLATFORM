# INSOMNIA - The Eyes That Never Sleep

<div align="center">
  <img src="https://img.shields.io/badge/Security-1000%25-00ff88?style=for-the-badge&logo=shield&logoColor=white" alt="Security 1000%">
  <img src="https://img.shields.io/badge/Cities-1000+-00d4ff?style=for-the-badge&logo=city&logoColor=white" alt="1000+ Cities">
  <img src="https://img.shields.io/badge/Languages-7-ff6b6b?style=for-the-badge&logo=translate&logoColor=white" alt="7 Languages">
  <img src="https://img.shields.io/badge/Status-ACTIVE-00ff88?style=for-the-badge&logo=statuspage&logoColor=white" alt="Status Active">
</div>

<br>

<div align="center">
  <h3>🛡️ Revolutionary AGI-Powered Civil Protection Platform 🛡️</h3>
  <p><em>Zero tolerance for crime. Zero tolerance for corruption.</em></p>
</div>

---

## 🌐 Overview

**INSOMNIA** is a next-generation global security orchestration platform designed to deploy and manage security infrastructure across 1000 cities worldwide. Built with cutting-edge technology and an unhackable architecture, INSOMNIA provides real-time threat monitoring, anonymous incident reporting, and multi-channel secure communications.

### Key Features

- **🏙️ 1000 Security Cities** - Deploy and monitor security infrastructure across 1000 cities globally
- **🌍 Multi-Language Support** - Available in 7 languages: English, Arabic, French, Chinese, German, Italian, Spanish
- **💬 Multi-Channel Chat** - Anonymous built-in chat + WhatsApp, Telegram, Facebook integration
- **🔒 End-to-End Encryption** - Military-grade encryption for all communications
- **👁️ Authority Watch** - Track and report corruption and misconduct
- **📊 Real-Time Analytics** - Live threat monitoring and incident tracking
- **🚀 User-Friendly Deployment** - Deploy security to new cities in minutes

---

## 🛠️ Technology Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React 19, TypeScript, Tailwind CSS 4, Framer Motion |
| **Backend** | Node.js, Express, tRPC |
| **Database** | MySQL/TiDB with Drizzle ORM |
| **Authentication** | JWT, OAuth 2.0 |
| **Internationalization** | i18next with RTL support |
| **Real-time** | WebSocket ready |
| **Storage** | AWS S3 for evidence files |

---

## 🌐 Supported Languages

| Language | Code | Direction |
|----------|------|-----------|
| 🇬🇧 English | `en` | LTR |
| 🇸🇦 Arabic | `ar` | RTL |
| 🇫🇷 French | `fr` | LTR |
| 🇨🇳 Chinese | `zh` | LTR |
| 🇩🇪 German | `de` | LTR |
| 🇮🇹 Italian | `it` | LTR |
| 🇪🇸 Spanish | `es` | LTR |

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    INSOMNIA PLATFORM                        │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │   Frontend  │  │   Backend   │  │  Database   │         │
│  │   React 19  │──│   tRPC API  │──│   MySQL     │         │
│  │  Tailwind 4 │  │   Express   │  │   Drizzle   │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────────┐   │
│  │              SECURITY LAYER                          │   │
│  │  • E2E Encryption  • JWT Auth  • Input Validation   │   │
│  │  • Rate Limiting   • CSRF Protection  • Audit Logs  │   │
│  └─────────────────────────────────────────────────────┘   │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │  WhatsApp   │  │  Telegram   │  │  Facebook   │         │
│  │ Integration │  │ Integration │  │ Integration │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
└─────────────────────────────────────────────────────────────┘
```

---

## 📦 Installation

### Prerequisites

- Node.js 22+
- pnpm 10+
- MySQL 8+ or TiDB

### Quick Start

```bash
# Clone the repository
git clone https://github.com/Emperroroftunisia/INSOMNIA-PLATFORM.git
cd INSOMNIA-PLATFORM

# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env
# Edit .env with your database credentials

# Push database schema
pnpm db:push

# Seed 1000 cities (optional)
node scripts/seed-cities.mjs

# Start development server
pnpm dev
```

---

## 🔐 Security Features

### Encryption
- **AES-256** encryption for stored data
- **TLS 1.3** for all communications
- **E2E encryption** for chat messages

### Authentication
- **JWT tokens** with secure cookie storage
- **OAuth 2.0** integration
- **Role-based access control** (Admin, Operator, Patrol, User)

### Protection
- **Input validation** with Zod schemas
- **SQL injection prevention** via Drizzle ORM
- **XSS protection** with React's built-in escaping
- **CSRF tokens** for form submissions
- **Rate limiting** on sensitive endpoints

---

## 📊 Database Schema

### Core Tables

| Table | Description |
|-------|-------------|
| `users` | User accounts with roles and permissions |
| `cities` | 1000 security cities with deployment status |
| `incidents` | Crime and threat reports |
| `chatRooms` | Multi-platform chat rooms |
| `chatMessages` | Encrypted messages |
| `authorityRecords` | Corruption and misconduct tracking |
| `patrolUnits` | Security patrol tracking |
| `threatZones` | High-risk area monitoring |
| `auditLogs` | Security audit trail |
| `notifications` | System alerts |

---

## 🚀 Deployment

### Deploy a New City

1. Navigate to **Deploy City** in the platform
2. Enter city name and country
3. Select population range
4. Choose deployment tier (Basic/Standard/Premium)
5. Configure features (AI, Encryption, Anonymous Reporting)
6. Click **Deploy Now**

### Deployment Tiers

| Tier | Patrol Units | CCTV Cameras | Response Time |
|------|-------------|--------------|---------------|
| Basic | 10 | 50 | 5 min |
| Standard | 50 | 200 | 2 min |
| Premium | 100 | 500 | 45 sec |

---

## 📱 Chat Integration

### Anonymous Chat
- Built-in encrypted chat system
- No registration required
- Complete anonymity for whistleblowers

### WhatsApp Integration
- Connect via phone number
- Receive incident alerts
- Two-way communication

### Telegram Integration
- Secure bot integration
- Group notifications
- File sharing support

### Facebook Integration
- Messenger connectivity
- Community groups
- Public alerts

---

## 🧪 Testing

```bash
# Run all tests
pnpm test

# Run tests with coverage
pnpm test --coverage
```

---

## 📄 API Documentation

### Cities API

```typescript
// List cities with pagination
trpc.cities.list({ page: 1, limit: 20, status: "active" })

// Get city by ID
trpc.cities.getById({ id: 1 })

// Get city statistics
trpc.cities.getStats()
```

### Incidents API

```typescript
// Create anonymous incident report
trpc.incidents.create({
  type: "corruption",
  title: "Report Title",
  description: "Details...",
  severity: "high",
  isAnonymous: true
})

// List incidents
trpc.incidents.list({ page: 1, limit: 20, severity: "critical" })
```

---

## 🤝 Contributing

We welcome contributions! Please read our contributing guidelines before submitting PRs.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- Built with ❤️ for global security
- Inspired by the vision of a safer world
- Dedicated to whistleblowers and truth-seekers everywhere

---

<div align="center">
  <h3>🛡️ INSOMNIA - THE EYES THAT NEVER SLEEP 🛡️</h3>
  <p><strong>Protecting 1000 cities. Securing millions of lives.</strong></p>
  <br>
  <p>© 2025 INSOMNIA Platform. All rights reserved.</p>
</div>
