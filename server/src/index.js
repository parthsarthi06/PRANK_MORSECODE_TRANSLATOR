import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));

// Morse mapping
const MORSE_TO_CHAR = new Map([
  ['.-', 'A'], ['-...', 'B'], ['-.-.', 'C'], ['-..', 'D'], ['.', 'E'],
  ['..-.', 'F'], ['--.', 'G'], ['....', 'H'], ['..', 'I'], ['.---', 'J'],
  ['-.-', 'K'], ['.-..', 'L'], ['--', 'M'], ['-.', 'N'], ['---', 'O'],
  ['.--.', 'P'], ['--.-', 'Q'], ['.-.', 'R'], ['...', 'S'], ['-', 'T'],
  ['..-', 'U'], ['...-', 'V'], ['.--', 'W'], ['-..-', 'X'], ['-.--', 'Y'],
  ['--..', 'Z'],

  ['-----', '0'], ['.----', '1'], ['..---', '2'], ['...--', '3'], ['....-', '4'],
  ['.....', '5'], ['-....', '6'], ['--...', '7'], ['---..', '8'], ['----.', '9'],

  ['.-.-.-', '.'], ['--..--', ','], ['..--..', '?'], ['-.-.--', '!'],
  ['-..-.', '/'], ['-.--.', '('], ['-.--.-', ')'],
  ['.-...', '&'], ['---...', ':'], ['-.-.-.', ';'],
  ['-...-', '='], ['.-.-.', '+'], ['-....-', '-'], ['..--.-', '_'],
  ['...-..-', '"'], ['.--.-.', '@'],
]);

const CHAR_TO_MORSE = new Map(Array.from(MORSE_TO_CHAR.entries()).map(([m, c]) => [c, m]));

function normalizeText(text) {
  return (text ?? '')
    .toString()
    .toUpperCase();
}

function encode(text) {
  const t = normalizeText(text);

  // Word separator: 7 spaces (standard), letter separator: 1 space
  // We’ll use: letters separated by single space; words separated by '   '
  // and also trim extra spaces.
  const words = t
    .split(/\s+/)
    .filter(Boolean);

  const encodedWords = words.map((word) => {
    const chars = word.split('');
    return chars
      .map((ch) => {
        const morse = CHAR_TO_MORSE.get(ch);
        return morse ?? '';
      })
      .filter(Boolean)
      .join(' ');
  });

  return encodedWords.join('   ');
}

function decode(morse) {
  const raw = (morse ?? '').toString().trim();
  if (!raw) return '';

  // Standard: letters separated by spaces; words separated by 3 spaces.
  // We'll treat 3+ spaces as word break.
  const words = raw.split(/\s{3,}/g);

  const decodedWords = words.map((w) => {
    const tokens = w.trim().split(/\s+/).filter(Boolean);
    return tokens
      .map((m) => MORSE_TO_CHAR.get(m) ?? '')
      .filter(Boolean)
      .join('');
  });

  return decodedWords.join(' ');
}

app.post('/api/morse/encode', (req, res) => {
  const { text } = req.body ?? {};
  try {
    const morse = encode(text);
    res.json({ morse });
  } catch (e) {
    res.status(400).json({ error: 'Failed to encode.' });
  }
});

app.post('/api/morse/decode', (req, res) => {
  const { morse } = req.body ?? {};
  try {
    const text = decode(morse);
    res.json({ text });
  } catch (e) {
    res.status(400).json({ error: 'Failed to decode.' });
  }
});

app.get('/api/health', (req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Server running on http://localhost:${PORT}`);
});

