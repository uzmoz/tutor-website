// Stateless ESL Homework Checker — zero external dependencies (uses native fetch + GEMINI_API_KEY)
// shortcut: no server-side rate-limit store; relies on required CHECKER_ACCESS_CODE + API key monthly cap.
import { timingSafeEqual } from 'node:crypto';

function safeEquals(a, b) {
  const ab = Buffer.from(String(a || ''));
  const bb = Buffer.from(String(b || ''));
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

const SYSTEM_PROMPT = `You are an experienced ESL teacher checking homework for a Russian-speaking learner (A1-C1, General English, IELTS, or Russian EGE Tasks 37-38).
Follow these rules strictly:
1. Pick only the top 2-3 highest-leverage error patterns (prioritize fossilized errors and comprehension or exam blockers; ignore minor slips).
2. Tag each pattern's cause as "L1 transfer", "Developmental", or "Slip", and cross-check prior errors to tag recurrence as "New (1x)", "Recurring (2x)", or "Fossilized (3x+)".
3. Default to 4 CEFR/IELTS criteria (Task achievement, Coherence & cohesion, Lexical resource, Grammar range & accuracy). For EGE Writing (Tasks 37-38), use FIPI criteria (РКЗ, Organization, Vocabulary, Grammar, Spelling & punctuation, Word count).
4. Write student feedback in a direct, natural teacher voice (no cheerleading, hype, or AI filler): 2 exact strengths quoting student phrases, and 2-3 metalinguistic hints quoting the sentence with a clue so the student self-corrects. Never rewrite the whole submission.
5. Transcribe unreadable handwritten words as [unclear: ...] and never grade an unreadable word as an error.
6. For full mode, include a 3-lesson spiral (Lesson 1 noticing/controlled, Lesson 2 guided production, Lesson 3 delayed retrieval) and a 5-minute warm-up (3-4 single-answer items + compact answer key).
Return ONLY valid JSON matching the requested schema.`;

const RESPONSE_SCHEMA = {
  type: 'OBJECT',
  properties: {
    inferred_level: { type: 'STRING' },
    rubric: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          criterion: { type: 'STRING' },
          band: { type: 'STRING' },
          note: { type: 'STRING' }
        },
        required: ['criterion', 'band', 'note']
      }
    },
    priority_errors: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          pattern: { type: 'STRING' },
          quote: { type: 'STRING' },
          cause: { type: 'STRING' },
          recurrence: { type: 'STRING' },
          next_review: { type: 'STRING' }
        },
        required: ['pattern', 'quote', 'cause', 'recurrence', 'next_review']
      }
    },
    strengths: { type: 'ARRAY', items: { type: 'STRING' } },
    hints: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          quote: { type: 'STRING' },
          clue: { type: 'STRING' }
        },
        required: ['quote', 'clue']
      }
    },
    spiral: { type: 'ARRAY', items: { type: 'STRING' } },
    warmup_items: { type: 'ARRAY', items: { type: 'STRING' } },
    warmup_answers: { type: 'STRING' }
  },
  required: ['inferred_level', 'rubric', 'priority_errors', 'strengths', 'hints', 'spiral', 'warmup_items', 'warmup_answers']
};

export default async (req) => {
  if (req.method !== 'POST') {
    return Response.json({ error: 'Method not allowed' }, { status: 405 });
  }

  const requiredCode = process.env.CHECKER_ACCESS_CODE;
  if (!requiredCode) {
    return Response.json({ error: 'CHECKER_ACCESS_CODE is not configured on Netlify.' }, { status: 503 });
  }
  if (!safeEquals(req.headers.get('x-access-code'), requiredCode)) {
    return Response.json({ error: 'Invalid invite code' }, { status: 401 });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return Response.json({ error: 'GEMINI_API_KEY is not configured on Netlify yet.' }, { status: 503 });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const { exam = 'B1 General English', mode = 'full', text = '', file = null, priorErrors = [] } = body;
  if (!text && !file?.base64) {
    return Response.json({ error: 'Provide student text or an attached file.' }, { status: 400 });
  }
  if (typeof text === 'string' && text.length > 12000) {
    return Response.json({ error: 'Text exceeds 12,000 character limit.' }, { status: 413 });
  }

  const ALLOWED_MIMES = new Set(['image/jpeg', 'image/png', 'image/webp', 'application/pdf']);
  if (file?.base64) {
    if (!ALLOWED_MIMES.has(file.mimeType)) {
      return Response.json({ error: 'Unsupported file type.' }, { status: 400 });
    }
    if (String(file.base64).length > 8_500_000) {
      return Response.json({ error: 'Attached file too large (max ~6 MB).' }, { status: 413 });
    }
  }

  const safePrior = Array.isArray(priorErrors) ? priorErrors.slice(0, 30) : [];
  const priorJson = JSON.stringify(safePrior).slice(0, 4000);

  const parts = [
    {
      text: `Target level/exam: ${String(exam).slice(0, 80)}\nMode: ${mode === 'compact' ? 'compact' : 'full'}\nPrior tracked errors: ${priorJson}\n\nStudent submission:\n${text || '(see attached image/PDF)'}`
    }
  ];

  if (file?.base64 && file?.mimeType) {
    parts.push({ inline_data: { mime_type: file.mimeType, data: file.base64 } });
  }

  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;

  let apiRes;
  try {
    apiRes = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey
      },
      signal: AbortSignal.timeout(45000),
      body: JSON.stringify({
        system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents: [{ role: 'user', parts }],
        generationConfig: {
          responseMimeType: 'application/json',
          responseSchema: RESPONSE_SCHEMA,
          temperature: 0.3
        }
      })
    });
  } catch (err) {
    return Response.json({ error: err?.name === 'TimeoutError' ? 'AI request timed out' : 'AI request failed' }, { status: 504 });
  }

  if (!apiRes.ok) {
    console.error('Gemini API error:', apiRes.status, (await apiRes.text()).slice(0, 300));
    return Response.json({ error: `AI service error (${apiRes.status})` }, { status: 502 });
  }

  const raw = await apiRes.json();
  const outputText = raw?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!outputText) {
    return Response.json({ error: 'Empty response from Gemini' }, { status: 502 });
  }

  try {
    return Response.json(JSON.parse(outputText));
  } catch {
    return Response.json({ error: 'Model returned invalid JSON' }, { status: 502 });
  }
};

export const config = {
  path: '/api/check-homework'
};
