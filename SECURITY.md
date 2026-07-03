# 🔒 Security & Privacy — MongoDB Atlas API Showcase

This document explains exactly how this application handles your MongoDB Atlas credentials.

---

## How It Works

```
┌──────────────┐         ┌──────────────────┐         ┌──────────────────────┐
│  Your Browser │ ──────► │  Local Backend   │ ──────► │  Atlas API           │
│  (localhost)  │         │  (localhost:3001) │         │  (cloud.mongodb.com) │
└──────────────┘         └──────────────────┘         └──────────────────────┘
     YOU                    YOUR MACHINE                  MONGODB ONLY
```

## Key Security Facts

| Concern | Answer |
|---------|--------|
| Where do my API keys go? | They are sent from your browser to a backend running **on your own machine** (localhost:3001). The backend then forwards them to the official MongoDB Atlas API at `cloud.mongodb.com`. |
| Are credentials stored anywhere? | Only if **you** click "Save Settings" in the UI. They are saved to a local `config.json` file on your machine (gitignored). |
| Is any data sent to third parties? | **No.** The only external connection is to `https://cloud.mongodb.com/api/atlas/v2` — the official MongoDB Atlas Admin API. |
| Can someone else see my credentials? | **No.** Everything runs on `localhost`. No external server, no telemetry, no analytics. |
| What if I share this project? | The `.gitignore` ensures `.env` and `config.json` are never included. No credentials will leak. |
| Is the source code safe to audit? | **Yes.** The entire codebase is open — you can inspect every line. The backend is ~200 lines of Express.js. |

## What the Backend Does

The backend (`backend/server.js`) is a simple **proxy server** that:

1. Receives your API keys from the browser (per-request, not stored in memory beyond the request)
2. Performs [HTTP Digest Authentication](https://www.mongodb.com/docs/atlas/configure-api-access/) with the Atlas API
3. Returns the Atlas API response to your browser

This is necessary because **browsers cannot natively perform HTTP Digest Auth** (which Atlas requires).

## Network Connections

This application makes **exactly one** type of external network connection:

- **Destination:** `https://cloud.mongodb.com/api/atlas/v2`
- **Purpose:** Execute Atlas Admin API calls
- **Auth method:** HTTP Digest Authentication (MD5)
- **Protocol:** HTTPS (encrypted)

**No other outbound connections are made.** No telemetry, no tracking, no CDN calls.

## Files That Contain Sensitive Data

| File | Created By | Gitignored |
|------|-----------|------------|
| `config.json` | Clicking "Save Settings" in the UI | ✅ Yes |
| `.env` | You (manually, optional) | ✅ Yes |

## How to Verify

You can verify this yourself:

```bash
# Search for any hardcoded URLs in the codebase
grep -r "http" backend/ --include="*.js" | grep -v node_modules

# Monitor network traffic while using the app
# On macOS:
sudo nettop -p $(pgrep -f "node backend/server.js")
```

## Recommendations for Enterprise Use

If you're using this in a corporate/enterprise environment:

1. **Run behind a VPN** — Ensure the machine running this app is on your corporate network
2. **Use IP allowlisting** — Configure your Atlas API key to only work from your IP
3. **Use least-privilege roles** — Create an API key with `Organization Read Only` role if you only need to view data
4. **Rotate keys** — After demoing, you can delete the API key from Atlas

---

*This application is provided as-is for demonstration purposes. It is open source and fully auditable.*
