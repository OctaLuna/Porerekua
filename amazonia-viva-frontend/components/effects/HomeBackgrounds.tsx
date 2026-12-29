import React, { useEffect, useRef } from 'react';
import './homeBackgrounds.css';

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const images = ['bg1.webp', 'bg1.1.webp', 'bg1.2.webp', 'bg1.3.webp', 'bg1.4.webp'];

const HomeBackgrounds: React.FC<{ containerRef: React.RefObject<HTMLDivElement | null> }> = ({ containerRef }) => {
  const imageRefs = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const progress = [0, 0, 0, 0, 0];
    const exitProgress = [0, 0, 0, 0];
    let target = 0;
    let down = true;
    let frame = 0;
    let lastTime = 0;
    const targets = (p: number) => [clamp(p), p <= 1 ? p : Math.max(0, 2 - p), clamp(p - 1), clamp(p - 2), clamp(p - 3)];
    const render = () => {
      const blur = reduced.matches ? 0 : Math.max(...[progress[0], ...progress.slice(2)].map(p => Math.sin(p * Math.PI))) * 0.8;
      imageRefs.current.forEach((image, index) => {
        if (!image) return;
        const p = progress[index];
        const heroExit = exitProgress[0] ** 2 * (3 - 2 * exitProgress[0]);
        const initial = index === 0 ? 1.28 : 1;
        const zoom = index === 0 ? 4.4 : index === 4 ? 0.12 : 0.3;
        const zoomProgress = index === 0 ? heroExit : index === 1 ? progress[0] : p;
        const intensity = index === 3 ? 1.8 : index === 1 ? 4.8 : 4.4;
        const outgoing = index > 0 && index < 4 ? Math.pow(exitProgress[index], 0.8) * intensity : 0;
        const fadeProgress = index === 0 ? 1 : clamp(((index === 1 ? progress[0] : p) - 0.6) / 0.4);
        image.style.opacity = String(index === 0 ? 1 : fadeProgress ** 2 * (3 - 2 * fadeProgress));
        image.style.transform = `scale(${initial + zoomProgress * zoom + outgoing})`;
        image.style.setProperty('--motion-blur', `${blur}px`);
      });
    };
    const animate = (now: number) => {
      const delta = lastTime ? Math.min(now - lastTime, 64) : 16.67;
      lastTime = now;
      const next = targets(target);
      const response = 1 - Math.exp(-delta / (down ? 700 : 360));
      const exitResponse = 1 - Math.exp(-delta / (down ? 820 : 360));
      progress.forEach((p, i) => { progress[i] = p + (next[i] - p) * response; });
      exitProgress.forEach((p, i) => { exitProgress[i] = p + (clamp(target - i) - p) * exitResponse; });
      render();
      if (progress.some((p, i) => Math.abs(next[i] - p) > 0.001) || exitProgress.some((p, i) => Math.abs(clamp(target - i) - p) > 0.001)) frame = requestAnimationFrame(animate);
      else { frame = 0; lastTime = 0; }
    };
    const update = () => {
      const next = Math.min(4, Math.max(0, container.scrollTop / Math.max(container.clientHeight, 1)));
      if (next !== target) down = next > target;
      target = next;
      if (reduced.matches) {
        targets(target).forEach((p, i) => { progress[i] = p; });
        exitProgress.forEach((_, i) => { exitProgress[i] = clamp(target - i); });
        render();
      } else if (!frame) frame = requestAnimationFrame(animate);
    };
    update();
    container.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    reduced.addEventListener('change', update);
    return () => { container.removeEventListener('scroll', update); window.removeEventListener('resize', update); reduced.removeEventListener('change', update); if (frame) cancelAnimationFrame(frame); };
  }, [containerRef]);

  return <div className="home-backgrounds" aria-hidden="true"><div className="home-backgrounds__sticky">
    {images.map((name, index) => <img key={name} ref={el => { imageRefs.current[index] = el; }} src={`/images/background/home/${name}`} alt="" className="home-backgrounds__image" style={{ opacity: index === 0 ? 1 : 0, transform: `scale(${index === 0 ? 1.28 : 1})` }} />)}
    <div className="home-backgrounds__overlay" />
  </div></div>;
};

export default HomeBackgrounds;
