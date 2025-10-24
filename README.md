# ESP32 HTTP→HTTPS Relay Service

This simple relay service accepts plain HTTP POST requests from your ESP32 and forwards them to the Replit HTTPS endpoint.

## Why is this needed?

- **ESP32 SIM7000E**: Works perfectly with plain HTTP
- **Replit Platform**: Forces all traffic to HTTPS (301 redirect on HTTP)
- **Solution**: This relay bridges the gap

## How it works

```
ESP32 → HTTP → Relay Service → HTTPS → Replit
```

## Deployment Options

### Option 1: Railway (Recommended - Free Tier Available)

1. Create account at https://railway.app
2. Click "New Project" → "Deploy from GitHub repo"
3. Connect your GitHub account
4. Push this `relay_service` folder to a GitHub repo
5. Select the repo and deploy
6. Railway will auto-detect Node.js and deploy
7. Get your public URL (e.g., `your-app.railway.app`)

**Update ESP32 firmware:**
```cpp
const char* SERVER = "your-app.railway.app";  // Change this line
```

### Option 2: Render (Free Tier)

1. Create account at https://render.com
2. Click "New" → "Web Service"
3. Connect GitHub repo with this code
4. Build Command: `npm install`
5. Start Command: `npm start`
6. Deploy
7. Get your URL (e.g., `your-app.onrender.com`)

### Option 3: Glitch (Easiest)

1. Go to https://glitch.com
2. Click "New Project" → "Import from GitHub"
3. Import this folder
4. Glitch will auto-start the service
5. Get your URL (e.g., `your-project.glitch.me`)

### Option 4: Your Own VPS

If you have a VPS with Node.js:

```bash
cd relay_service
npm install
npm start
```

The service runs on port 3000 by default.

## Testing the Relay

Test with curl:
```bash
curl -X POST http://your-relay-url/upload \
  -H "Content-Type: application/json" \
  -d '{
    "esp32_id": "DEVICE-004",
    "api_key": "df6bbbe3-dadb-4009-a382-6ac8330b7248",
    "timestamp": 123,
    "temperatures": [{"probe": 1, "temperature": 23.5}]
  }'
```

You should see the relay forward it to Replit and return the response.

## ESP32 Firmware Update

Once deployed, update your ESP32 firmware:

```cpp
// Change this line:
const char* SERVER = "your-relay-url";  // e.g., "my-relay.railway.app"
```

That's it! Your ESP32 will now use plain HTTP to talk to the relay, and the relay handles HTTPS to Replit.

## Security Note

This relay is simple and accepts any POST request. For production, consider adding:
- API key validation
- Rate limiting
- IP whitelisting

## Monitoring

The relay logs all requests to console:
- 📨 Received requests from ESP32
- ✅ Successful forwards to Replit
- ❌ Any errors

Check your deployment platform's logs to see activity.
