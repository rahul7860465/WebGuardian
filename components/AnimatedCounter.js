import { useEffect, useState } from 'react';

const icons = {
  experience: (
    <svg className="w-8 h-8 mb-2 text-blue-700" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 1.343-3 3 0 1.657 1.343 3 3 3s3-1.343 3-3c0-1.657-1.343-3-3-3zm0 0V4m0 7v7m0 0h7m-7 0H5" /></svg>
  ),
  projects: (
    <svg className="w-8 h-8 mb-2 text-blue-700" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 7v4a1 1 0 001 1h3v2a1 1 0 001 1h4a1 1 0 001-1v-2h3a1 1 0 001-1V7a1 1 0 00-1-1H4a1 1 0 00-1 1z" /></svg>
  ),
  clients: (
    <svg className="w-8 h-8 mb-2 text-blue-700" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m9-4a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
  ),
};

export default function AnimatedCounter({ end, label }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const increment = end / (duration / 16);
    const step = () => {
      start += increment;
      if (start < end) {
        setCount(Math.floor(start));
        requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };
    step();
  }, [end]);
  let icon = null;
  if (label.toLowerCase().includes('experience')) icon = icons.experience;
  else if (label.toLowerCase().includes('project')) icon = icons.projects;
  else if (label.toLowerCase().includes('client')) icon = icons.clients;
  return (
    <div className="flex flex-col items-center glass shadow-soft tilt-3d p-6">
      {icon}
      <span className="text-4xl font-extrabold text-blue-700">{count}+</span>
      <span className="text-lg font-medium text-gray-700 mt-1">{label}</span>
    </div>
  );
}
