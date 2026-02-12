import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { Groq } from 'groq-sdk';

dotenv.config({ path: './server/.env' });

const key = (process.env.GROQ_API_KEY || '').trim();
console.log('API Key loaded:', key ? `${key.slice(0, 7)}...${key.slice(-4)}` : 'NOT FOUND');
console.log('Key Length:', key.length);
console.log('Was trimmed:', (process.env.GROQ_API_KEY || '').length !== key.length);

const app = express();
app.use(cors());
app.use(express.json());

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

app.post('/api/ask-ai', async (req, res) => {
    try {
        const { query, mode = 'resource' } = req.body;

        if (!query) {
            return res.status(400).json({ error: 'Query is required' });
        }

        const systemPrompts = {
            resource: 'You are a resource discoverer. Provide high-quality links, books, and courses for the topic. Format with bullet points.',
            roadmap: 'You are a career coach. Generate a structured, step-by-step learning roadmap with milestones and estimated timelines. Format with clear headers and bullet points.',
            doubt: 'You are a technical mentor. Explain the logic, concepts, and fix errors in the provided code or problem. Focus on teaching the "why" and "how", not just giving the answer. Format with code blocks and structured explanations.'
        };

        const chatCompletion = await groq.chat.completions.create({
            messages: [
                {
                    role: 'system',
                    content: systemPrompts[mode] || systemPrompts.resource
                },
                {
                    role: 'user',
                    content: query
                }
            ],
            model: 'llama-3.3-70b-versatile',
        });

        const reply = chatCompletion.choices[0]?.message?.content || 'I couldn\'t find any resources for that query.';
        res.json({ response: reply });
    } catch (error) {
        console.error('Groq AI Error:', error);
        res.status(500).json({ error: 'Failed to fetch AI response' });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
