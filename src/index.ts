import { Hono } from "hono";

type Bindings = { AI: Ai; ASSETS: Fetcher };
const app = new Hono<{ Bindings: Bindings }>();

// GET /api/define?word=serendipity -> normalized definition from dictionaryapi.dev (free, no key)
app.get("/api/define", async (c) => {
  const word = (c.req.query("word") || "").trim();
  if (!word) return c.json({ error: "word required" }, 400);
  const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`);
  if (!res.ok) return c.json({ error: `No definition found for "${word}"` }, 404);
  const data = (await res.json()) as any[];
  const entry = data[0];
  const phonetic = entry.phonetic || entry.phonetics?.find((p: any) => p.text)?.text || "";
  const audio = entry.phonetics?.find((p: any) => p.audio)?.audio || "";
  const meanings = (entry.meanings || []).map((m: any) => ({
    partOfSpeech: m.partOfSpeech,
    definitions: (m.definitions || []).slice(0, 4).map((d: any) => ({ definition: d.definition, example: d.example || "" })),
    synonyms: (m.synonyms || []).slice(0, 6),
    antonyms: (m.antonyms || []).slice(0, 6),
  }));
  return c.json({ word: entry.word, phonetic, audio, meanings });
});

// GET /api/usage?word=.. -> AI-generated example sentences + a memorable mnemonic
app.get("/api/usage", async (c) => {
  const word = (c.req.query("word") || "").trim();
  if (!word) return c.json({ error: "word required" }, 400);
  const out = (await c.env.AI.run("@cf/meta/llama-3.1-8b-instruct", {
    messages: [
      { role: "system", content: "You help learners. Be concise." },
      { role: "user", content: `For the word "${word}": give 3 natural example sentences (varied register) and one short mnemonic to remember its meaning. Use markdown with headings "Examples" and "Mnemonic".` },
    ],
  })) as { response?: string };
  return c.json({ word, usage: out.response ?? "" });
});

export default app;
