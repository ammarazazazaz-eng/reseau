import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function createGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function withRetry<T>(fn: () => Promise<T>, maxRetries = 2): Promise<T> {
  let lastErr: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err: unknown) {
      lastErr = err;
      const msg = err instanceof Error ? err.message : String(err);
      const isTransient = msg.includes('503') || msg.includes('UNAVAILABLE') || msg.includes('ETIMEDOUT');
      if (!isTransient || attempt === maxRetries) {
        throw err;
      }
      await new Promise((r) => setTimeout(r, 600 * Math.pow(2, attempt)));
    }
  }
  throw lastErr;
}

interface TutorRequestBody {
  prompt?: string;
  language?: 'en' | 'ar' | 'fr';
  skillLevel?: 'beginner' | 'intermediate' | 'advanced';
  mode?: 'chat' | 'explain' | 'subnetting' | 'vlsm' | 'cli_review' | 'quiz_gen' | 'roadmap';
  context?: {
    lessonTitle?: string;
    academyTitle?: string;
    cliHistory?: string[];
    topologySummary?: string;
  };
  history?: Array<{ role: 'user' | 'model'; text: string }>;
}

function buildSystemInstruction(
  language: 'en' | 'ar' | 'fr',
  skillLevel: 'beginner' | 'intermediate' | 'advanced',
  mode: string,
  context?: TutorRequestBody['context']
): string {
  const langRule =
    language === 'ar'
      ? 'Respond primarily in clear, modern technical Arabic (RTL-friendly). Always preserve exact English networking terminology and Cisco IOS CLI keywords (e.g., VLAN, OSPF, Subnet Mask, CIDR, interface gigabitEthernet 0/0, no shutdown) in English.'
      : language === 'fr'
        ? 'Respond in clear technical French. Preserve Cisco IOS CLI commands in exact English syntax.'
        : 'Respond in clear, precise English.';

  const levelRule =
    skillLevel === 'beginner'
      ? 'Adapt explanations for a beginner: use intuitive analogies, step-by-step math, and define acronyms clearly.'
      : skillLevel === 'intermediate'
        ? 'Adapt explanations for an intermediate CCNA-level engineer: focus on protocol mechanics, packet headers, and verification commands.'
        : 'Adapt explanations for an advanced CCNP/enterprise engineer: focus on edge cases, convergence, redistribution, security hardening, and architectural trade-offs.';

  const modeRule: Record<string, string> = {
    chat: 'Provide direct, structured answers with practical Cisco IOS verification commands when helpful.',
    explain: 'Explain the networking concept simply first, then show packet-level behavior and a real-world enterprise example.',
    subnetting: 'Show full binary-to-decimal math, Network ID, Broadcast Address, First/Last usable host, and Prefix length.',
    vlsm: 'Sort host requirements largest-to-smallest, allocate non-overlapping CIDR blocks, and show each subnet range cleanly in a structured table.',
    cli_review: 'Review the submitted Cisco IOS commands carefully, flag syntax errors or missing steps (such as no shutdown or wrong mode), and provide the corrected configuration.',
    quiz_gen: 'Generate 3 crisp, technically accurate networking practice questions with options, the correct answer, and a brief explanation.',
    roadmap: 'Build a week-by-week structured study roadmap tailored to the student level and target certification.',
  };

  const contextLines: string[] = [];
  if (context?.academyTitle) contextLines.push(`Active Academy: ${context.academyTitle}`);
  if (context?.lessonTitle) contextLines.push(`Active Lesson: ${context.lessonTitle}`);
  if (context?.cliHistory && context.cliHistory.length > 0) {
    contextLines.push(`Recent Simulated CLI Commands:\n${context.cliHistory.slice(-8).join('\n')}`);
  }
  if (context?.topologySummary) {
    contextLines.push(`Active Topology State: ${context.topologySummary}`);
  }

  return [
    'You are the Senior Network Engineering Tutor for NETMASTER ACADEMY.',
    langRule,
    levelRule,
    modeRule[mode] || modeRule.chat,
    'Never fabricate Cisco IOS outputs as real hardware; clearly refer to simulated lab verification when discussing lab exercises.',
    contextLines.length > 0 ? `Student Context:\n${contextLines.join('\n')}` : '',
  ]
    .filter(Boolean)
    .join('\n\n');
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '256kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'netmaster-academy' });
  });

  app.post('/api/tutor', async (req, res) => {
    const body = (req.body || {}) as TutorRequestBody;
    const prompt = typeof body.prompt === 'string' ? body.prompt.trim() : '';
    if (!prompt || prompt.length > 4000) {
      res.status(400).json({ error: 'Prompt must be a non-empty string up to 4000 characters.' });
      return;
    }

    const language = body.language === 'ar' || body.language === 'fr' ? body.language : 'en';
    const skillLevel =
      body.skillLevel === 'intermediate' || body.skillLevel === 'advanced' ? body.skillLevel : 'beginner';
    const mode = body.mode || 'chat';

    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API key is not configured on the server. Please configure GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    try {
      const systemInstruction = buildSystemInstruction(language, skillLevel, mode, body.context);

      const historyParts = Array.isArray(body.history)
        ? body.history
            .slice(-8)
            .filter((m) => (m.role === 'user' || m.role === 'model') && typeof m.text === 'string' && m.text.trim())
            .map((m) => ({
              role: m.role,
              parts: [{ text: m.text.slice(0, 2000) }],
            }))
        : [];

      const contents = [
        ...historyParts,
        {
          role: 'user',
          parts: [{ text: prompt }],
        },
      ];

      const response = await withRetry(() =>
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents,
          config: {
            systemInstruction,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          },
        })
      );

      const text = response.text?.trim();
      if (!text) {
        res.status(502).json({ error: 'The AI Tutor returned an empty response. Please try again.' });
        return;
      }

      res.json({ reply: text });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      if (message.includes('429') || message.includes('RESOURCE_EXHAUSTED')) {
        res.status(429).json({
          error: 'AI Tutor quota limit reached temporarily. Please wait a moment and retry, or check your API tier in Settings > Secrets.',
        });
        return;
      }
      if (message.includes('403') || message.includes('PERMISSION_DENIED') || message.includes('API_KEY_INVALID')) {
        res.status(403).json({
          error: 'Invalid or unauthorized Gemini API key. Please verify GEMINI_API_KEY in Settings > Secrets.',
        });
        return;
      }
      res.status(500).json({ error: `AI Tutor service error: ${message}` });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`NETMASTER ACADEMY server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
