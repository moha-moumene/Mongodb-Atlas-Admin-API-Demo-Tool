# MongoDB Atlas API Showcase

An interactive web application that demonstrates how the MongoDB Atlas Admin API works. Explore API endpoints, execute real calls, and see responses in real-time.

![MongoDB](https://img.shields.io/badge/MongoDB-Atlas_API_v2-00ED64?style=flat&logo=mongodb&logoColor=white)

---

## 🔒 Security First

> **Your credentials never leave your machine.** This app runs 100% locally. The only external connection is to the official MongoDB Atlas API (`cloud.mongodb.com`). No telemetry, no third-party servers, no data collection.

📄 **[Read the full Security & Privacy document →](./SECURITY.md)**

---

## 🚀 Getting Started (Choose Your Option)

### Option 1: One-Command Start (Recommended)

**Prerequisites:** [Node.js 18+](https://nodejs.org)

**macOS / Linux:**
```bash
./start.sh
```

**Windows:**
```cmd
start.bat
```

That's it! The script will install dependencies, validate your setup, and start the app. Open **http://localhost:5173** when it's ready.

---

### Option 2: Docker (No Node.js Required)

**Prerequisites:** [Docker](https://www.docker.com/get-started/)

```bash
docker compose up
```

Open **http://localhost:3001** in your browser. Done.

To stop:
```bash
docker compose down
```

---

### Option 3: Manual Setup

```bash
# 1. Install all dependencies
npm install
cd backend && npm install && cd ..
cd frontend && npm install && cd ..

# 2. Start the application (backend + frontend)
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## ⚙️ Configuration

### Environment Variables (Optional)

Create a `.env` file in the project root to customize the configuration:

```bash
touch .env
```

```env
# Backend server port (default: 3001)
PORT=3001
```

> The `.env` file is **gitignored** — it will never be shared or committed.

### API Credentials

Once the app is running:

1. Open **http://localhost:5173** (or `:3001` with Docker)
2. Go to the **Settings** tab
3. Enter your Atlas API credentials:
   - **Public API Key** — e.g., `abcdefgh`
   - **Private API Key** — your secret key
   - **Organization ID** — found in Organization Settings
   - **Project ID** — found in Project Settings
4. Click **Test Connection** to verify
5. *(Optional)* Click **Save Settings** to remember credentials locally

> 💡 Saved credentials are stored in `config.json` (gitignored) — they never leave your machine.

---

## 🔑 How to Get Atlas API Keys

1. Log in to [MongoDB Atlas](https://cloud.mongodb.com)
2. Go to **Organization Settings** → **Access Manager** → **API Keys**
3. Click **Create API Key**
4. Assign a role:
   - `Organization Read Only` — for read-only exploration
   - `Organization Owner` — for full access (cluster creation, etc.)
5. Copy the **Public Key** and **Private Key** (private key shown only once!)
6. **Add your IP address** to the API Access List

> 📖 [Full documentation on API Access →](https://www.mongodb.com/docs/atlas/configure-api-access/)

---

## Features

- **🔐 Settings** — Configure API key authentication (Digest Auth)
- **📁 Projects** — List and view Atlas projects
- **🖥️ Clusters** — List, deploy (with templates), and manage clusters
- **📋 Activity Feed** — Audit project/org events with filters
- **🔔 Alerts** — View active alerts, manage & create alert configurations
- **📊 Performance Advisor** — Get index suggestions, slow queries, namespaces
- **💰 Billing** — View invoices and cost breakdowns
- **📈 Auto-Scaling** — Configure compute & disk auto-scaling

### UI Features
- MongoDB-branded design (Evergreen colors & styling)
- Real-time API call display (method, URL, request body, response)
- ℹ️ Help tooltips with links to official MongoDB documentation
- ⚠️ Cost warnings on expensive cluster tiers (M40+)
- Interactive forms & JSON editors

---

## Architecture

```
┌──────────────┐         ┌──────────────────┐         ┌──────────────────────┐
│  Your Browser │ ──────► │  Local Backend   │ ──────► │  Atlas Admin API v2  │
│  (localhost)  │         │  (localhost:3001) │         │  (cloud.mongodb.com) │
└──────────────┘         └──────────────────┘         └──────────────────────┘
     YOU                    YOUR MACHINE                  MONGODB ONLY
```

The backend is a lightweight proxy (~200 lines) that handles **HTTP Digest Authentication** with the Atlas API — a requirement that browsers cannot handle natively.

---

## 🔧 All Available Commands

| Command | Description |
|---------|-------------|
| `./start.sh` | One-command start (macOS/Linux) |
| `start.bat` | One-command start (Windows) |
| `docker compose up` | Run with Docker |
| `npm run dev` | Start backend + frontend in dev mode |
| `npm start` | Start backend + frontend |
| `npm run install-all` | Install all dependencies |
| `npm run build` | Build frontend for production |
| `npm run package:mac` | Package as macOS executable |
| `npm run package:win` | Package as Windows executable |
| `npm run package:linux` | Package as Linux executable |
| `npm run package:all` | Package for all platforms |

---

## 🌐 API Endpoints Covered

| Section | Endpoints |
|---------|-----------|
| Projects | `GET /groups`, `GET /groups/{id}`, `GET /groups/byName/{name}` |
| Clusters | `GET /groups/{id}/clusters`, `POST /groups/{id}/clusters`, `PATCH /groups/{id}/clusters/{name}` |
| Events | `GET /groups/{id}/events`, `GET /orgs/{id}/events` |
| Alerts | `GET /groups/{id}/alerts`, `GET /groups/{id}/alertConfigs`, `POST /groups/{id}/alertConfigs`, `PATCH /groups/{id}/alerts/{alertId}` |
| Performance Advisor | `GET /groups/{id}/processes`, `GET .../performanceAdvisor/suggestedIndexes`, `GET .../slowQueryLogs`, `GET .../namespaces` |
| Billing | `GET /orgs/{id}/invoices`, `GET /orgs/{id}/invoices/pending`, `GET /orgs/{id}/invoices/{invoiceId}` |
| Auto-Scaling | `PATCH /groups/{id}/clusters/{name}` (with autoScaling config) |

---

## 📚 Documentation

- [Atlas Admin API v2 Reference](https://www.mongodb.com/docs/atlas/reference/api-resources-spec/v2/)
- [Configure API Access](https://www.mongodb.com/docs/atlas/configure-api-access/)
- [API Authentication (Digest)](https://www.mongodb.com/docs/atlas/configure-api-access/#std-label-atlas-admin-api-access)

## Tech Stack

- **Frontend**: React 18, Vite, TailwindCSS, React Icons
- **Backend**: Express.js, Axios
- **Auth**: HTTP Digest Authentication (MD5)
- **API**: MongoDB Atlas Admin API v2

## License

MIT
