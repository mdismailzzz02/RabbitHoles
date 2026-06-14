import React, { useState, useRef, useEffect } from 'react';
import { rabbitHoles, categories } from '../data/rabbitHoles';
import SubmitForm from './SubmitForm';
import ColorDiskExplorer from './ColorDiskExplorer';

// ─── Category metadata ────────────────────────────────────────────────────────
const CAT_META = {
  'Space':                          { icon: '🌌', color: '#6366f1', light: '#818cf8' },
  'Nature':                         { icon: '🌿', color: '#22c55e', light: '#4ade80' },
  'Science':                        { icon: '⚗️',  color: '#0ea5e9', light: '#38bdf8' },
  'Art':                            { icon: '🎨', color: '#ec4899', light: '#f472b6' },
  'Music':                          { icon: '🎵', color: '#f97316', light: '#fb923c' },
  'History':                        { icon: '📜', color: '#f59e0b', light: '#fcd34d' },
  'Brain Teasers':                  { icon: '🧩', color: '#06b6d4', light: '#67e8f9' },
  'Weird & Wonderful':              { icon: '🌀', color: '#a855f7', light: '#c084fc' },
  'Puzzles & Logic':               { icon: '🎯', color: '#14b8a6', light: '#2dd4bf' },
  'Reflex, Action & Arcade':        { icon: '🕹️', color: '#ef4444', light: '#f87171' },
  'Incremental & Idle':             { icon: '⏫', color: '#84cc16', light: '#a3e635' },
  'Competitive .io Arenas':         { icon: '⚔️', color: '#f43f5e', light: '#fb7185' },
  'Sandboxes & Tech Experiments':   { icon: '🔬', color: '#818cf8', light: '#a5b4fc' },
};

const HOLE_ICONS = ['🌐','📚','🎮','🎨','🔬','🎵','📖','⚡','🚀','✨','🌟','💫','🎭','🔍','🌈','💡','🎲','🔮'];

// ─── Compact card for each swimlane ──────────────────────────────────────────
function HoleCard({ hole, idx, meta, onVisit }) {
  const [hov, setHov] = useState(false);
  const icon = HOLE_ICONS[idx % HOLE_ICONS.length];

  return (
    <div
      id={`hole-card-${hole.id}`}
      onClick={() => { onVisit(); window.open(hole.url, '_blank', 'noopener,noreferrer'); }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        flexShrink: 0,
        width: 195,
        padding: '14px 15px 13px',
        borderRadius: 14,
        background: hov ? `${meta.color}18` : 'rgba(255,255,255,0.04)',
        border: `1px solid ${hov ? meta.color + '60' : 'rgba(255,255,255,0.07)'}`,
        cursor: 'pointer',
        transform: hov ? 'translateY(-6px) scale(1.02)' : 'translateY(0) scale(1)',
        boxShadow: hov
          ? `0 18px 40px ${meta.color}20, 0 4px 16px rgba(0,0,0,0.4)`
          : '0 2px 8px rgba(0,0,0,0.2)',
        transition: 'all 0.28s cubic-bezier(0.34,1.56,0.64,1)',
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        position: 'relative',
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {/* Top shimmer */}
      {hov && (
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 1,
          background: `linear-gradient(90deg, transparent, ${meta.light}aa, transparent)`,
        }} />
      )}

      {/* Icon + XP row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <span style={{
          fontSize: 22,
          filter: hov ? `drop-shadow(0 0 6px ${meta.color}88)` : 'none',
          transition: 'filter 0.2s',
        }}>{icon}</span>
        <span style={{
          fontSize: 9, fontWeight: 800, letterSpacing: '0.07em',
          color: meta.light, background: `${meta.color}22`,
          border: `1px solid ${meta.color}44`,
          padding: '2px 7px', borderRadius: 999,
          fontFamily: 'system-ui',
          opacity: hov ? 1 : 0.55,
          transition: 'opacity 0.2s',
        }}>+5 XP</span>
      </div>

      {/* Title */}
      <h3 style={{
        color: hov ? '#fff' : 'rgba(255,255,255,0.88)',
        fontWeight: 700, fontSize: 12.5,
        margin: 0, lineHeight: 1.42,
        fontFamily: 'system-ui',
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
        transition: 'color 0.2s',
      }}>{hole.title}</h3>

      {/* Description */}
      <p style={{
        color: 'rgba(255,255,255,0.32)',
        fontSize: 10.5, margin: 0,
        lineHeight: 1.58, fontFamily: 'system-ui',
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
        flex: 1,
      }}>{hole.description}</p>

      {/* CTA */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        marginTop: 2,
      }}>
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          {hole.moods.slice(0, 2).map(mood => (
            <span key={mood} style={{
              fontSize: 9, padding: '2px 6px', borderRadius: 999,
              background: `${meta.color}1a`,
              border: `1px solid ${meta.color}35`,
              color: meta.light,
              fontWeight: 700,
              letterSpacing: '0.04em',
              fontFamily: 'system-ui',
              textTransform: 'uppercase',
            }}>{mood}</span>
          ))}
        </div>
        <span style={{
          fontSize: 11,
          color: hov ? meta.light : 'rgba(255,255,255,0.15)',
          fontWeight: 700,
          transition: 'color 0.2s',
          flexShrink: 0,
        }}>→</span>
      </div>
    </div>
  );
}

// ─── Category swimlane ────────────────────────────────────────────────────────
function Swimlane({ category, holes, meta, onVisit, isEven }) {
  const trackRef = useRef(null);
  const posRef = useRef(0);
  const reqRef = useRef(null);
  const hoverModeRef = useRef('none');
  const isDraggingRef = useRef(false);
  const dragStartRef = useRef({ x: 0, pos: 0, moved: false });

  useEffect(() => {
    let lastTime = performance.now();
    const loop = (time) => {
      const dt = time - lastTime;
      lastTime = time;
      
      const track = trackRef.current;
      if (track) {
        let speed = 0;
        const mode = hoverModeRef.current;
        if (mode === 'none') {
           speed = isEven ? 0.025 : -0.025; // slow normal motion
        } else if (mode === 'left') {
           speed = -0.22; // moderate reverse
        } else if (mode === 'right') {
           speed = 0.22;  // moderate forward
        } else if (mode === 'center') {
           speed = 0;     // pause
        }
        
        if (speed !== 0) {
          posRef.current += speed * dt;
          
          // distance to start of duplicate block
          const dupItem = track.children[holes.length];
          const halfWidth = dupItem ? dupItem.offsetLeft : (track.scrollWidth / 2);
          
          if (posRef.current >= halfWidth) posRef.current -= halfWidth;
          if (posRef.current <= 0) posRef.current += halfWidth;
          
          track.style.transform = `translate3d(${-posRef.current}px, 0, 0)`;
        }
      }
      reqRef.current = requestAnimationFrame(loop);
    };
    reqRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(reqRef.current);
  }, [isEven, holes.length]);

  const handleMouseDown = (e) => {
    isDraggingRef.current = true;
    dragStartRef.current = { x: e.clientX, pos: posRef.current, moved: false };
    hoverModeRef.current = 'center'; 
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  const handleMouseMove = (e) => {
    if (isDraggingRef.current) {
      const deltaX = e.clientX - dragStartRef.current.x;
      if (Math.abs(deltaX) > 5) dragStartRef.current.moved = true;
      
      const track = trackRef.current;
      if (track) {
        let newPos = dragStartRef.current.pos - deltaX;
        const dupItem = track.children[holes.length];
        const halfWidth = dupItem ? dupItem.offsetLeft : (track.scrollWidth / 2);
        if (halfWidth > 0) {
          newPos = ((newPos % halfWidth) + halfWidth) % halfWidth;
        }
        posRef.current = newPos;
        track.style.transform = `translate3d(${-posRef.current}px, 0, 0)`;
      }
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const w = rect.width;
    if (x < w * 0.15) {
      hoverModeRef.current = 'left';
    } else if (x > w * 0.85) {
      hoverModeRef.current = 'right';
    } else {
      hoverModeRef.current = 'center';
    }
  };

  const handleMouseLeave = () => {
    isDraggingRef.current = false;
    hoverModeRef.current = 'none';
  };

  const btnStyle = (base = false) => ({
    width: 26, height: 26, borderRadius: '50%',
    background: base ? `${meta.color}28` : 'rgba(255,255,255,0.06)',
    border: `1px solid ${base ? meta.color + '55' : 'rgba(255,255,255,0.1)'}`,
    color: base ? meta.light : 'rgba(255,255,255,0.45)',
    cursor: 'pointer', fontSize: 14, fontWeight: 700,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    transition: 'all 0.18s', flexShrink: 0, lineHeight: 1,
    fontFamily: 'system-ui',
  });

  return (
    <section style={{ marginBottom: 32 }}>
      {/* Row header */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '0 22px', marginBottom: 12,
      }}>
        <div style={{
          width: 30, height: 30, borderRadius: 9,
          background: `${meta.color}1e`,
          border: `1px solid ${meta.color}40`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 15, flexShrink: 0,
          boxShadow: `0 0 12px ${meta.color}22`,
        }}>{meta.icon}</div>

        <span style={{
          color: '#fff', fontWeight: 800, fontSize: 14.5,
          fontFamily: 'system-ui', letterSpacing: '-0.01em', flexShrink: 0,
        }}>{category}</span>

        <span style={{
          color: 'rgba(255,255,255,0.25)', fontSize: 11,
          fontFamily: 'system-ui', fontWeight: 600, flexShrink: 0,
        }}>{holes.length}</span>

        {/* Gradient rule to fill remaining space */}
        <div style={{
          flex: 1, height: 1,
          background: `linear-gradient(90deg, ${meta.color}40, transparent)`,
          marginLeft: 4,
        }} />
      </div>

      {/* Auto-scrolling cards container */}
      <div
        className="nb-swimlane"
        style={{
          overflow: 'hidden',
          padding: '4px 0 18px',
          cursor: 'grab',
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onClickCapture={e => {
          if (dragStartRef.current.moved) {
            e.stopPropagation();
            e.preventDefault();
            dragStartRef.current.moved = false;
          }
        }}
      >
        <div
          ref={trackRef}
          style={{
            display: 'flex', gap: 11,
            width: 'max-content',
            paddingLeft: 22,
            willChange: 'transform',
          }}
        >
          {/* Double the holes for seamless infinite loop */}
          {[...holes, ...holes].map((hole, idx) => (
            <HoleCard key={`${hole.id}-${idx}`} hole={hole} idx={idx} meta={meta} onVisit={onVisit} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function RabbitHoles() {
  const [showSubmitForm, setShowSubmitForm] = useState(false);
  const [userXP, setUserXP]               = useState(340);
  const [searchQuery, setSearchQuery]     = useState('');
  const catDragRef = useRef({ isDown: false, startX: 0, scrollLeft: 0, moved: false });

  const handleVisit = () => setUserXP(prev => prev + 5);
  const handleSubmitSuccess = () => { setUserXP(prev => prev + 15); setShowSubmitForm(false); };

  const filteredHoles = searchQuery
    ? rabbitHoles.filter(h => {
        const q = searchQuery.toLowerCase();
        return h.title.toLowerCase().includes(q) || h.description.toLowerCase().includes(q);
      })
    : rabbitHoles;

  const grouped = categories
    .map(cat => ({
      category: cat,
      meta: CAT_META[cat] || { icon: '✨', color: '#818cf8', light: '#a5b4fc' },
      holes: filteredHoles.filter(h => h.category === cat),
    }))
    .filter(g => g.holes.length > 0);

  return (
    <div style={{
      minHeight: '100vh',
      background: '#060910',
      backgroundImage: `
        radial-gradient(ellipse 80% 50% at 20% -10%, rgba(99,102,241,0.1) 0%, transparent 60%),
        radial-gradient(ellipse 60% 40% at 80% 100%, rgba(168,85,247,0.07) 0%, transparent 60%),
        radial-gradient(rgba(255,255,255,0.028) 1px, transparent 1px)
      `,
      backgroundSize: 'auto, auto, 26px 26px',
      fontFamily: 'system-ui, -apple-system, sans-serif',
    }}>

      {/* ─── Global CSS ─── */}
      <style>{`
        .nb-swimlane::-webkit-scrollbar { display: none; }
        .nb-swimlane:active { cursor: grabbing !important; }
        .nb-nav-input::placeholder { color: rgba(255,255,255,0.22); }
        .nb-nav-input:focus { outline: none; }
        .nb-nav-input { caret-color: #818cf8; }
        @keyframes nbXpPop {
          0%   { transform: scale(1); }
          40%  { transform: scale(1.18); }
          100% { transform: scale(1); }
        }
      `}</style>

      {/* ─── Floating nav ─── */}
      <header style={{
        position: 'fixed', top: 12, left: 14, right: 14, zIndex: 50,
        background: 'rgba(6,9,16,0.84)',
        backdropFilter: 'blur(28px)',
        WebkitBackdropFilter: 'blur(28px)',
        borderRadius: 20,
        border: '1px solid rgba(255,255,255,0.075)',
        boxShadow: '0 8px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)',
        padding: '9px 14px',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
      }}>

        {/* Logo mark */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0,
        }}>
          <div style={{
            width: 34, height: 34, borderRadius: 11,
            background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 17,
            boxShadow: '0 4px 14px rgba(99,102,241,0.45)',
            flexShrink: 0,
          }}>🐇</div>
          <div style={{ lineHeight: 1 }}>
            <div style={{ color: '#fff', fontWeight: 800, fontSize: 14, letterSpacing: '-0.01em' }}>
              Rabbit Holes
            </div>
            <div style={{ color: 'rgba(255,255,255,0.28)', fontSize: 10, fontWeight: 500 }}>
              {rabbitHoles.length} to explore
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ width: 1, height: 24, background: 'rgba(255,255,255,0.08)', flexShrink: 0, margin: '0 2px' }} />

        {/* Search */}
        <div style={{ flex: 1, position: 'relative', minWidth: 0 }}>
          <span style={{
            position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)',
            fontSize: 13, color: 'rgba(255,255,255,0.25)', pointerEvents: 'none', lineHeight: 1,
          }}>🔍</span>
          <input
            className="nb-nav-input"
            type="text"
            placeholder="Search rabbit holes…"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            style={{
              width: '100%', boxSizing: 'border-box',
              padding: '7px 32px 7px 30px',
              borderRadius: 11,
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.08)',
              color: '#fff', fontSize: 13,
              fontFamily: 'system-ui',
              transition: 'border-color 0.2s, background 0.2s',
            }}
            onFocus={e => {
              e.target.style.borderColor = 'rgba(99,102,241,0.5)';
              e.target.style.background = 'rgba(99,102,241,0.06)';
            }}
            onBlur={e => {
              e.target.style.borderColor = 'rgba(255,255,255,0.08)';
              e.target.style.background = 'rgba(255,255,255,0.05)';
            }}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              style={{
                position: 'absolute', right: 9, top: '50%', transform: 'translateY(-50%)',
                background: 'rgba(255,255,255,0.1)', border: 'none',
                color: 'rgba(255,255,255,0.5)', cursor: 'pointer',
                fontSize: 12, lineHeight: 1, padding: '2px 6px', borderRadius: 6,
                fontFamily: 'system-ui',
              }}
            >✕</button>
          )}
        </div>

        {/* Divider */}
        <div style={{ width: 1, height: 24, background: 'rgba(255,255,255,0.08)', flexShrink: 0, margin: '0 2px' }} />

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          {/* Disk explorer */}
          <ColorDiskExplorer onVisit={handleVisit} />

          {/* Submit */}
          <button
            id="submit-rabbit-hole-btn"
            onClick={() => setShowSubmitForm(true)}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 5,
              padding: '7px 15px', borderRadius: 11,
              background: 'linear-gradient(135deg, #f59e0b, #f97316)',
              border: 'none', color: '#000',
              fontWeight: 800, fontSize: 12,
              cursor: 'pointer', fontFamily: 'system-ui',
              letterSpacing: '0.02em',
              boxShadow: '0 4px 14px rgba(245,158,11,0.3)',
              transition: 'all 0.2s',
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-1px)';
              e.currentTarget.style.boxShadow = '0 7px 22px rgba(245,158,11,0.5)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 14px rgba(245,158,11,0.3)';
            }}
          >✨ Submit</button>

          {/* XP pill */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 5,
            padding: '6px 13px', borderRadius: 11,
            background: 'rgba(245,158,11,0.08)',
            border: '1px solid rgba(245,158,11,0.22)',
            flexShrink: 0,
          }}>
            <span style={{ fontSize: 10, color: 'rgba(245,158,11,0.6)', fontWeight: 700, letterSpacing: '0.06em' }}>XP</span>
            <span style={{
              fontWeight: 800, fontSize: 16, color: '#fcd34d',
              fontFamily: 'system-ui', lineHeight: 1,
            }}>{userXP}</span>
          </div>
        </div>
      </header>

      {/* ─── Page content ─── */}
      <main style={{ paddingTop: 80, paddingBottom: 40 }}>

        {/* Status bar */}
        <div style={{ paddingTop: 16, paddingBottom: 8 }}>
          {searchQuery ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '0 22px' }}>
              <span style={{
                color: 'rgba(255,255,255,0.22)', fontSize: 12, fontFamily: 'system-ui',
              }}>
                {filteredHoles.length} results for
              </span>
              <span style={{
                padding: '2px 10px', borderRadius: 999,
                background: 'rgba(99,102,241,0.15)',
                border: '1px solid rgba(99,102,241,0.3)',
                color: '#818cf8', fontSize: 12, fontWeight: 700,
                fontFamily: 'system-ui',
              }}>"{searchQuery}"</span>
              <button
                onClick={() => setSearchQuery('')}
                style={{
                  background: 'none', border: 'none',
                  color: 'rgba(255,255,255,0.25)', cursor: 'pointer',
                  fontSize: 11, fontFamily: 'system-ui', fontWeight: 600,
                  letterSpacing: '0.04em',
                  transition: 'color 0.15s',
                }}
                onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.25)'}
              >✕ CLEAR</button>
            </div>
          ) : (
            <div className="nb-swimlane" style={{
              display: 'flex', alignItems: 'center', gap: 16,
              overflowX: 'auto', scrollbarWidth: 'none',
              paddingBottom: 2, paddingLeft: 22, paddingRight: 22,
              cursor: 'grab',
            }}
            onMouseDown={(e) => {
              const d = catDragRef.current;
              d.isDown = true;
              d.startX = e.pageX;
              d.scrollLeft = e.currentTarget.scrollLeft;
              d.moved = false;
            }}
            onMouseLeave={() => { catDragRef.current.isDown = false; }}
            onMouseUp={() => { catDragRef.current.isDown = false; }}
            onMouseMove={(e) => {
              const d = catDragRef.current;
              if (!d.isDown) return;
              e.preventDefault();
              const walk = e.pageX - d.startX;
              if (Math.abs(walk) > 5) d.moved = true;
              e.currentTarget.scrollLeft = d.scrollLeft - walk;
            }}
            onClickCapture={(e) => {
              if (catDragRef.current.moved) {
                e.stopPropagation();
                e.preventDefault();
                catDragRef.current.moved = false;
              }
            }}
            >
              {categories.map(cat => {
                const m = CAT_META[cat];
                const count = rabbitHoles.filter(h => h.category === cat).length;
                return (
                  <button
                    key={cat}
                    onClick={() => {
                      const el = document.getElementById(`lane-${cat.replace(/\s+/g, '-')}`);
                      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: 5,
                      padding: '4px 11px', borderRadius: 999, flexShrink: 0,
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.07)',
                      color: 'rgba(255,255,255,0.45)',
                      cursor: 'pointer', fontSize: 11,
                      fontFamily: 'system-ui', fontWeight: 600,
                      transition: 'all 0.18s',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = `${m.color}1a`;
                      e.currentTarget.style.borderColor = `${m.color}45`;
                      e.currentTarget.style.color = m.light;
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
                      e.currentTarget.style.color = 'rgba(255,255,255,0.45)';
                    }}
                  >
                    <span style={{ fontSize: 12 }}>{m.icon}</span>
                    {cat}
                    <span style={{ opacity: 0.5, fontSize: 10 }}>{count}</span>
                  </button>
                );
              })}
              {/* Spacer so last item isn't strictly hugging the edge */}
              <div style={{ width: 6, flexShrink: 0 }} />
            </div>
          )}
        </div>

        {/* Swimlanes */}
        {grouped.length > 0 ? (
          <div style={{ marginTop: 12 }}>
            {grouped.map(({ category, meta, holes }, i) => (
              <div key={category} id={`lane-${category.replace(/\s+/g, '-')}`}>
                <Swimlane
                  category={category}
                  meta={meta}
                  holes={holes}
                  onVisit={handleVisit}
                  isEven={i % 2 === 0}
                />
              </div>
            ))}
          </div>
        ) : (
          <div style={{
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            minHeight: '55vh', gap: 16,
          }}>
            <span style={{ fontSize: 52 }}>🕳️</span>
            <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 15, fontFamily: 'system-ui', margin: 0 }}>
              Nothing matches your search
            </p>
            <button
              onClick={() => setSearchQuery('')}
              style={{
                padding: '8px 22px', borderRadius: 12,
                background: 'rgba(99,102,241,0.15)',
                border: '1px solid rgba(99,102,241,0.35)',
                color: '#818cf8', cursor: 'pointer',
                fontWeight: 700, fontSize: 13,
                fontFamily: 'system-ui',
                transition: 'all 0.2s',
              }}
            >Clear search</button>
          </div>
        )}
      </main>

      {/* Submit modal */}
      {showSubmitForm && (
        <SubmitForm onSuccess={handleSubmitSuccess} onCancel={() => setShowSubmitForm(false)} />
      )}
    </div>
  );
}
