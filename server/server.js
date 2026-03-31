import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import Groq from 'groq-sdk';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

app.post("/summarize", async (req, res) => {
    const { transactions } = req.body;

    const response = await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages: [
            { role: "user", content: `Analysiere die Ausgaben und gib 3 kurze Spartipps. Antworte auf Deutsch, maximal 5 Sätze: ${JSON.stringify(transactions)}`}
]
    });

    res.json({ analysation: response.choices[0].message.content });
});

app.listen(3000, () => console.log("Server läuft auf Port 3000"));