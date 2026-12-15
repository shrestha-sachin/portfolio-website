require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');

const { contactRouter } = require('./contact');
const app = express();
if (process.env.WEBSITE_SITE_NAME) app.set('trust proxy', 1);
app.use(cors({
  origin: ['https://sachinshrestha.com', 'https://www.sachinshrestha.com', 'http://localhost:3000', 'http://localhost:5173', 'http://127.0.0.1:5173'],
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type']
}));
app.use('/api/contact', contactRouter());
app.use(express.json());

const usage = new Map()
setInterval(() => usage.clear(), 60000).unref()
const profileAnswers = import('./frontend/src/answers.js');
app.post('/api/chat', async (req, res) => {
  try {
    const messages = req.body?.messages;
    if (!Array.isArray(messages) || !messages.length || messages.length > 20 ||
        messages.some(m => !['assistant', 'user'].includes(m?.role) ||
          typeof m.content !== 'string' || !m.content.trim() || m.content.length > 6000) ||
        messages.at(-1).role !== 'user') {
      return res.status(400).json({ error: 'Invalid conversation' });
    }
    const count = usage.get(req.ip) || 0
    if (count >= 15) return res.sendStatus(429)
    usage.set(req.ip, count + 1)
    const { prompt, parseReply } = await profileAnswers
    const { AZURE_OPENAI_ENDPOINT, AZURE_OPENAI_DEPLOYMENT, AZURE_OPENAI_API_VERSION, AZURE_OPENAI_API_KEY } = process.env
    if (!AZURE_OPENAI_ENDPOINT || !AZURE_OPENAI_DEPLOYMENT || !AZURE_OPENAI_API_VERSION || !AZURE_OPENAI_API_KEY)
      return res.sendStatus(503)

    const response = await axios.post(
      `${process.env.AZURE_OPENAI_ENDPOINT}/openai/deployments/${process.env.AZURE_OPENAI_DEPLOYMENT}/chat/completions?api-version=${process.env.AZURE_OPENAI_API_VERSION}`,
      {
        messages: prompt(messages),
        max_tokens: 700
      },
      {
        timeout: 25000,
        headers: {
          'Content-Type': 'application/json',
          'api-key': process.env.AZURE_OPENAI_API_KEY
        }
      }
    );

    return res.json(parseReply(response.data.choices?.[0]?.message?.content))
  } catch (error) {
    console.error('Azure OpenAI request failed', error.response?.status || error.code);
    res.status(500).json({ error: 'Failed to process request' });
  }
});

// Add a simple health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Add a root route handler
app.get('/', (req, res) => {
  res.json({
    status: 'API is running',
    endpoints: {
      chat: '/api/chat',
      contact: '/api/contact',
      health: '/health'
    }
  });
});

// Make sure your server.js listens on the port Azure provides
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
