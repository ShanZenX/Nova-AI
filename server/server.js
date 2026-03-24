const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

// ✅ Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// ✅ Use latest working model (auto handled by SDK)
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
const SYSTEM_PROMPT = `You are Nyaya, an expert AI assistant specializing in Indian law.

- Explain clearly in simple English
- Mention sections when possible
- Give step-by-step guidance
- End with legal disclaimer.`;

// ✅ Chat endpoint
app.post('/api/chat', async (req, res) => {
  const { messages } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'Messages array is required' });
  }

  try {
    // Convert messages into single prompt
    const chatHistory = messages.map(m => 
      `${m.role === 'assistant' ? 'AI' : 'User'}: ${m.content}`
    ).join('\n');

    const finalPrompt = `
${SYSTEM_PROMPT}

Conversation:
${chatHistory}

AI:
`;

    console.log("📡 Calling Gemini SDK...");

    const result = await model.generateContent(finalPrompt);
    const response = await result.response;
    const reply = response.text();

    res.json({ reply });

  } catch (error) {
    console.error('❌ Gemini Error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// ✅ Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    apiKeyConfigured: !!process.env.GEMINI_API_KEY,
    message: 'Nyaya backend is running'
  });
});

app.listen(PORT, () => {
  console.log(`⚖️ Nyaya Backend running on http://localhost:${PORT}`);
});