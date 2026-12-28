import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUp, X } from 'lucide-react';

import { profile } from '../constants/index.js';
import Poster from '../scenes/Posters.jsx';
import { calm } from '../scenes/Scene.jsx';
import Oyen from './Oyen.jsx';
import { greeting, kept, pieces, projectsIn, questions } from './brain.js';
import useLook from './useLook.js';

const STATUS = {
  idle: 'The street cat. Knows every shop.',
  happy: 'The street cat. Knows every shop.',
  listen: 'Listening',
  think: 'Having a think',
  talk: 'Talking',
  nap: 'Dozed off',
};

const Paws = () => (
  <div className="oyc-paws" aria-hidden="true">
    {[0, 1, 2, 3].map((i) => (
      <svg key={i} viewBox="0 0 24 24">
        <ellipse cx="12" cy="16" rx="6" ry="5" />
        <circle cx="4.5" cy="10" r="2.4" />
        <circle cx="9.5" cy="5.5" r="2.6" />
        <circle cx="14.5" cy="5.5" r="2.6" />
        <circle cx="19.5" cy="10" r="2.4" />
      </svg>
    ))}
  </div>
);

const Said = ({ text }) =>
  pieces(text).map((p, i) => {
    if (typeof p === 'string') return p;
    if (p.to) {
      return (
        <Link key={i} to={p.to}>
          {p.text}
        </Link>
      );
    }
    return (
      <a key={i} href={p.href} target={p.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
        {p.text}
      </a>
    );
  });

/* Mounted only while open (Layout.jsx), so mount = open and unmount = close. `from` is where the cat was sitting. */
const Chat = ({ from, onClose }) => {
  const { pathname } = useLocation();
  const [log, setLog] = useState([{ role: 'assistant', content: greeting(pathname), hi: true }]);
  const [input, setInput] = useState('');
  const [phase, setPhase] = useState('idle'); // idle, think, talk, happy or nap
  const list = useRef(null);
  const field = useRef(null);
  const box = useRef(null);
  const cat = useRef(null);
  const stop = useRef(null);
  const busy = phase === 'think' || phase === 'talk';
  const mood = !busy && input.trim() ? 'listen' : phase;
  useLook(cat);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: calm() ? 'auto' : 'smooth' });
  }, [log, phase]);

  useEffect(() => {
    // A touch keyboard would cover half of the chat before anything has been read.
    if (window.matchMedia('(pointer: fine)').matches) field.current?.focus();
    document.documentElement.classList.add('oyen-out');
    return () => {
      stop.current?.abort();
      document.documentElement.classList.remove('oyen-out');
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  // An iPhone lays its keyboard over the page without saying so, so the chat is lifted by the part that is covered.
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return undefined;
    const lift = () => box.current.style.setProperty('--kb', `${Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop))}px`);
    lift();
    vv.addEventListener('resize', lift);
    vv.addEventListener('scroll', lift);
    return () => {
      vv.removeEventListener('resize', lift);
      vv.removeEventListener('scroll', lift);
    };
  }, []);

  // The cat jumps from where it was to the top of the chat.
  useEffect(() => {
    if (!from?.width || calm()) return undefined;
    const to = cat.current.getBoundingClientRect();
    const x = from.left + from.width / 2 - (to.left + to.width / 2);
    const y = from.top + from.height / 2 - (to.top + to.height / 2);
    const a = cat.current.animate(
      [
        { transform: `translate(${x}px, ${y}px) scale(${Math.max(0.5, Math.min(1, from.height / to.height))})` },
        { transform: `translate(${x * 0.4}px, ${Math.min(y, 0) - 110}px) rotate(${x < 0 ? 10 : -6}deg)`, offset: 0.55 },
        { transform: 'translateY(0) scale(1.08, .88)', offset: 0.86 },
        { transform: 'none' },
      ],
      { duration: 620, easing: 'cubic-bezier(.45,.05,.4,1)' },
    );
    return () => a.cancel();
  }, [from]);

  // Walking to a project with the chat open: the cat comes along and has something to say about it.
  const last = useRef(pathname);
  useEffect(() => {
    if (last.current === pathname) return;
    last.current = pathname;
    if (pathname.startsWith('/work/')) setLog((l) => [...l, { role: 'assistant', content: greeting(pathname), hi: true }]);
  }, [pathname]);

  useEffect(() => {
    if (phase !== 'happy') return undefined;
    const t = setTimeout(() => setPhase('idle'), 1900);
    return () => clearTimeout(t);
  }, [phase]);

  const ask = async (text) => {
    const q = text.trim();
    if (!q || busy) return;
    const talk = [...log, { role: 'user', content: q }];
    const say = (m) => setLog([...talk, { role: 'assistant', ...m }]);
    setInput('');
    setLog(talk);
    setPhase('think');
    const ac = new AbortController();
    stop.current = ac;
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ page: pathname, messages: talk.map(({ role, content }) => ({ role, content })) }),
        signal: ac.signal,
      });
      if (!res.ok || !res.body) throw new Error('chat ' + res.status);
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let all = '';
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        all += decoder.decode(value, { stream: true });
        if (!all.trim()) continue;
        setPhase('talk');
        say({ content: all, live: true });
      }
      if (!all.trim()) throw new Error('empty answer');
      say({ content: all });
      setPhase('happy');
    } catch {
      if (ac.signal.aborted) return;
      const ready = kept(q);
      say(
        ready
          ? { content: ready, note: 'My live answers are not working right now, so this one was written in advance.' }
          : { content: `I dozed off and missed that. Ask me again, or email ${profile.email}` },
      );
      setPhase(ready ? 'idle' : 'nap');
    }
  };

  const end = log[log.length - 1];
  return (
    <>
      <div className="oyc-dim" onClick={onClose} aria-hidden="true" />
      <div ref={box} role="dialog" aria-labelledby="oyc-t" className="oyc">
        <Oyen ref={cat} mood={mood} />
        <div className="oyc-h">
          <div>
            <h2 id="oyc-t">Oyen</h2>
            <p>{STATUS[mood]}</p>
          </div>
          <button type="button" className="oyc-x" onClick={onClose} aria-label="Close the chat">
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div ref={list} className="oyc-log" role="log" aria-busy={busy} tabIndex={0} aria-label="Conversation">
          {log.map((m, i) => (
            <Message key={i} m={m} here={pathname} />
          ))}
          {phase === 'think' && <Paws />}
          {end.hi && !busy && (
            <div className="oyc-qs">
              {questions(pathname).map((q) => (
                <button key={q} type="button" onClick={() => ask(q)}>
                  {q}
                </button>
              ))}
            </div>
          )}
        </div>

        <form
          className="oyc-f"
          onSubmit={(e) => {
            e.preventDefault();
            ask(input);
          }}
        >
          <input ref={field} value={input} onChange={(e) => setInput(e.target.value)} maxLength={500} aria-label="Your question" placeholder="Ask about Ing Zhen" autoComplete="off" />
          <button type="submit" disabled={busy || !input.trim()} aria-label="Send">
            <ArrowUp size={18} strokeWidth={2.5} aria-hidden="true" />
          </button>
        </form>
        <p className="oyc-s">Oyen is an AI. It answers from this site and can get things wrong.</p>
      </div>
    </>
  );
};

const Message = ({ m, here }) => {
  const mine = m.role === 'user';
  const go = mine || m.live || m.hi ? [] : projectsIn(m.content).filter((p) => here !== `/work/${p.slug}`);
  return (
    <>
      <div className={`oyc-m ${mine ? 'me' : 'cat'}`}>
        <span className="sr-only">{mine ? 'You: ' : 'Oyen: '}</span>
        {mine ? m.content : <Said text={m.content} />}
        {m.note && <span className="oyc-n">{m.note}</span>}
      </div>
      {go.map((p) => (
        <Link key={p.slug} to={`/work/${p.slug}`} className="oyc-go">
          <Poster slug={p.slug} />
          <span>
            <b>{p.name}</b>
            Walk there →
          </span>
        </Link>
      ))}
    </>
  );
};

export default Chat;
