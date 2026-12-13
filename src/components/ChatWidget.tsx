'use client';

import React, { useEffect, useRef, useState } from 'react';
import { MessageCircle, Send, Sparkles, X } from 'lucide-react';
import type { Dictionary } from '@/content/dictionaries';
import type { Locale } from '@/content/site';

interface ChatWidgetProps {
  locale: Locale;
  t: Dictionary['chat'];
  email: string;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

const ChatWidget: React.FC<ChatWidgetProps> = ({ locale, t, email }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [failed, setFailed] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const ask = async (question: string) => {
    const text = question.trim();
    if (!text || isStreaming) return;

    const history: ChatMessage[] = [...messages, { role: 'user', content: text }];
    setMessages([...history, { role: 'assistant', content: '' }]);
    setInput('');
    setFailed(false);
    setIsStreaming(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ locale, messages: history }),
      });
      if (!res.ok || !res.body) throw new Error(String(res.status));

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let answer = '';
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        setMessages([...history, { role: 'assistant', content: answer }]);
      }
    } catch {
      setMessages(history.slice(0, -1));
      setInput(text);
      setFailed(true);
    } finally {
      setIsStreaming(false);
    }
  };

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="floating-ui fixed right-6 bottom-6 z-[70] flex items-center gap-2 rounded-full bg-accent py-3 pr-5 pl-4 font-medium text-white shadow-lg shadow-accent/25 transition-all hover:-translate-y-0.5 hover:bg-accent-hover"
      >
        <Sparkles size={18} aria-hidden />
        {t.open}
      </button>
    );
  }

  return (
    <div
      role="dialog"
      aria-label={t.title}
      className="fixed right-4 bottom-4 left-4 z-[150] flex max-h-[80vh] flex-col overflow-hidden rounded-2xl border border-line bg-surface text-ink shadow-2xl shadow-black/60 sm:left-auto sm:w-96"
      onKeyDown={(e) => e.key === 'Escape' && setIsOpen(false)}
    >
      <header className="flex items-start justify-between gap-3 bg-gradient-to-br from-accent to-[#c4508f] p-4 text-white">
        <div>
          <h2 className="flex items-center gap-2 font-semibold text-white">
            <MessageCircle size={18} aria-hidden />
            {t.title}
          </h2>
          <p className="text-xs text-white/85">{t.subtitle}</p>
        </div>
        <button type="button" onClick={() => setIsOpen(false)} aria-label={t.close} className="p-1 rounded hover:bg-white/20">
          <X size={18} aria-hidden />
        </button>
      </header>

      <div ref={listRef} className="flex-1 overflow-y-auto p-4 space-y-3 text-sm" aria-live="polite">
        <p className="rounded-lg bg-elevated p-3 text-heading">{t.greeting}</p>

        {messages.length === 0 && (
          <div className="flex flex-col gap-2">
            {t.suggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => ask(s)}
                className="rounded-lg border border-accent/30 px-3 py-2 text-left text-accent transition-colors hover:bg-accent/10"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {messages.map((m, i) => (
          <p
            key={i}
            className={`p-3 rounded-lg whitespace-pre-wrap ${m.role === 'user' ? 'ml-8 bg-accent/20 text-white' : 'mr-4 bg-elevated text-heading'}`}
          >
            {m.content || <span className="inline-block animate-pulse">…</span>}
          </p>
        ))}

        {failed && (
          <p className="rounded-lg bg-accent/10 p-3 text-accent">
            {t.error} <a className="underline" href={`mailto:${email}`}>{email}</a>
          </p>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
        className="flex gap-2 border-t border-line p-3"
      >
        <label htmlFor="chat-input" className="sr-only">{t.placeholder}</label>
        <input
          ref={inputRef}
          id="chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={500}
          placeholder={t.placeholder}
          className="flex-1 rounded-lg border border-white/10 bg-bg px-3 py-2 text-heading placeholder-muted outline-none focus:border-accent focus:ring-1 focus:ring-accent"
        />
        <button
          type="submit"
          disabled={isStreaming || !input.trim()}
          aria-label={t.send}
          className="rounded-lg bg-accent px-3 text-white hover:bg-accent-hover disabled:opacity-50"
        >
          <Send size={18} aria-hidden />
        </button>
      </form>
      <p className="px-4 pb-3 text-[11px] text-muted">{t.disclaimer}</p>
    </div>
  );
};

export default ChatWidget;
