import { useState } from 'react';
import CodeBlock from '../shared/CodeBlock';
import CodingSandbox from './CodingSandbox';

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export default function ProblemCard({ problem, num, tierColor }) {
  const [expanded, setExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState('problem');

  const tabs = [
    { key: 'problem', label: 'Problem' },
    { key: 'approach', label: 'Approach' },
    { key: 'java', label: 'Java Solution' },
    { key: 'sandbox', label: 'Sandbox' },
  ];

  return (
    <div className={`problem-card${expanded ? ' expanded' : ''}`}>
      <div className="problem-card-header" onClick={() => setExpanded(!expanded)}>
        <span className="problem-num" style={{ background: tierColor, color: 'var(--bg-body)' }}>{num}</span>
        <span className="problem-title">{problem.title}</span>
        <div className="problem-tags">
          {problem.tags.map(tag => (
            <span key={tag} className="tag-pill">{tag}</span>
          ))}
        </div>
        <span className="expand-icon">&#9654;</span>
      </div>

      {expanded && (
        <div className="problem-card-body" style={{ display: 'block', borderTop: '1px solid var(--border)' }}>
          <div className="problem-tabs">
            {tabs.map(tab => (
              <button
                key={tab.key}
                className={`problem-tab${activeTab === tab.key ? ' active' : ''}`}
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'problem' && (
            <div>
              <div className="problem-desc" dangerouslySetInnerHTML={{ __html: problem.desc }} />
              {problem.examples && problem.examples.map((ex, i) => (
                <div key={i} className="example-block">
                  <strong>Example {i + 1}:</strong><br />
                  <span className="example-io">Input: {escapeHtml(ex.input)}</span><br />
                  <span className="example-io">Output: {escapeHtml(ex.output)}</span>
                  {ex.explanation && (
                    <><br /><span style={{ color: 'var(--text-muted)' }}>Explanation: {ex.explanation}</span></>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeTab === 'approach' && (
            <div>
              <div className="approach-content" dangerouslySetInnerHTML={{ __html: problem.approach }} />
              <div className="complexity-info">
                <span><strong>Time:</strong> {problem.timeComplexity}</span>
                <span><strong>Space:</strong> {problem.spaceComplexity}</span>
              </div>
            </div>
          )}

          {activeTab === 'java' && (
            <CodeBlock code={problem.javaCode} language="java" />
          )}

          {activeTab === 'sandbox' && (
            <CodingSandbox problem={problem} />
          )}
        </div>
      )}
    </div>
  );
}
