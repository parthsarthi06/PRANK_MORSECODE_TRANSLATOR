import { useMemo, useState } from 'react';

const API_BASE = 'http://localhost:5000';

export default function App() {
  const [encodeText, setEncodeText] = useState('');
  const [encodeResult, setEncodeResult] = useState('');
  const [encodeLoading, setEncodeLoading] = useState(false);
  const [encodeError, setEncodeError] = useState('');

  const [decodeMorse, setDecodeMorse] = useState('');
  const [decodeResult, setDecodeResult] = useState('');
  const [decodeLoading, setDecodeLoading] = useState(false);
  const [decodeError, setDecodeError] = useState('');

  const encodeBody = useMemo(() => ({ text: encodeText }), [encodeText]);
  const decodeBody = useMemo(() => ({ morse: decodeMorse }), [decodeMorse]);

  async function handleEncode() {
    setEncodeError('');
    setEncodeLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/morse/encode`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(encodeBody)
      });

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || 'Failed to encode');
      }

      const data = await res.json();
      setEncodeResult(data?.morse ?? '');
    } catch (e) {
      setEncodeError(e?.message || 'Failed to encode.');
      setEncodeResult('');
    } finally {
      setEncodeLoading(false);
    }
  }

  async function handleDecode() {
    setDecodeError('');
    setDecodeLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/morse/decode`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(decodeBody)
      });

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || 'Failed to decode');
      }

      const data = await res.json();
      setDecodeResult(data?.text ?? '');
    } catch (e) {
      setDecodeError(e?.message || 'Failed to decode.');
      setDecodeResult('');
    } finally {
      setDecodeLoading(false);
    }
  }

  return (
    <div className="page">
      <header className="header">
        <h1>Morse Code Translator</h1>
        <p>English ⇄ Morse</p>
      </header>

      <main className="grid">
        <section className="card">
          <h2>Encode</h2>
          <label>
            Input text
            <textarea
              value={encodeText}
              onChange={(e) => setEncodeText(e.target.value)}
              placeholder="Type something (A-Z, 0-9, . , ? ! ... )"
              rows={4}
            />
          </label>

          <button className="btn" onClick={handleEncode} disabled={encodeLoading}>
            {encodeLoading ? 'Encoding…' : 'Encode'}
          </button>

          {encodeError ? <div className="error">{encodeError}</div> : null}

          <label>
            Morse output
            <textarea value={encodeResult} readOnly rows={4} />
          </label>
        </section>

        <section className="card">
          <h2>Decode</h2>
          <label>
            Input morse
            <textarea
              value={decodeMorse}
              onChange={(e) => setDecodeMorse(e.target.value)}
              placeholder="e.g. .... . .-.. .-.. ---  (words separated by 3+ spaces)"
              rows={4}
            />
          </label>

          <button className="btn" onClick={handleDecode} disabled={decodeLoading}>
            {decodeLoading ? 'Decoding…' : 'Decode'}
          </button>

          {decodeError ? <div className="error">{decodeError}</div> : null}

          <label>
            Text output
            <textarea value={decodeResult} readOnly rows={4} />
          </label>
        </section>
      </main>

      <footer className="footer">
        <small>Tip: letters are separated by single spaces; words by 3+ spaces.</small>
      </footer>
    </div>
  );
}

