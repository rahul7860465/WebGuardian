import { useEffect, useRef } from 'react';

export default function ParticlesHero() {
  const ref = useRef();
  useEffect(() => {
    if (!window.tsParticles) return;
    window.tsParticles.load(ref.current, {
      fullScreen: { enable: false },
      background: { color: 'transparent' },
      particles: {
        number: { value: 40 },
        color: { value: ['#fff', '#2563eb', '#0ea5e9'] },
        shape: { type: 'circle' },
        opacity: { value: 0.3 },
        size: { value: 3 },
        move: { enable: true, speed: 1, direction: 'none', outModes: 'out' },
        links: { enable: true, color: '#fff', opacity: 0.15, distance: 120 }
      },
      detectRetina: true
    });
  }, []);
  useEffect(() => {
    if (!window.tsParticles) {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/tsparticles@3.0.3/tsparticles.bundle.min.js';
      script.async = true;
      script.onload = () => window.tsParticles && window.tsParticles.load(ref.current, {/* config loaded above */});
      document.body.appendChild(script);
    }
  }, []);
  return <div ref={ref} className="absolute inset-0 w-full h-full z-0 pointer-events-none" />;
}
