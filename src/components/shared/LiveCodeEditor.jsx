import { useState, useCallback } from 'react';

export default function LiveCodeEditor({ code: initialCode, title, description }) {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState('');

  const runCode = useCallback(() => {
    const logs = [];
    const sandboxConsole = {
      log: function () {
        const args = Array.from(arguments).map(a => {
          if (a === null) return 'null';
          if (a === undefined) return 'undefined';
          if (typeof a === 'object') return JSON.stringify(a, null, 2);
          return String(a);
        });
        logs.push(args.join(' '));
      }
    };
    try {
      const fn = new Function('console', code);
      fn(sandboxConsole);
    } catch (e) {
      logs.push('Error: ' + e.message);
    }
    setOutput(logs.join('\n'));
  }, [code]);

  const resetCode = useCallback(() => {
    setCode(initialCode);
    setOutput('');
  }, [initialCode]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      const newVal = code.substring(0, start) + '  ' + code.substring(end);
      setCode(newVal);
      setTimeout(() => { e.target.selectionStart = e.target.selectionEnd = start + 2; }, 0);
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      runCode();
    }
  }, [code, runCode]);

  return (
    <div className="live-code-editor">
      {title && <h4 className="mt-4">{title}</h4>}
      {description && <p>{description}</p>}
      <textarea
        className="sandbox-editor"
        spellCheck="false"
        value={code}
        onChange={e => setCode(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <div className="sandbox-controls">
        <button className="btn btn-success btn-sm" onClick={runCode}>&#9654; Run</button>
        <button className="btn btn-outline-light btn-sm" onClick={resetCode}>Reset</button>
      </div>
      <div className="sandbox-output">
        {output || 'Click "Run" to execute... (Ctrl+Enter)'}
      </div>
    </div>
  );
}
