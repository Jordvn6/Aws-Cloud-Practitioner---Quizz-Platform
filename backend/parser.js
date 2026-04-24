const fs   = require('fs');
const path = require('path');

function processDetails(question, lines) {
  const text = lines.join('\n');

  // Handle both English "Correct answer:" and French "Bonne réponse:" (if ever present)
  const answerMatch = text.match(
    /(?:Correct\s+answer|Bonne\s+r[eé]ponse):\s*([A-E][, A-E]*)/i
  );
  if (answerMatch) {
    question.correctAnswers = answerMatch[1]
      .split(/[\s,]+/)
      .map(l => l.trim().toUpperCase())
      .filter(l => /^[A-E]$/.test(l));
    if (question.correctAnswers.length > 1) question.isMultiple = true;
  }

  // Handle both English "Explanation:" and French "Explication:"
  const expMatch = text.match(/(?:Explanation|Explication):([\s\S]+)/i);
  if (expMatch) {
    question.explanation = expMatch[1]
      .replace(/<[^>]+>/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }
}

function parseExamFile(filePath, examNumber) {
  const content = fs.readFileSync(filePath, 'utf8');
  const lines   = content.split('\n');
  const questions = [];

  let currentQ     = null;
  let inDetails    = false;
  let detailsLines = [];

  for (const line of lines) {
    const trimmed = line.trim();

    if (trimmed.startsWith('<details')) {
      inDetails    = true;
      detailsLines = [];
      continue;
    }

    if (trimmed === '</details>') {
      inDetails = false;
      if (currentQ) processDetails(currentQ, detailsLines);
      detailsLines = [];
      continue;
    }

    if (inDetails) {
      if (!trimmed.startsWith('<summary')) detailsLines.push(trimmed);
      continue;
    }

    if (
      trimmed === '---' ||
      trimmed.startsWith('layout:') ||
      trimmed.startsWith('# ') ||
      trimmed === ''
    ) continue;

    // Option line: "    - A. text"
    const optionMatch = line.match(/^[ \t]+-\s+([A-E])\.\s+(.*)/);
    if (optionMatch && currentQ) {
      currentQ.options.push({ letter: optionMatch[1], text: optionMatch[2].trim() });
      continue;
    }

    // New question: "N. text"
    const qMatch = line.match(/^(\d+)\.\s+(.*)/);
    if (qMatch) {
      if (currentQ && currentQ.options.length > 0) questions.push(currentQ);
      const qText = qMatch[2].trim();
      currentQ = {
        examNumber,
        questionNumber: parseInt(qMatch[1]),
        question:      qText,
        options:       [],
        correctAnswers: [],
        isMultiple:    /choisir|choose\s+(two|2|three|3)|deux|trois/i.test(qText),
        explanation:   ''
      };
      continue;
    }
  }

  if (currentQ && currentQ.options.length > 0) questions.push(currentQ);

  return questions.filter(q => q.correctAnswers.length > 0);
}

/**
 * Load all exams for a given language.
 * lang = 'en' → practice-exam-N.md
 * lang = 'fr' → practice-exam-N-fr.md  (falls back to EN if file missing)
 */
function parseAllExams(examDir, lang = 'en') {
  const all    = [];
  const suffix = lang === 'fr' ? '-fr' : '';

  console.log(`\nLoading ${lang.toUpperCase()} exam files...`);

  for (let i = 1; i <= 23; i++) {
    let fp = path.join(examDir, `practice-exam-${i}${suffix}.md`);

    // Fall back to English if the translated file doesn't exist yet
    if (!fs.existsSync(fp)) {
      if (lang === 'fr') {
        fp = path.join(examDir, `practice-exam-${i}.md`);
        if (!fs.existsSync(fp)) continue;
      } else {
        continue;
      }
    }

    try {
      const qs = parseExamFile(fp, i);
      qs.forEach(q => { q.lang = lang; });
      all.push(...qs);
      console.log(`  Exam ${String(i).padStart(2)}: ${qs.length} questions`);
    } catch (e) {
      console.error(`  Exam ${i}: ERROR — ${e.message}`);
    }
  }

  const examCount = [...new Set(all.map(q => q.examNumber))].length;
  console.log(`  Total: ${all.length} questions across ${examCount} exams`);
  return all;
}

/** Returns true if at least one French translated file exists. */
function hasFrenchFiles(examDir) {
  return fs.existsSync(path.join(examDir, 'practice-exam-1-fr.md'));
}

module.exports = { parseAllExams, parseExamFile, hasFrenchFiles };
