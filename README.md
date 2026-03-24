# ⚖️ Nyaya — Indian Law Assistant (FREE with Google Gemini)

---

## 🔑 Step 1 — Get FREE Gemini API Key (No credit card needed)

1. Go to 👉 https://aistudio.google.com/apikey
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Copy the key

---

## ⚙️ Step 2 — Add your API Key

Open `server/.env` and replace the placeholder:

```
GEMINI_API_KEY=paste_your_key_here
PORT=5000
```

---

## 🚀 Step 3 — Start the Backend

Open a terminal in the `server/` folder:

```bash
cd server
npm install
npm start
```

You should see:
```
⚖️  Nyaya Backend running on http://localhost:5000
🔑  Gemini API Key: ✅ Configured
```

---

## 🌐 Step 4 — Start the Frontend

Open a **new terminal** in the `client/` folder:

```bash
cd client
npm install
npm start
```

App opens automatically at 👉 http://localhost:3000

---

## 📁 Project Structure

```
nyaya-gemini/
├── server/
│   ├── server.js       ← Express backend (calls Gemini API)
│   ├── .env            ← Your API key goes here
│   └── package.json
├── client/
│   ├── src/
│   │   ├── App.jsx     ← React chatbot UI
│   │   ├── App.css     ← Styles
│   │   └── index.js
│   └── package.json
└── README.md
```

---

## ✅ Free Tier Limits (Gemini 1.5 Flash)
- **15 requests per minute**
- **1,500 requests per day**
- **1 million tokens per minute**
- No credit card required!

---

> ⚠️ For informational purposes only. Not a substitute for professional legal advice.
