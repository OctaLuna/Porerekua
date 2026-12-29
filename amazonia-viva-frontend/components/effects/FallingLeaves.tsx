import React, { useEffect, useState } from 'react';
import './fallingLeaves.css';

type Leaf = { id: number; left: number; size: number; duration: number; drift: number; rotation: number; variant: number };

const LeafShape: React.FC<{ variant: number }> = ({ variant }) => (
  <svg viewBox="0 0 40 64" fill="none" aria-hidden="true">
    {variant === 0 ? (
      <path d="M20 3C7 12 4 29 9 43c2 7 6 12 11 15 5-3 9-8 11-15C36 29 33 12 20 3Z" fill="#72853c" stroke="#455b29" strokeWidth="1.4" />
    ) : variant === 1 ? (
      <path d="M20 3C13 15 9 25 10 38c0 9 4 16 10 21 6-5 10-12 10-21 1-13-3-23-10-35Z" fill="#a18446" stroke="#6b6335" strokeWidth="1.4" />
    ) : variant === 2 ? (
      <path d="M20 3C9 9 3 21 5 32c1 12 8 22 15 27 7-5 14-15 15-27C37 21 31 9 20 3Z" fill="#587745" stroke="#354d2d" strokeWidth="1.4" />
    ) : variant === 3 ? (
      <path d="M20 3C17 14 8 20 9 34c0 12 6 20 11 25 5-5 11-13 11-25 1-14-8-20-11-31Z" fill="#a16e3c" stroke="#69482c" strokeWidth="1.4" />
    ) : variant === 4 ? (
      <path d="M20 3C10 13 7 24 12 35c2 7 5 15 8 24 3-9 6-17 8-24C33 24 30 13 20 3Z" fill="#71804a" stroke="#3d522f" strokeWidth="1.4" />
    ) : (
      <path d="M20 3C13 8 3 18 4 31c1 11 8 20 16 28 8-8 15-17 16-28C37 18 27 8 20 3Z" fill="#b08d50" stroke="#6c5833" strokeWidth="1.4" />
    )}
    <path d="M20 8v48c5-5 8-14 8-24 0-9-3-18-8-24Z" fill="#172717" opacity=".24" />
    <path d="M18 11c-4 7-6 14-6 23 0 7 2 13 6 18-2-9-2-25 0-41Z" fill="#f3e5aa" opacity=".16" />
    <path d="M23 20c3 5 4 11 3 17-.5 5-2 9-4 12 1-9 2-19 1-29Z" fill="#26351c" opacity=".13" />
    <path d="M20 11v50M20 27l-7-7m7 15 9-9m-9 16-8-7m8 13 7-7" stroke="#d4c68a" strokeWidth="1" strokeLinecap="round" opacity=".7" />
  </svg>
);

const FallingLeaves: React.FC = () => {
  const [leaves, setLeaves] = useState<Leaf[]>([]);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let nextId = 0;
    let positions: number[] = [];
    const nextPosition = () => {
      if (positions.length === 0) {
        positions = [0, 0, 0, 1, 1, 2, 3, 4, 5, 6, 6, 7, 7, 7];
        for (let index = positions.length - 1; index > 0; index--) {
          const randomIndex = Math.floor(Math.random() * (index + 1));
          [positions[index], positions[randomIndex]] = [positions[randomIndex], positions[index]];
        }
      }
      const segment = positions.pop()!;
      return 2 + (segment + 0.2 + Math.random() * 0.6) * 12;
    };
    const spawn = () => {
      if (document.hidden || reducedMotion.matches) return;
      const leaf: Leaf = {
        id: nextId++, left: nextPosition(), size: 16 + Math.random() * 12,
        duration: 8 + Math.random() * 4, drift: (Math.random() - 0.5) * 100,
        rotation: (Math.random() - 0.5) * 160, variant: Math.floor(Math.random() * 6),
      };
      setLeaves(current => [...current.slice(-9), leaf]);
    };
    const interval = window.setInterval(spawn, 2100);
    const onMotionChange = () => { if (reducedMotion.matches) setLeaves([]); };
    reducedMotion.addEventListener('change', onMotionChange);
    return () => {
      window.clearInterval(interval);
      reducedMotion.removeEventListener('change', onMotionChange);
    };
  }, []);

  return (
    <div className="falling-leaves" aria-hidden="true">
      {leaves.map(leaf => (
        <div key={leaf.id} className="falling-leaf" style={{
          left: `${leaf.left}%`, width: `${leaf.size}px`,
          '--fall-duration': `${leaf.duration}s`, '--leaf-drift': `${leaf.drift}px`, '--leaf-rotation': `${leaf.rotation}deg`,
        } as React.CSSProperties} onAnimationEnd={() => setLeaves(current => current.filter(item => item.id !== leaf.id))}>
          <span className="falling-leaf__shape"><LeafShape variant={leaf.variant} /></span>
        </div>
      ))}
    </div>
  );
};

export default FallingLeaves;
