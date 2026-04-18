import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import OpenAI from 'openai';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataFile = path.join(__dirname, 'data', 'financial.json');

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'dist')));

const defaultFinancialData = {
  income: 62000,
  expenses: 28000,
  savings: 34000,
  savingsRate: 54.8
};

const loadFinancialData = async () => {
  try {
    const data = await fs.readFile(dataFile, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    return defaultFinancialData;
  }
};

const saveFinancialData = async (payload) => {
  await fs.writeFile(dataFile, JSON.stringify(payload, null, 2), 'utf-8');
};

app.get('/api/financial', async (req, res) => {
  const data = await loadFinancialData();
  res.json(data);
});

app.post('/api/financial', async (req, res) => {
  const payload = req.body;
  if (!payload || typeof payload !== 'object') {
    return res.status(400).json({ error: 'Invalid financial data payload' });
  }
  await saveFinancialData(payload);
  res.json({ success: true, data: payload });
});

app.post('/api/chat', async (req, res) => {
  const { message, financialData } = req.body;

  if (!message || typeof message !== 'string') {
    return res.status(400).json({ error: 'Message is required' });
  }

  const financialSummary = financialData
    ? `Financial data: income ₹${financialData.income}, expenses ₹${financialData.expenses}, savings ₹${financialData.savings}, savings rate ${financialData.savingsRate}%.`
    : 'No financial data was provided.';

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4.1-mini',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful and trustworthy financial planning assistant that provides friendly, accurate budget advice.'
        },
        {
          role: 'user',
          content: `${financialSummary}\n\nUser question: ${message}`
        }
      ],
      max_tokens: 350,
      temperature: 0.7
    });

    const reply = response.choices?.[0]?.message?.content || 'I could not generate a response at this time.';
    res.json({ reply });
  } catch (error) {
    console.error('OpenAI error:', error);
    res.status(500).json({ error: 'AI request failed' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server running at http://localhost:${PORT}`);
});
