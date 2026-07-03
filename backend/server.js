const express = require('express');
const cors = require('cors');
const axios = require('axios');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const CONFIG_PATH = path.join(process.cwd(), 'config.json');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Serve static frontend files in production/packaged mode
const frontendDistPath = path.join(__dirname, '..', 'frontend', 'dist');
if (fs.existsSync(frontendDistPath)) {
  app.use(express.static(frontendDistPath));
}

const ATLAS_BASE_URL = 'https://cloud.mongodb.com/api/atlas/v2';

// Digest Authentication helper
class DigestAuth {
  constructor(username, password) {
    this.username = username;
    this.password = password;
    this.nc = 0;
  }

  generateCnonce() {
    return crypto.randomBytes(16).toString('hex');
  }

  generateResponse(method, uri, nonce, nc, cnonce, qop, realm) {
    const ha1 = crypto.createHash('md5')
      .update(`${this.username}:${realm}:${this.password}`)
      .digest('hex');
    const ha2 = crypto.createHash('md5')
      .update(`${method}:${uri}`)
      .digest('hex');
    const response = crypto.createHash('md5')
      .update(`${ha1}:${nonce}:${nc}:${cnonce}:${qop}:${ha2}`)
      .digest('hex');
    return response;
  }

  parseDigestHeader(header) {
    const parts = {};
    const regex = /(\w+)=(?:"([^"]+)"|([^\s,]+))/g;
    let match;
    while ((match = regex.exec(header)) !== null) {
      parts[match[1]] = match[2] || match[3];
    }
    return parts;
  }

  async makeRequest(method, url, data = null) {
    try {
      // First request to get the WWW-Authenticate header
      const config = {
        method,
        url,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/vnd.atlas.2023-02-01+json'
        },
        validateStatus: (status) => true
      };

      if (data) {
        config.data = data;
      }

      const firstResponse = await axios(config);

      if (firstResponse.status !== 401) {
        return firstResponse;
      }

      const wwwAuth = firstResponse.headers['www-authenticate'];
      if (!wwwAuth) {
        return firstResponse;
      }

      const digestParts = this.parseDigestHeader(wwwAuth);
      this.nc++;
      const ncStr = this.nc.toString(16).padStart(8, '0');
      const cnonce = this.generateCnonce();
      const uri = new URL(url).pathname + (new URL(url).search || '');

      const response = this.generateResponse(
        method.toUpperCase(),
        uri,
        digestParts.nonce,
        ncStr,
        cnonce,
        digestParts.qop || 'auth',
        digestParts.realm
      );

      const authHeader = `Digest username="${this.username}", realm="${digestParts.realm}", nonce="${digestParts.nonce}", uri="${uri}", qop=${digestParts.qop || 'auth'}, nc=${ncStr}, cnonce="${cnonce}", response="${response}", algorithm="MD5"`;

      const authConfig = {
        method,
        url,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/vnd.atlas.2023-02-01+json',
          'Authorization': authHeader
        },
        validateStatus: (status) => true
      };

      if (data) {
        authConfig.data = data;
      }

      return await axios(authConfig);
    } catch (error) {
      throw error;
    }
  }
}

// Generic Atlas API proxy endpoint
app.post('/api/atlas-proxy', async (req, res) => {
  const { publicKey, privateKey, method, endpoint, body } = req.body;

  if (!publicKey || !privateKey) {
    return res.status(400).json({ error: 'API keys are required' });
  }

  if (!method || !endpoint) {
    return res.status(400).json({ error: 'Method and endpoint are required' });
  }

  const url = `${ATLAS_BASE_URL}${endpoint}`;
  const auth = new DigestAuth(publicKey, privateKey);

  try {
    const response = await auth.makeRequest(method, url, body || null);
    res.status(response.status).json({
      status: response.status,
      statusText: response.statusText,
      data: response.data,
      headers: response.headers
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to connect to Atlas API',
      message: error.message
    });
  }
});

// Save settings to config.json (gitignored)
app.post('/api/settings/save', (req, res) => {
  const { publicKey, privateKey, orgId, projectId } = req.body;
  const config = { publicKey, privateKey, orgId, projectId };
  try {
    fs.writeFileSync(CONFIG_PATH, JSON.stringify(config, null, 2), 'utf8');
    res.json({ success: true, message: 'Settings saved to config.json (gitignored)' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Load settings from config.json
app.get('/api/settings/load', (req, res) => {
  try {
    if (fs.existsSync(CONFIG_PATH)) {
      const data = fs.readFileSync(CONFIG_PATH, 'utf8');
      const config = JSON.parse(data);
      res.json({ success: true, data: config });
    } else {
      res.json({ success: false, message: 'No saved settings found' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Clear saved settings
app.delete('/api/settings/clear', (req, res) => {
  try {
    if (fs.existsSync(CONFIG_PATH)) {
      fs.unlinkSync(CONFIG_PATH);
    }
    res.json({ success: true, message: 'Saved settings cleared' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Atlas API Showcase Backend is running' });
});

// Catch-all: serve frontend index.html for client-side routing
app.get('*', (req, res) => {
  const indexPath = path.join(__dirname, '..', 'frontend', 'dist', 'index.html');
  if (fs.existsSync(indexPath)) {
    res.sendFile(indexPath);
  } else {
    res.status(404).json({ error: 'Not found' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Atlas API Showcase running on http://localhost:${PORT}`);
});
