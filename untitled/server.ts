import express from 'express';
import cors from 'cors';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { db } from './src/db/index.js';
import { schemes } from './src/db/schema.js';
import { eq } from 'drizzle-orm';
import { v4 as uuidv4 } from 'uuid';

import { GoogleGenAI } from '@google/genai';

let aiClient: GoogleGenAI | null = null;

function getAIClient() {
  if (!aiClient) {
    if (!process.env.GEMINI_API_KEY) {
      console.warn("GEMINI_API_KEY is missing. Chat might not work properly.");
    }
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // --- API Routes ---
  
  // List all available schemes
  app.get('/api/schemes', async (req, res) => {
    try {
      const allSchemes = await db.select({
        id: schemes.id,
        name: schemes.name,
        updatedAt: schemes.updatedAt
      }).from(schemes);
      res.json(allSchemes);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Failed to fetch schemes' });
    }
  });

  // Get a single scheme by ID
  app.get('/api/schemes/:id', async (req, res) => {
    try {
      const scheme = await db.select().from(schemes).where(eq(schemes.id, req.params.id));
      if (scheme.length === 0) {
        return res.status(404).json({ error: 'Scheme not found' });
      }
      
      const data = scheme[0];
      res.json({
        ...data,
        nodes: JSON.parse(data.nodes),
        edges: JSON.parse(data.edges),
        settings: data.settings ? JSON.parse(data.settings) : undefined
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Failed to fetch scheme' });
    }
  });

  // Save or update a scheme
  app.post('/api/schemes', async (req, res) => {
    try {
      const { id, name, nodes, edges, settings } = req.body;
      const targetId = id || uuidv4();
      
      const now = Date.now();
      
      const result = await db.insert(schemes)
        .values({
          id: targetId,
          name: name || 'Untitled Scheme',
          nodes: JSON.stringify(nodes || []),
          edges: JSON.stringify(edges || []),
          settings: settings ? JSON.stringify(settings) : null,
          updatedAt: now
        })
        .onConflictDoUpdate({
          target: schemes.id,
          set: {
            name: name || 'Untitled Scheme',
            nodes: JSON.stringify(nodes || []),
            edges: JSON.stringify(edges || []),
            settings: settings ? JSON.stringify(settings) : null,
            updatedAt: now
          }
        })
        .returning();
        
      res.json({ id: targetId, message: 'Saved successfully' });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Failed to save scheme' });
    }
  });

  // Chat endpoint
  app.post('/api/chat_custom', async (req, res) => {
    try {
      const { messages } = req.body;
      console.log('req.body:', req.body);
      
      if (!Array.isArray(messages)) {
        throw new Error("Invalid messages format");
      }
      
      res.setHeader('Content-Type', 'text/event-stream');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Connection', 'keep-alive');

      const systemInstruction = `Вы — мощный ИИ-ассистент, встроенный в этот конструктор блок-схем и диаграмм.
Ваша цель — понимать разные предложения, поддерживать свободный диалог на любые темы и знать все функции сайта.
Вот все функции, которые вам нужно знать:
1) Создание узлов: перетаскивание (drag-and-drop) из левой панели или двойной клик по пустой области холста.
2) Соединение узлов: навести на узел, зажать точку (handle) на его краю и протянуть линию к точке другого узла.
3) Настройка стиля: выделить нужный узел или связь кликом, затем изменить цвета, текст или параметры в панели свойств.
4) Удаление: выбрать узел/связь и нажать клавишу Delete или Backspace.
5) Экспорт: в верхней панели есть кнопка экспорта (сохраняет схему в картинку).
6) Сохранение: все изменения автоматически сохраняются в базу данных SQLite на сервере, схема никуда не пропадёт.
7) Навигация: можно перетаскивать холст левой кнопкой мыши и менять масштаб колесиком.

Отвечайте естественно, дружелюбно и умно. Не используйте жесткие шаблоны. У вас нет лимитов на запросы.`;

      let response;
      let retries = 3;
      let geminiSuccess = false;
      while (retries > 0) {
        try {
          response = await getAIClient().models.generateContentStream({
            model: 'gemini-2.5-flash',
            contents: messages,
            config: {
              systemInstruction: systemInstruction,
            }
          });
          geminiSuccess = true;
          break; // If successful, exit the retry loop
        } catch (err: any) {
          retries--;
          if (retries === 0) {
             console.error(`AI call failed after retries:`, err.message || err);
             geminiSuccess = false;
          } else {
             // Wait 2 seconds before retrying
             await new Promise(resolve => setTimeout(resolve, 2000));
          }
        }
      }

      if (geminiSuccess && response) {
        for await (const chunk of response) {
          if (chunk.text) {
            res.write(`data: ${JSON.stringify({ text: chunk.text })}\n\n`);
          }
        }
      } else {
        // Fallback to local intelligent mock
        const text = (messages[messages.length - 1]?.parts?.[0]?.text || '').toLowerCase();
        let fallbackText = "К сожалению, облачный ИИ сейчас недоступен (превышен лимит запросов), но я — локальный помощник! Я знаю, что для создания узлов нужно сделать двойной клик или перетащить блок слева, для соединения — протянуть линию от точек на краях, а стиль настраивается по клику. Вы можете скачать картинку кнопкой сверху, а сохраняется всё автоматически. Чем помочь?";
        if (text.includes('привет')) fallbackText = "Привет! Облачный ИИ временно отдыхает, но я локально готов вам помочь со схемами.";
        else if (text.includes('создать') || text.includes('добавить') || text.includes('узел')) fallbackText = "Добавить узел легко: перетащите его из панели слева на холст, или сделайте двойной клик по пустому месту.";
        else if (text.includes('соедин') || text.includes('связ')) fallbackText = "Чтобы связать узлы, наведите курсор на узел, зажмите левую кнопку на появившейся точке (handle) и тяните к другому узлу.";
        else if (text.includes('стиль') || text.includes('цвет') || text.includes('фон')) fallbackText = "Выделите узел или связь, чтобы появилась панель настройки стиля. Там можно поменять цвета и шрифт.";
        else if (text.includes('удал')) fallbackText = "Просто выделите узел или связь кликом и нажмите клавишу Delete или Backspace.";
        else if (text.includes('экспорт') || text.includes('сохранить как') || text.includes('картинк')) fallbackText = "В верхней панели есть кнопка экспорта, которая сохранит вашу текущую схему как изображение.";
        
        const words = fallbackText.split(' ');
        for (const word of words) {
          res.write(`data: ${JSON.stringify({ text: word + ' ' })}\n\n`);
          await new Promise(resolve => setTimeout(resolve, 50));
        }
      }

      res.write('data: [DONE]\n\n');
      res.end();
    } catch (err: any) {
      console.error('Chat error:', err);
      res.write(`data: ${JSON.stringify({ error: 'MY ERROR: ' + String(err.message || err) })}\n\n`);
      res.write('data: [DONE]\n\n');
      res.end();
    }
  });

  // --- Vite Middleware (Development) / Static Files (Production) ---
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch(console.error);
