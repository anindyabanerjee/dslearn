import { useState, useCallback } from 'react';
import { HELPERS } from '../../data/problemHelpers';

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export default function CodingSandbox({ problem }) {
  const [code, setCode] = useState(problem.starterCode);
  const [output, setOutput] = useState('Click "Run" to execute your code...');

  const runCode = useCallback(() => {
    const logs = [];
    const sandboxConsole = {
      log: function () {
        const args = Array.from(arguments).map(a => {
          if (a === null) return 'null';
          if (a === undefined) return 'undefined';
          if (typeof a === 'object') return JSON.stringify(a);
          return String(a);
        });
        logs.push(args.join(' '));
      }
    };

    try {
      const fullCode = HELPERS + '\n' + code + '\n' + problem.testCode +
        '\nconsole.log("---");\nconsole.log(_passed + " passed, " + _failed + " failed");';
      const fn = new Function('console', fullCode);
      fn(sandboxConsole);
    } catch (e) {
      logs.push('Error: ' + e.message);
    }

    let html = '';
    logs.forEach(line => {
      if (line === '---') {
        html += '<hr style="border-color:var(--border);margin:0.4rem 0;">';
      } else if (/^\d+ passed, \d+ failed$/.test(line)) {
        const parts = line.match(/^(\d+) passed, (\d+) failed$/);
        if (parts && parseInt(parts[2]) === 0) {
          html += `<span class="output-pass" style="font-weight:bold;">✓ All ${parts[1]} tests passed!</span>\n`;
        } else if (parts) {
          html += `<span class="output-fail" style="font-weight:bold;">${parts[1]} passed, ${parts[2]} failed</span>\n`;
        }
      } else if (line.startsWith('✓')) {
        html += `<span class="output-pass">${escapeHtml(line)}</span>\n`;
      } else if (line.startsWith('✗')) {
        html += `<span class="output-fail">${escapeHtml(line)}</span>\n`;
      } else if (line.startsWith('Error')) {
        html += `<span class="output-error">${escapeHtml(line)}</span>\n`;
      } else {
        html += escapeHtml(line) + '\n';
      }
    });
    setOutput(html || '<span style="color:var(--text-muted);">No output</span>');
  }, [code, problem.testCode]);

  const resetCode = useCallback(() => {
    setCode(problem.starterCode);
    setOutput('Click "Run" to execute your code...');
  }, [problem.starterCode]);

  const showSolution = useCallback(() => {
    setCode(problem.solutionCode);
  }, [problem.solutionCode]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      const newVal = code.substring(0, start) + '  ' + code.substring(end);
      setCode(newVal);
      setTimeout(() => {
        e.target.selectionStart = e.target.selectionEnd = start + 2;
      }, 0);
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      runCode();
    }
  }, [code, runCode]);

  return (
    <div className="sandbox-wrapper">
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
        <button className="btn btn-outline-light btn-sm" onClick={showSolution}>Show Solution</button>
      </div>
      <div className="sandbox-output" dangerouslySetInnerHTML={{ __html: output }} />
      <p className="sandbox-hint">
        Tip: Press Ctrl+Enter to run. Tab inserts spaces. Helper classes available: ListNode, TreeNode, arrayToList, listToArray, arrayToTree, treeToArray.
      </p>
    </div>
  );
}
