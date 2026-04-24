const express = require('express');
const path    = require('path');
const { parseAllExams, hasFrenchFiles } = require('./parser');
const { saveResult, getHistory } = require('./db');

const app     = express();
const PORT    = 3000;
const EXAM_DIR = path.join(
  __dirname,
  '../practice-exam'
);

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Load questions for both languages at startup
const questions = {
  en: parseAllExams(EXAM_DIR, 'en'),
  fr: parseAllExams(EXAM_DIR, 'fr')
};

const frAvailable = hasFrenchFiles(EXAM_DIR);
console.log(`\nFrench translations: ${frAvailable ? '✓ available' : '✗ not found'}`);

app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

app.get('/api/stats', (req, res) => {
  const lang = req.query.lang === 'fr' ? 'fr' : 'en';
  const pool = questions[lang];

  const examCounts = {};
  pool.forEach(q => {
    examCounts[q.examNumber] = (examCounts[q.examNumber] || 0) + 1;
  });

  res.json({
    total:         pool.length,
    exams:         Object.keys(examCounts).length,
    examCounts,
    frAvailable,
    lang
  });
});

app.get('/api/quiz', (req, res) => {
  const lang       = req.query.lang === 'fr' ? 'fr' : 'en';
  const count      = Math.max(1, parseInt(req.query.count) || 65);
  const mode       = req.query.mode || 'random';
  const examNumber = req.query.exam ? parseInt(req.query.exam) : null;

  let pool = questions[lang];

  if (mode === 'exam' && examNumber) {
    pool = pool.filter(q => q.examNumber === examNumber);
  }

  if (pool.length === 0) {
    return res.status(404).json({ error: 'No questions found.' });
  }

  const selected  = shuffle(pool).slice(0, Math.min(count, pool.length));
  const out       = selected.map((q, i) => ({ ...q, id: `q_${i}` }));

  res.json({ questions: out, total: out.length, lang });
});

app.post('/api/results', (req, res) => {
  const { mode, exam_number, lang, score, correct, incorrect, skipped, total, duration_secs, passed } = req.body;
  try {
    saveResult({
      date: new Date().toISOString(),
      mode: mode || 'random',
      exam_number: exam_number || null,
      lang: lang || 'en',
      score: Math.round(score),
      correct: correct || 0,
      incorrect: incorrect || 0,
      skipped: skipped || 0,
      total: total || 0,
      duration_secs: Math.round(duration_secs) || 0,
      passed: passed ? 1 : 0
    });
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/history', (req, res) => {
  const limit = Math.min(100, parseInt(req.query.limit) || 20);
  res.json({ sessions: getHistory(limit) });
});

app.listen(PORT, () => {
  console.log(`\n✓ CertPrep running → http://localhost:${PORT}\n`);
}).on('error', err => {
  if (err.code === 'EADDRINUSE') {
    console.error(`\n✗ Port ${PORT} is already in use.`);
    console.error(`  Free it with:  kill $(lsof -t -i:${PORT})\n`);
  } else {
    console.error(err);
  }
  process.exit(1);
});
