# CLAUDE.md — GetShrunk Codebase Guide

This file provides context for AI assistants working in this repository. It describes the project structure, development workflows, and conventions to follow.

---

## Project Overview

**GetShrunk** is a business management system for **Shrunk 3D Jacksonville**, a mobile photobooth/3D figurine printing service. The system provides:

- File organization and asset management
- Client and project lifecycle tracking
- GoHighLevel (GHL) CRM integration
- Automated backup to AI Drive
- Pricing calculations for 3D figurines
- AI-powered conversational assistant and content generator
- Event opportunity analysis
- Web dashboard UI

---

## Technology Stack

| Layer | Technology |
|-------|-----------|
| Runtime | Node.js (ES6+) |
| Web Framework | Express.js ^4.18.2 |
| Package Manager | npm |
| File Handling | fs-extra, multer, sharp, archiver |
| HTTP Client | axios |
| Scheduler | node-cron |
| IDs | uuid |
| Config | dotenv |
| Dev Reload | nodemon |

No frontend framework — the UI is plain HTML/CSS/JS served from the `public/` directory.

---

## Directory Structure

```
GetShrunk/
├── assets/                    # Business assets
│   ├── documents/             # Business documents
│   ├── images/                # Product images and media
│   └── templates/             # Design brief and checklist templates
├── clients/                   # Per-client folders (auto-created)
│   └── <Name_uuid>/          # projects/, files/, invoices/, contracts/
├── config/                    # Configuration
│   ├── ghl-config.json       # GoHighLevel API credentials and settings
│   ├── clients.json          # Client metadata registry (gitignored)
│   ├── projects.json         # Project metadata registry (gitignored)
│   └── .env.example          # Environment variable template
├── ghl-integration/           # GoHighLevel CRM integration
│   ├── api/ghl-client.js     # GHL REST API wrapper
│   └── sync-manager.js       # Bidirectional contact sync
├── projects/                  # Project folders (auto-created)
│   └── active/<Name_uuid>/   # assets/, documentation/, deliverables/
├── public/                    # Web UI (static HTML/CSS/JS)
│   ├── css/dashboard.css
│   ├── js/dashboard.js
│   ├── js/pricing-calculator.js
│   ├── index.html            # Main dashboard
│   ├── ai-assistant.html
│   ├── ghl-setup.html
│   ├── pricing-calculator.html
│   └── social-templates.html
├── tools/                     # Core application scripts
│   ├── dashboard.js          # Express.js web server (main entry point)
│   ├── file-organizer.js     # Automated file categorization
│   ├── client-manager.js     # Client lifecycle management
│   ├── project-manager.js    # Project creation and workflow
│   ├── backup-manager.js     # Backup creation and retention
│   ├── pricing-engine.js     # 3D figurine pricing calculator
│   ├── ai-assistant.js       # Conversational AI assistant
│   ├── ai-content-generator.js # Marketing content generation
│   ├── event-manager.js      # Event opportunity tracking
│   ├── ghl-setup.js          # GoHighLevel setup wizard
│   ├── system-info.js        # System information display
│   └── search-tool.js        # File search utility
├── package.json
├── package-lock.json
├── README.md
└── CLAUDE.md                 # This file
```

---

## npm Scripts

```bash
npm start              # Start web dashboard (production)
npm run dev            # Start with nodemon auto-reload (development)
npm run organize       # Organize files by type and keyword
npm run backup         # Create and transfer backup archive
npm run ghl-sync       # Sync contacts with GoHighLevel CRM
npm run ghl-setup      # Run GoHighLevel setup wizard
npm run ghl-status     # Check GoHighLevel connection status
npm run search         # Search files by keyword
npm run client-setup   # Create new client (interactive CLI)
npm run project-create # Create new project (interactive CLI)
```

The web server runs on **port 3000** by default (configurable via `PORT` env var).

---

## Key Modules

### `tools/dashboard.js` — Web Server
The main entry point. Starts an Express.js server that:
- Serves static HTML from `public/`
- Exposes REST API routes for all core managers
- Instantiates FileOrganizer, ClientManager, ProjectManager, PricingEngine, AIAssistant, AIContentGenerator, GoHighLevelClient
- Handles file uploads via multer (50 MB limit)
- Validates file types against allowed image/3D/document extensions

**API Route Structure:**
- `GET /` — Dashboard
- `GET /pricing`, `/ghl-setup`, `/ai-assistant`, `/social-templates` — UI pages
- `GET /api/status` — System health
- `POST /api/organize` — Trigger file organization
- `GET/POST /api/clients` — Client management
- `GET/POST /api/projects` — Project management
- `POST /api/pricing/calculate` — Pricing calculation
- `POST /api/ghl/sync` — GHL sync
- `POST /api/ai/*` — AI assistant and content generator

### `tools/file-organizer.js` — File Categorization
Rules-based file organization using keyword matching on filenames:
- **Images** → `products/`, `process/`, `marketing/`, `before-after/`
- **3D models** → `source/`, `rendered/`, `print-ready/`
- **Documents** → `contracts/`, `invoices/`, `presentations/`, `manuals/`

Generates a `file-index.json` with metadata about all organized files.

### `tools/client-manager.js` — Client Lifecycle
- Creates a dedicated folder per client at `clients/<FirstName_LastName_uuid>/`
- Persists metadata to `config/clients.json`
- Optionally creates contacts and opportunities in GHL CRM
- Supports bidirectional sync with GHL

### `tools/project-manager.js` — Project Workflow
Six-step workflow: **Concept → Design → 3D Modeling → Optimization → Production → Delivery**
- Creates project folder at `projects/active/<Name_uuid>/`
- Tracks assets (original, processed, final), timeline, and status
- Persists metadata to `config/projects.json`
- Copies workflow documentation templates on creation

### `tools/pricing-engine.js` — Pricing Calculator
Calculates retail price, cost, and royalty for 3D figurines based on:
- **Category**: individual, couple, person+child, two people+child, pet
- **Size**: 3"–9" with per-size pricing tables
- **Event type multiplier**: premium (1.3×), standard (1.0×), budget (0.85×), bulk (0.75×)
- **Base fees**: design ($30), shipping ($14.95), trip ($175, optional)

Data sourced from September 2025 pricing PDF/CSV.

### `tools/ai-assistant.js` — Conversational Assistant
Intent-based assistant with business context baked in:
- Handles intents: contacts query, pricing, email templates, business analysis, event opportunities, social media posts, follow-ups, meeting prep
- Integrates with GHL for live contact data
- Maintains conversation history per session

### `tools/ai-content-generator.js` — Content Generator
Generates platform-specific marketing content using creativity patterns (hooks, emotions, CTAs):
- **Platforms**: Instagram, Facebook, TikTok, LinkedIn, email, SMS
- **Tones**: professional, casual, humorous, urgent, motivational
- **Topic analysis**: event-specific content generation

### `tools/event-manager.js` — Event Opportunities
Tracks event types with profitability metrics:
- **Event types**: sports, festivals, NFL, school, corporate, private parties
- **Venue database**: Jacksonville venues (TIAA Bank Field, VyStar Arena, etc.)
- Calculates projected revenue per event type

### `ghl-integration/api/ghl-client.js` — GHL API Client
Wraps GoHighLevel REST API v1 (`https://rest.gohighlevel.com/v1`):
- Contact CRUD operations
- Opportunity creation (maps to 3D projects)
- Webhook event handling
- Bearer token authentication

### `ghl-integration/sync-manager.js` — GHL Sync
Bidirectional sync between local `config/clients.json` and GHL contacts:
- Matches by email address
- Creates new local records for GHL contacts not found locally
- Logs sync results (processed, created, updated, errors)
- Configurable sync fields

---

## Configuration

### Environment Variables (copy `.env.example` to `.env`)

```bash
GHL_API_KEY=           # GoHighLevel JWT Bearer token
GHL_LOCATION_ID=       # GHL business location ID
GHL_WEBHOOK_SECRET=    # Webhook verification secret
PORT=3000
NODE_ENV=development
MAX_FILE_SIZE=50MB
BACKUP_SCHEDULE="0 2 * * *"   # Cron: 2 AM daily
BACKUP_RETENTION_DAYS=30
AIDRIVE_PATH=/mnt/aidrive/shrunk-3d-backups
AUTO_ORGANIZE=true
AUTO_BACKUP=true
ENABLE_WEBHOOKS=true
```

### `config/ghl-config.json`
Stores GoHighLevel API credentials and sync settings. Created by `npm run ghl-setup`. **Do not commit this file** — it contains sensitive API keys.

---

## Data Storage

There is **no database**. Persistence uses JSON files:

| File | Contents |
|------|---------|
| `config/clients.json` | All client metadata (gitignored) |
| `config/projects.json` | All project metadata (gitignored) |
| `config/ghl-config.json` | GHL API credentials (gitignored) |
| `clients/<id>/` | Per-client files, invoices, contracts |
| `projects/active/<id>/` | Per-project assets and documentation |

---

## Testing

There is **no formal test suite** (no Jest, Mocha, or similar). When making changes:

1. Run `npm run dev` and verify the dashboard loads at `http://localhost:3000`
2. Test specific tools by running them directly: `node tools/<tool>.js`
3. CLI tools accept arguments (e.g., `node tools/file-organizer.js organize`)
4. Check GHL sync with `npm run ghl-status`

---

## Development Conventions

### Code Style
- ES6+ JavaScript with class-based architecture
- Each tool is a self-contained module exporting a single class
- Classes are instantiated by `tools/dashboard.js` and shared via closure
- Async/await throughout (no callback chains)
- Error handling wraps all async operations with descriptive messages

### File Naming
- Tool scripts: `kebab-case.js`
- Client folders: `FirstName_LastName_<uuid8>/` (e.g., `John_Doe_83f9cfc8`)
- Project folders: `Project_Name_<uuid8>/` (e.g., `Sample_3D_Shrunk_Project_774cfae7`)
- Config files: `kebab-case.json`

### Adding New Features
1. Create a new class in `tools/<feature-name>.js` following the existing module pattern
2. Instantiate the class in `tools/dashboard.js`
3. Add API routes in `tools/dashboard.js`
4. Add a UI page in `public/<feature>.html` if needed
5. Add an npm script in `package.json` if the tool supports CLI use
6. Update `config/.env.example` if new environment variables are required

### Modifying the Pricing Engine
- Pricing data is hardcoded in `tools/pricing-engine.js` (tables sourced from September 2025 pricing PDF)
- Update `this.pricingTables` for price changes
- Update `this.baseFees` for fee changes
- Update `this.eventMultipliers` for event pricing changes

### GoHighLevel Integration
- API client is at `ghl-integration/api/ghl-client.js`
- All GHL API calls use Bearer token authentication
- The sync manager handles bidirectional contact sync
- Run `npm run ghl-setup` to configure or reconfigure credentials
- Webhook endpoints: `/webhook/contact` and `/webhook/opportunity`

---

## Common Tasks

### Start development server
```bash
npm run dev
# Dashboard available at http://localhost:3000
```

### Create a new client
```bash
npm run client-setup
# Follow interactive prompts
```

### Create a new project
```bash
npm run project-create
# Follow interactive prompts
```

### Organize uploaded files
```bash
npm run organize
# or via dashboard: POST /api/organize
```

### Sync with GoHighLevel
```bash
npm run ghl-sync
# or via dashboard: POST /api/ghl/sync
```

### Create a backup
```bash
npm run backup
# Archives to /mnt/aidrive/shrunk-3d-backups (AI Drive must be mounted)
```

---

## Architecture Notes

- **No build step**: Code runs directly with Node.js — no transpilation or bundling
- **No database**: JSON files serve as persistence layer; appropriate for single-user business tooling
- **No authentication**: The dashboard has no login. Intended for local network / private use only
- **File uploads**: Temporarily staged in memory (multer memoryStorage) before processing
- **Backup target**: Requires `/mnt/aidrive/` to be mounted; backup silently fails if not available
- **GHL sync**: Polling-based (5-minute interval by default); webhooks also supported but require public URL

---

## Gitignored Files (Do Not Commit)

- `node_modules/`
- `.env` and any `*.env` files
- `config/clients.json`, `config/projects.json`, `config/file-index.json`
- `uploads/temp/*`
- `*.log`, `logs/`
- `dist/`, `build/`, `.cache/`
- OS files (`.DS_Store`, `Thumbs.db`)
