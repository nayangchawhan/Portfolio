import React, { useEffect, useRef, useState } from 'react';
import { Moon, Sun, Code2, Cpu, Zap, Heart, Globe, Sparkles, RotateCcw, Trophy, MousePointer2 } from 'lucide-react';
import './playground.css';

const readSaved = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
const save = (key, value) => { try { localStorage.setItem(key, value); } catch { /* The experience still works without storage. */ } };

export function ThemeToggle() {
  const [theme, setTheme] = useState(() => readSaved('nayan-theme') === 'dark' ? 'dark' : 'light');
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#101014' : '#faf9f6');
    save('nayan-theme', theme);
  }, [theme]);
  return <button className="theme-toggle" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`} title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>
    {theme === 'light' ? <Moon size={17}/> : <Sun size={17}/>}
  </button>;
}

const symbols = [
  { Icon: Code2, name: 'Code', color: 'lavender' },
  { Icon: Cpu, name: 'Chip', color: 'mint' },
  { Icon: Zap, name: 'Lightning', color: 'peach' },
  { Icon: Heart, name: 'Heart', color: 'rose' },
  { Icon: Globe, name: 'Globe', color: 'blue' },
  { Icon: Sparkles, name: 'Sparkles', color: 'gold' },
];
function newDeck() {
  const cards = [...symbols, ...symbols].map((symbol, id) => ({ ...symbol, id }));
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}

export function MemoryGame() {
  const [deck, setDeck] = useState(newDeck);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [best, setBest] = useState(() => { const value = Number(readSaved('nayan-memory-best')); return Number.isInteger(value) && value >= 6 ? value : null; });
  const timer = useRef(null);
  const locked = useRef(false);
  const finished = matched.length === 12;

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (finished && (!best || moves < best)) {
      setBest(moves);
      save('nayan-memory-best', String(moves));
    }
  }, [finished, moves, best]);

  function flip(index) {
    if (locked.current || flipped.includes(index) || matched.includes(index) || finished) return;
    const next = [...flipped, index];
    setFlipped(next);
    if (next.length === 2) {
      setMoves(value => value + 1);
      if (deck[next[0]].name === deck[next[1]].name) {
        setMatched(value => [...value, ...next]);
        setFlipped([]);
      } else {
        locked.current = true;
        timer.current = setTimeout(() => { setFlipped([]); locked.current = false; }, 950);
      }
    }
  }

  function reset() {
    clearTimeout(timer.current);
    locked.current = false;
    setDeck(newDeck()); setFlipped([]); setMatched([]); setMoves(0);
  }

  return <section className="section playground" id="play" aria-labelledby="play-title">
    <div className="section-label reveal"><span>05 / ONE LAST THING</span><span>A LITTLE PLAY GOES A LONG WAY</span></div>
    <div className="play-layout">
      <div className="play-copy reveal">
        <span className="play-pill"><MousePointer2 size={13}/> NOT EVERYTHING HAS TO BE WORK.</span>
        <h2 id="play-title">Stay a little.<br/><span className="gradient-text">Play a little.</span></h2>
        <p>A tiny challenge for a curious mind. Flip the cards, find the matching pairs, and see how few moves you need.</p>
        <div className="play-rules"><span>01 <b>Flip any two cards</b></span><span>02 <b>Find all six pairs</b></span><span>03 <b>Beat your personal best</b></span></div>
        <span className="play-hint">A perfect round? Just 6 moves. No pressure.</span>
      </div>
      <div className={`game-panel reveal ${finished ? 'game-won' : ''}`}>
        <div className="game-top"><div><span className="eyebrow">THE MEMORY MIX</span><span className="game-subtitle">Small game. Big brain energy.</span></div><button className="game-reset" onClick={reset} aria-label="Restart memory game" title="Shuffle and restart"><RotateCcw size={17}/></button></div>
        <div className="game-stats"><span>Moves <strong>{moves}</strong></span><span>Pairs <strong>{matched.length / 2}<small> / 6</small></strong></span><span><Trophy size={13}/> Best <strong>{best ?? '—'}</strong></span></div>
        <div className="memory-grid" role="group" aria-label="Memory matching cards">
          {deck.map(({ id, name, Icon, color }, index) => {
            const isMatched = matched.includes(index);
            const isOpen = flipped.includes(index) || isMatched;
            return <button key={id} className={`memory-card ${color} ${isOpen ? 'is-open' : ''} ${isMatched ? 'is-matched' : ''}`} onClick={() => flip(index)} aria-label={`Card ${index + 1}: ${isOpen ? name + (isMatched ? ', matched' : '') : 'face down'}`} aria-disabled={isMatched || finished}>
              <span className="card-back" aria-hidden="true">✳</span><span className="card-front" aria-hidden="true"><Icon size={27}/><small>{name}</small></span>
            </button>;
          })}
        </div>
        <div className="game-status" role="status" aria-live="polite">{finished ? <><span>✦</span> {moves === 6 ? 'Perfect memory!' : 'Beautifully matched!'} All pairs in {moves} moves.</> : matched.length ? `${matched.length / 2} pairs connected. Keep going!` : 'Tap a card to make your first move.'}</div>
        {finished && <button className="button dark play-again" onClick={reset}>One more round <RotateCcw size={15}/></button>}
      </div>
    </div>
  </section>;
}
