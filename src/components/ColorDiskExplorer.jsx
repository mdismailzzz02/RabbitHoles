import React, { useState, useCallback, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { rabbitHoles } from '../data/rabbitHoles';

// ─── Category definitions ───────────────────────────────────────────────────
const CATS = [
  { name: 'Space',                          short: 'Space',     icon: '🌌', c1: '#1e1b4b', c2: '#818cf8', glow: '#6366f1' },
  { name: 'Nature',                         short: 'Nature',    icon: '🌿', c1: '#14532d', c2: '#4ade80', glow: '#22c55e' },
  { name: 'Science',                        short: 'Science',   icon: '⚗️',  c1: '#0c4a6e', c2: '#38bdf8', glow: '#0ea5e9' },
  { name: 'Art',                            short: 'Art',       icon: '🎨', c1: '#831843', c2: '#f472b6', glow: '#ec4899' },
  { name: 'Music',                          short: 'Music',     icon: '🎵', c1: '#7c2d12', c2: '#fb923c', glow: '#f97316' },
  { name: 'History',                        short: 'History',   icon: '📜', c1: '#78350f', c2: '#fcd34d', glow: '#f59e0b' },
  { name: 'Brain Teasers',                  short: 'Brain',     icon: '🧩', c1: '#164e63', c2: '#67e8f9', glow: '#06b6d4' },
  { name: 'Weird & Wonderful',              short: 'Weird',     icon: '🌀', c1: '#3b0764', c2: '#c084fc', glow: '#a855f7' },
  { name: 'Puzzles & Logic',               short: 'Puzzles',   icon: '🎯', c1: '#134e4a', c2: '#2dd4bf', glow: '#14b8a6' },
  { name: 'Reflex, Action & Arcade',        short: 'Arcade',    icon: '🕹️', c1: '#7f1d1d', c2: '#f87171', glow: '#ef4444' },
  { name: 'Incremental & Idle',             short: 'Idle',      icon: '⏫', c1: '#365314', c2: '#a3e635', glow: '#84cc16' },
  { name: 'Competitive .io Arenas',         short: 'Compete',   icon: '⚔️', c1: '#881337', c2: '#fb7185', glow: '#f43f5e' },
  { name: 'Sandboxes & Tech Experiments',   short: 'Sandbox',   icon: '🔬', c1: '#1e1b4b', c2: '#a5b4fc', glow: '#818cf8' },
];

const HOLE_ICONS = ['🌐', '📚', '🎮', '🎨', '🔬', '🎵', '📖', '⚡', '🚀', '✨', '🌟', '💫', '🎭', '🔍', '🌈', '💡', '🎲', '🔮'];

// ─── SVG disk constants ──────────────────────────────────────────────────────
const N      = CATS.length;
const DEG_PER = 360 / N;
const CX     = 250;
const CY     = 250;
const OUTER  = 205;
const INNER  = 68;
const GAP    = 1.2; // degrees of gap between slices

// ─── SVG helpers ─────────────────────────────────────────────────────────────
function polar(cx, cy, r, deg) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function donutPath(innerR, outerR, startDeg, endDeg) {
  const p1 = polar(CX, CY, outerR, startDeg);
  const p2 = polar(CX, CY, outerR, endDeg);
  const p3 = polar(CX, CY, innerR, endDeg);
  const p4 = polar(CX, CY, innerR, startDeg);
  const large = endDeg - startDeg > 180 ? 1 : 0;
  return [
    `M${p1.x.toFixed(3)} ${p1.y.toFixed(3)}`,
    `A${outerR} ${outerR} 0 ${large} 1 ${p2.x.toFixed(3)} ${p2.y.toFixed(3)}`,
    `L${p3.x.toFixed(3)} ${p3.y.toFixed(3)}`,
    `A${innerR} ${innerR} 0 ${large} 0 ${p4.x.toFixed(3)} ${p4.y.toFixed(3)}`,
    'Z',
  ].join(' ');
}

// ─── Palette SVG icon ─────────────────────────────────────────────────────────
function PaletteIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>
      <circle cx="7.5"  cy="11.5" r="1.5" fill="currentColor" stroke="none"/>
      <circle cx="12"   cy="7"    r="1.5" fill="currentColor" stroke="none"/>
      <circle cx="16.5" cy="11.5" r="1.5" fill="currentColor" stroke="none"/>
    </svg>
  );
}

// ─── Hole Tile ────────────────────────────────────────────────────────────────
function HoleTile({ hole, idx, accentColor, accentLight, onVisit }) {
  const [hov, setHov] = useState(false);
  const icon = HOLE_ICONS[idx % HOLE_ICONS.length];

  return (
    <div
      onClick={() => { onVisit && onVisit(); window.open(hole.url, '_blank', 'noopener,noreferrer'); }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        padding: '14px 15px',
        borderRadius: 16,
        background: hov
          ? `linear-gradient(135deg, ${accentColor}22, ${accentColor}0a)`
          : 'rgba(255,255,255,0.035)',
        border: `1px solid ${hov ? accentColor + '55' : 'rgba(255,255,255,0.09)'}`,
        cursor: 'pointer',
        transform: hov ? 'translateY(-4px) scale(1.02)' : 'translateY(0) scale(1)',
        boxShadow: hov
          ? `0 16px 40px ${accentColor}25, 0 4px 16px rgba(0,0,0,0.4)`
          : '0 2px 8px rgba(0,0,0,0.2)',
        transition: 'all 0.28s cubic-bezier(0.34, 1.56, 0.64, 1)',
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
        userSelect: 'none',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* shimmer bar on hover */}
      {hov && (
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 1,
          background: `linear-gradient(90deg, transparent, ${accentLight}aa, transparent)`,
        }} />
      )}

      <div style={{ fontSize: 20 }}>{icon}</div>
      <h4 style={{
        color: hov ? '#fff' : 'rgba(255,255,255,0.88)',
        fontWeight: 700,
        fontSize: 12.5,
        margin: 0,
        fontFamily: 'system-ui, -apple-system, sans-serif',
        lineHeight: 1.45,
      }}>
        {hole.title}
      </h4>
      <p style={{
        color: 'rgba(255,255,255,0.42)',
        fontSize: 11,
        margin: 0,
        lineHeight: 1.6,
        fontFamily: 'system-ui, -apple-system, sans-serif',
        display: '-webkit-box',
        WebkitLineClamp: 3,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
      }}>
        {hole.description}
      </p>
      <div style={{
        marginTop: 2,
        fontSize: 10,
        color: hov ? accentLight : 'rgba(255,255,255,0.2)',
        fontWeight: 700,
        fontFamily: 'system-ui',
        letterSpacing: '0.08em',
        transition: 'color 0.2s',
      }}>
        DIVE IN →
      </div>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function ColorDiskExplorer({ onVisit }) {
  const [open, setOpen]           = useState(false);
  const [hovIdx, setHovIdx]       = useState(null);
  const [selCat, setSelCat]       = useState(null);
  const [phase, setPhase]         = useState('closed'); // closed | opening | open | closing
  const [randAnim, setRandAnim]   = useState(false);
  const [centerHov, setCenterHov] = useState(false);

  const openDisk = useCallback(() => {
    setSelCat(null);
    setOpen(true);
    setPhase('opening');
    requestAnimationFrame(() => requestAnimationFrame(() => setPhase('open')));
  }, []);

  const closeDisk = useCallback(() => {
    setPhase('closing');
    setTimeout(() => { setOpen(false); setPhase('closed'); setSelCat(null); }, 380);
  }, []);

  // ── Random rabbit hole ────────────────────────────────────────────────────
  const clickCenter = useCallback(() => {
    if (randAnim) return;
    setRandAnim(true);
    setTimeout(() => {
      const hole = rabbitHoles[Math.floor(Math.random() * rabbitHoles.length)];
      onVisit && onVisit();
      window.open(hole.url, '_blank', 'noopener,noreferrer');
      closeDisk();
      setTimeout(() => setRandAnim(false), 420);
    }, 1450);
  }, [randAnim, onVisit, closeDisk]);

  // ── Keyboard shortcuts ───────────────────────────────────────────────────
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (open) closeDisk();
        return;
      }
      if ((e.key === ' ' || e.code === 'Space') && !open) {
        const tag = document.activeElement?.tagName;
        if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
          e.preventDefault();
          openDisk();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, openDisk, closeDisk]);

  const overlayVisible = phase === 'open' || phase === 'closing';
  const holes = selCat ? rabbitHoles.filter(h => h.category === selCat.name) : [];

  return (
    <>
      {/* ── Palette trigger button ── */}
      <button
        id="palette-explorer-btn"
        onClick={openDisk}
        title="Explore Categories"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: '8px 18px',
          borderRadius: 12,
          background: 'linear-gradient(135deg, rgba(99,102,241,0.25), rgba(168,85,247,0.25))',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: '1px solid rgba(168,85,247,0.35)',
          color: '#c4b5fd',
          cursor: 'pointer',
          fontWeight: 700,
          fontSize: 13,
          fontFamily: 'system-ui, -apple-system, sans-serif',
          letterSpacing: '0.04em',
          transition: 'all 0.22s cubic-bezier(0.34,1.56,0.64,1)',
          boxShadow: '0 4px 20px rgba(99,102,241,0.25), inset 0 1px 0 rgba(255,255,255,0.06)',
          whiteSpace: 'nowrap',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = 'translateY(-2px) scale(1.03)';
          e.currentTarget.style.boxShadow = '0 8px 32px rgba(99,102,241,0.45), inset 0 1px 0 rgba(255,255,255,0.1)';
          e.currentTarget.style.borderColor = 'rgba(168,85,247,0.6)';
          e.currentTarget.style.color = '#e9d5ff';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = 'translateY(0) scale(1)';
          e.currentTarget.style.boxShadow = '0 4px 20px rgba(99,102,241,0.25), inset 0 1px 0 rgba(255,255,255,0.06)';
          e.currentTarget.style.borderColor = 'rgba(168,85,247,0.35)';
          e.currentTarget.style.color = '#c4b5fd';
        }}
      >
        <PaletteIcon size={18} />
        Explore
      </button>

      {/* ── Full-screen overlay ── */}
      {open && createPortal(
        <div
          id="disk-explorer-overlay"
          onClick={e => { if (e.target === e.currentTarget) closeDisk(); }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: overlayVisible ? 'rgba(0,3,18,0.86)' : 'rgba(0,3,18,0)',
            backdropFilter: 'blur(28px)',
            WebkitBackdropFilter: 'blur(28px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'background 0.38s ease',
          }}
        >
          {/* Close btn */}
          <button
            onClick={closeDisk}
            style={{
              position: 'absolute', top: 22, right: 22,
              width: 40, height: 40,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.07)',
              border: '1px solid rgba(255,255,255,0.14)',
              color: 'rgba(255,255,255,0.6)',
              fontSize: 17,
              cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.18s',
              fontFamily: 'system-ui',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.14)'; e.currentTarget.style.color = '#fff'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; }}
          >✕</button>

          {/* ── DISK VIEW ── */}
          {!selCat && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 20,
                opacity: overlayVisible ? 1 : 0,
                transform: overlayVisible ? 'scale(1)' : 'scale(0.88)',
                transition: 'opacity 0.38s ease, transform 0.42s cubic-bezier(0.34,1.56,0.64,1)',
              }}
            >
              {/* Title */}
              <div style={{ textAlign: 'center' }}>
                <h2 style={{
                  color: 'rgba(255,255,255,0.92)',
                  fontSize: 20,
                  fontWeight: 800,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  margin: '0 0 4px',
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  background: 'linear-gradient(135deg, #c4b5fd, #f9a8d4)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>
                  Choose Your Adventure
                </h2>
                <p style={{ color: 'rgba(255,255,255,0.28)', fontSize: 12, margin: 0, fontFamily: 'system-ui', letterSpacing: '0.06em' }}>
                  Hover to preview · Click to dive in · <kbd style={{ fontSize: 10, padding: '1px 5px', borderRadius: 4, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.35)' }}>Esc</kbd> to close
                </p>
              </div>

              {/* Disk wrapper with ambient glow */}
              <div style={{ position: 'relative' }}>
                {/* Ambient glow behind disk */}
                <div style={{
                  position: 'absolute',
                  inset: -40,
                  borderRadius: '50%',
                  background: hovIdx !== null
                    ? `radial-gradient(circle, ${CATS[hovIdx].glow}28 0%, transparent 68%)`
                    : 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)',
                  transition: 'background 0.4s ease',
                  pointerEvents: 'none',
                  animation: 'diskPulse 4s ease-in-out infinite',
                }} />

                {/* SVG disk */}
                <svg
                  viewBox="0 0 500 500"
                  width="480"
                  height="480"
                  style={{ display: 'block', overflow: 'visible' }}
                >
                  <defs>
                    {/* Per-slice radial gradients, radiating from disk center */}
                    {CATS.map((cat, i) => (
                      <radialGradient
                        key={`rg${i}`}
                        id={`rg${i}`}
                        cx={CX} cy={CY} r={OUTER}
                        fx={CX} fy={CY}
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop offset="0%"   stopColor={cat.c1} stopOpacity="0.98" />
                        <stop offset="55%"  stopColor={cat.c2} stopOpacity="0.88" />
                        <stop offset="100%" stopColor={cat.c2} stopOpacity="0.75" />
                      </radialGradient>
                    ))}
                    {/* Frosted glass highlight overlay gradient */}
                    <radialGradient id="glassOverlay" cx="38%" cy="35%" r="55%">
                      <stop offset="0%"   stopColor="rgba(255,255,255,0.12)" />
                      <stop offset="100%" stopColor="rgba(255,255,255,0)"    />
                    </radialGradient>
                    {/* Center circle gradient */}
                    <radialGradient id="centerG" cx="50%" cy="40%" r="60%">
                      <stop offset="0%"   stopColor="#2d1b69" />
                      <stop offset="100%" stopColor="#06020f" />
                    </radialGradient>
                  </defs>

                  {/* Outer faint ring */}
                  <circle cx={CX} cy={CY} r={OUTER + 14}
                    fill="rgba(255,255,255,0.018)"
                    stroke="rgba(255,255,255,0.07)"
                    strokeWidth="1"
                  />

                  {/* ── Slices ── */}
                  {CATS.map((cat, i) => {
                    const startDeg  = DEG_PER * i + GAP;
                    const endDeg    = DEG_PER * (i + 1) - GAP;
                    const midDeg    = DEG_PER * i + DEG_PER / 2;
                    const midRad    = ((midDeg - 90) * Math.PI) / 180;
                    const isHov     = hovIdx === i;

                    // Outward offset on hover
                    const off = isHov ? 13 : 0;
                    const tx  = (off * Math.cos(midRad)).toFixed(3);
                    const ty  = (off * Math.sin(midRad)).toFixed(3);

                    // Icon & label position (midpoint of annular sector)
                    const labelR = (INNER + OUTER) / 2;
                    const lx = CX + labelR * Math.cos(midRad);
                    const ly = CY + labelR * Math.sin(midRad);

                    return (
                      <g
                        key={cat.name}
                        style={{
                          cursor: 'pointer',
                          transform: `translate(${tx}px, ${ty}px)`,
                          transition: 'transform 0.38s cubic-bezier(0.34,1.56,0.64,1)',
                          filter: isHov ? `drop-shadow(0 0 14px ${cat.glow}cc)` : 'none',
                        }}
                        onMouseEnter={() => setHovIdx(i)}
                        onMouseLeave={() => setHovIdx(null)}
                        onClick={() => setSelCat(cat)}
                      >
                        {/* Slice body */}
                        <path
                          d={donutPath(INNER, OUTER, startDeg, endDeg)}
                          fill={`url(#rg${i})`}
                          stroke="rgba(255,255,255,0.13)"
                          strokeWidth={isHov ? 1.8 : 0.8}
                          opacity={isHov ? 1 : 0.72}
                          style={{ transition: 'opacity 0.25s, stroke-width 0.25s' }}
                        />
                        {/* Glass highlight overlay on slice */}
                        <path
                          d={donutPath(INNER, OUTER, startDeg, endDeg)}
                          fill="url(#glassOverlay)"
                          opacity={isHov ? 0.6 : 0.3}
                          style={{ transition: 'opacity 0.25s', pointerEvents: 'none' }}
                        />
                        {/* Icon emoji */}
                        <text
                          x={lx}
                          y={ly - (isHov ? 14 : 12)}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          fontSize={isHov ? 28 : 24}
                          style={{
                            transition: 'font-size 0.25s',
                            pointerEvents: 'none',
                            userSelect: 'none',
                          }}
                        >
                          {cat.icon}
                        </text>
                        {/* Short category label */}
                        <text
                          x={lx}
                          y={ly + (isHov ? 18 : 16)}
                          textAnchor="middle"
                          fill={isHov ? '#ffffff' : 'rgba(255,255,255,0.88)'}
                          fontSize={isHov ? 12 : 11}
                          fontWeight="700"
                          fontFamily="system-ui, -apple-system, sans-serif"
                          letterSpacing="0.02em"
                          style={{
                            transition: 'font-size 0.25s, fill 0.25s',
                            pointerEvents: 'none',
                            userSelect: 'none',
                            textShadow: '0 1px 4px rgba(0,0,0,0.8)',
                          }}
                        >
                          {cat.short}
                        </text>
                      </g>
                    );
                  })}

                  {/* ── Clickable center group ── */}
                  <g
                    onClick={clickCenter}
                    onMouseEnter={() => setCenterHov(true)}
                    onMouseLeave={() => setCenterHov(false)}
                    style={{ cursor: randAnim ? 'wait' : 'pointer' }}
                  >
                    {/* Hover glow ring */}
                    {(centerHov && !randAnim) && (
                      <circle cx={CX} cy={CY} r={INNER + 4}
                        fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5"
                        style={{ animation: 'centerHoverPulse 1.2s ease-in-out infinite alternate' }}
                      />
                    )}
                    {/* Main fill */}
                    <circle
                      cx={CX} cy={CY} r={INNER}
                      fill="url(#centerG)"
                      stroke={randAnim ? 'rgba(255,255,255,0.7)' : centerHov ? 'rgba(255,255,255,0.42)' : 'rgba(255,255,255,0.18)'}
                      strokeWidth={randAnim ? 2.5 : centerHov ? 2 : 1.5}
                      style={{
                        transition: 'stroke 0.22s, stroke-width 0.22s',
                        animation: randAnim ? 'centerGlowPulse 0.55s ease-in-out infinite alternate' : 'none',
                        filter: randAnim ? 'drop-shadow(0 0 18px rgba(200,150,255,0.7))' : centerHov ? 'drop-shadow(0 0 8px rgba(255,255,255,0.25))' : 'none',
                      }}
                    />
                    {/* Glass sheen */}
                    <ellipse cx={CX - 10} cy={CY - 18} rx={28} ry={18} fill="rgba(255,255,255,0.07)" />
                    {/* Rabbit emoji in bounce wrapper */}
                    <g style={{
                      animation: randAnim ? 'rabbitBounce 0.45s ease-in-out infinite' : 'none',
                      transformBox: 'fill-box',
                      transformOrigin: 'center',
                    }}>
                      <text
                        x={CX} y={CY - 5}
                        textAnchor="middle" dominantBaseline="middle"
                        fontSize={centerHov && !randAnim ? '28' : '26'}
                        style={{ userSelect: 'none', pointerEvents: 'none', transition: 'font-size 0.2s' }}
                      >🐇</text>
                    </g>
                    {/* Label */}
                    <text
                      x={CX} y={CY + 22}
                      textAnchor="middle"
                      fill={randAnim ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.4)'}
                      fontSize="8" fontWeight="800" fontFamily="system-ui" letterSpacing="0.18em"
                      style={{ userSelect: 'none', pointerEvents: 'none', transition: 'fill 0.3s' }}
                    >{randAnim ? '· · ·' : 'EXPLORE'}</text>
                  </g>
                </svg>

                {/* ── Halo rings overlay ── */}
                {randAnim && (
                  <div style={{
                    position: 'absolute', inset: 0,
                    pointerEvents: 'none',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {[
                      { delay: '0s',    color: 'rgba(255,255,255,0.9)',   glow: 'rgba(255,255,255,0.35)' },
                      { delay: '0.28s', color: 'rgba(192,132,252,0.85)', glow: 'rgba(192,132,252,0.3)'  },
                      { delay: '0.55s', color: 'rgba(96,165,250,0.75)',  glow: 'rgba(96,165,250,0.28)'  },
                      { delay: '0.82s', color: 'rgba(251,191,36,0.65)',  glow: 'rgba(251,191,36,0.25)'  },
                    ].map((ring, i) => (
                      <div key={i} style={{
                        position: 'absolute',
                        width: 131, height: 131,  /* INNER*2 SVG units × 0.96 screen scale */
                        borderRadius: '50%',
                        border: `${Math.max(1, 2.5 - i * 0.5).toFixed(1)}px solid ${ring.color}`,
                        boxShadow: `0 0 ${18 + i * 10}px ${ring.glow}, inset 0 0 ${10 + i * 6}px ${ring.glow}`,
                        animation: `haloRing 1.45s cubic-bezier(0.15,0.5,0.3,1) ${ring.delay} both`,
                      }} />
                    ))}
                  </div>
                )}
              </div>

              {/* Hover label pill / status */}
              <div style={{ height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {randAnim ? (
                  <div style={{
                    padding: '7px 22px', borderRadius: 999,
                    background: 'rgba(192,132,252,0.15)',
                    border: '1px solid rgba(192,132,252,0.4)',
                    color: '#c084fc', fontWeight: 800, fontSize: 13,
                    fontFamily: 'system-ui', letterSpacing: '0.05em',
                    animation: 'labelPop 0.2s ease',
                    display: 'flex', alignItems: 'center', gap: 8,
                  }}>
                    <span style={{ animation: 'rabbitBounce 0.5s infinite' }}>🐇</span>
                    Opening a random rabbit hole…
                  </div>
                ) : hovIdx !== null ? (
                  <div
                    key={hovIdx}
                    style={{
                      padding: '7px 22px',
                      borderRadius: 999,
                      background: `${CATS[hovIdx].glow}28`,
                      border: `1px solid ${CATS[hovIdx].glow}55`,
                      color: CATS[hovIdx].c2,
                      fontWeight: 800,
                      fontSize: 14,
                      fontFamily: 'system-ui, -apple-system, sans-serif',
                      letterSpacing: '0.05em',
                      backdropFilter: 'blur(10px)',
                      boxShadow: `0 0 20px ${CATS[hovIdx].glow}33`,
                      animation: 'labelPop 0.18s cubic-bezier(0.34,1.56,0.64,1)',
                    }}
                  >
                    {CATS[hovIdx].icon} {CATS[hovIdx].name}
                  </div>
                ) : (
                  <p style={{ color: 'rgba(255,255,255,0.22)', fontSize: 12, fontFamily: 'system-ui', margin: 0, letterSpacing: '0.04em' }}>
                    {N} categories · {rabbitHoles.length} rabbit holes
                  </p>
                )}
              </div>
            </div>
          )}

          {/* ── TILES VIEW ── */}
          {selCat && (
            <div
              key={selCat.name}
              style={{
                width: 'min(92vw, 960px)',
                maxHeight: '88vh',
                display: 'flex',
                flexDirection: 'column',
                borderRadius: 24,
                background: 'rgba(8,6,24,0.72)',
                backdropFilter: 'blur(40px)',
                WebkitBackdropFilter: 'blur(40px)',
                border: `1px solid ${selCat.glow}33`,
                boxShadow: `0 0 80px ${selCat.glow}18, 0 40px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06)`,
                overflow: 'hidden',
                animation: 'tilesIn 0.42s cubic-bezier(0.34,1.56,0.64,1)',
              }}
            >
              {/* Panel header */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '18px 24px',
                borderBottom: `1px solid rgba(255,255,255,0.07)`,
                background: `linear-gradient(135deg, ${selCat.c1}88, ${selCat.c2}18)`,
                flexShrink: 0,
                position: 'relative',
                overflow: 'hidden',
              }}>
                {/* Sheen */}
                <div style={{
                  position: 'absolute', top: 0, left: 0, right: 0, height: 1,
                  background: `linear-gradient(90deg, transparent, ${selCat.c2}88, transparent)`,
                }} />

                <button
                  onClick={() => setSelCat(null)}
                  style={{
                    padding: '6px 14px',
                    borderRadius: 8,
                    background: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.14)',
                    color: 'rgba(255,255,255,0.75)',
                    cursor: 'pointer',
                    fontSize: 12,
                    fontWeight: 700,
                    fontFamily: 'system-ui',
                    display: 'flex', alignItems: 'center', gap: 5,
                    transition: 'all 0.18s',
                    letterSpacing: '0.04em',
                    flexShrink: 0,
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.13)'; e.currentTarget.style.color = '#fff'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; e.currentTarget.style.color = 'rgba(255,255,255,0.75)'; }}
                >
                  ← Back
                </button>

                <div style={{ fontSize: 32, flexShrink: 0 }}>{selCat.icon}</div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <h3 style={{
                    color: '#fff',
                    fontWeight: 800,
                    fontSize: 18,
                    margin: 0,
                    fontFamily: 'system-ui, -apple-system, sans-serif',
                  }}>
                    {selCat.name}
                  </h3>
                  <p style={{ color: 'rgba(255,255,255,0.38)', fontSize: 12, margin: 0, fontFamily: 'system-ui' }}>
                    {holes.length} rabbit holes to explore
                  </p>
                </div>

                {/* Colour accent dot cluster */}
                <div style={{ display: 'flex', gap: 5, flexShrink: 0 }}>
                  {[selCat.c2, selCat.glow, selCat.c1].map((c, ci) => (
                    <div key={ci} style={{ width: 8, height: 8, borderRadius: '50%', background: c, opacity: 0.7 }} />
                  ))}
                </div>
              </div>

              {/* Scrollable tiles grid */}
              <div
                className="disk-tiles-scroll"
                style={{
                  overflowY: 'auto',
                  padding: '20px 22px 24px',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                  gap: 13,
                  alignContent: 'start',
                }}
              >
                {holes.map((hole, idx) => (
                  <HoleTile
                    key={hole.id}
                    hole={hole}
                    idx={idx}
                    accentColor={selCat.glow}
                    accentLight={selCat.c2}
                    onVisit={onVisit}
                  />
                ))}
              </div>
            </div>
          )}
        </div>,
        document.body
      )}

      {/* ── Global keyframes ── */}
      <style>{`
        @keyframes diskPulse {
          0%, 100% { opacity: 0.7; transform: scale(1); }
          50%       { opacity: 1;   transform: scale(1.04); }
        }
        @keyframes labelPop {
          from { opacity: 0; transform: scale(0.85) translateY(4px); }
          to   { opacity: 1; transform: scale(1)    translateY(0);   }
        }
        @keyframes tilesIn {
          from { opacity: 0; transform: translateY(36px) scale(0.96); }
          to   { opacity: 1; transform: translateY(0)    scale(1);    }
        }
        @keyframes haloRing {
          0%   { transform: scale(1);    opacity: 1; }
          100% { transform: scale(3.85); opacity: 0; }
        }
        @keyframes centerGlowPulse {
          from { stroke: rgba(180,120,255,0.5); }
          to   { stroke: rgba(255,255,255,0.95); }
        }
        @keyframes centerHoverPulse {
          from { opacity: 0.4; r: 72; }
          to   { opacity: 0.9; r: 76; }
        }
        @keyframes rabbitBounce {
          0%, 100% { transform: translateY(0px) scale(1);    }
          50%       { transform: translateY(-8px) scale(1.18); }
        }
        .disk-tiles-scroll::-webkit-scrollbar { width: 5px; }
        .disk-tiles-scroll::-webkit-scrollbar-track { background: rgba(255,255,255,0.03); }
        .disk-tiles-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.12); border-radius: 10px; }
        .disk-tiles-scroll::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.22); }
      `}</style>
    </>
  );
}
