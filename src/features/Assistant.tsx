import { ArrowRight, ArrowUpRight, RotateCcw, Send } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { answerQuestion, prompts, type Answer } from './answers';
import { caseLink } from './navigation';

type Exchange = { question: string; answer: Answer };
const key = 'minza-assistant-questions';

function loadHistory(): Exchange[] {
  try {
    const entries: unknown = JSON.parse(sessionStorage.getItem(key) ?? '[]');
    return Array.isArray(entries)
      ? entries
          .filter((item): item is string => typeof item === 'string')
          .slice(-20)
          .map((question) => ({ question, answer: answerQuestion(question) }))
      : [];
  } catch {
    return [];
  }
}

export function Assistant({ onFollow, homeBase = '' }: { onFollow: () => void; homeBase?: string }) {
  const [history, setHistory] = useState(loadHistory);
  const [input, setInput] = useState('');
  const log = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const newest = useRef<HTMLDivElement>(null);
  useEffect(() => {
    try {
      sessionStorage.setItem(key, JSON.stringify(history.map(({ question }) => question)));
    } catch {
      /* The open conversation still works. */
    }
    if (log.current && newest.current) {
      log.current.scrollTop +=
        newest.current.getBoundingClientRect().top - log.current.getBoundingClientRect().top - 10;
    }
  }, [history]);
  function ask(question: string) {
    const trimmed = question.trim();
    if (!trimmed) return;
    setHistory((previous) => [
      ...previous.slice(-19),
      { question: trimmed, answer: answerQuestion(trimmed) },
    ]);
    setInput('');
    field.current?.focus();
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    ask(input);
  }
  return (
    <div className="assistant-body">
      <div className="assistant-intro">
        <h2>Ask about my work</h2>
        <p>
          Answers are drawn from this portfolio and include links to the relevant projects or sources.
        </p>
      </div>
      <div className="assistant-log" ref={log} role="log" aria-label="Conversation">
        {!history.length && (
          <div className="suggestions">
            <p className="eyebrow">Suggested questions</p>
            {prompts.map((prompt) => (
              <button type="button" key={prompt} onClick={() => ask(prompt)}>
                {prompt}
                <ArrowRight size={15} />
              </button>
            ))}
          </div>
        )}
        {history.map(({ question, answer }, index) => (
          <div
            className="exchange"
            ref={index === history.length - 1 ? newest : undefined}
            key={`${index}-${question}`}
          >
            <p className="user-question">{question}</p>
            <div className="assistant-answer">
              <p>{answer.text}</p>
              <ul aria-label="Sources">
                {answer.sources.map(({ label, href, projectId }) => (
                  <li key={href}>
                    <a
                      href={href.startsWith('#') && href !== '#resume' ? homeBase + href : href}
                      {...(projectId ? caseLink(projectId) : {})}
                      onClick={href.startsWith('#') ? onFollow : undefined}
                      target={href.startsWith('https:') ? '_blank' : undefined}
                      rel={href.startsWith('https:') ? 'noreferrer' : undefined}
                    >
                      {label}
                      <ArrowUpRight size={14} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
      <form className="assistant-form" onSubmit={submit}>
        <label className="sr-only" htmlFor="assistant-question">
          Ask about the portfolio
        </label>
        <input
          id="assistant-question"
          ref={field}
          value={input}
          maxLength={230}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ask about my work…"
        />
        <button
          className="icon-button send-button"
          disabled={!input.trim()}
          aria-label="Send question"
        >
          <Send size={18} />
        </button>
      </form>
      {history.length > 0 && (
        <button
          className="text-link clear-conversation"
          type="button"
          onClick={() => {
            setHistory([]);
            setInput('');
            field.current?.focus();
          }}
        >
          <RotateCcw size={15} />
          Clear conversation
        </button>
      )}
    </div>
  );
}
