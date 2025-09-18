import { useState } from 'react';

const testimonials = [
  {
    quote: 'Web Guardians transformed our online presence and helped us scale fast!',
    author: 'Priya S., CEO, FinTechPro',
  },
  {
    quote: 'Their AI and cloud expertise is unmatched. Highly recommended.',
    author: 'John D., CTO, HealthSync',
  },
  {
    quote: 'Professional, creative, and always on time. A true digital partner.',
    author: 'Aisha K., Founder, EduSmart',
  },
];

export default function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);
  const next = () => setIndex((index + 1) % testimonials.length);
  const prev = () => setIndex((index - 1 + testimonials.length) % testimonials.length);

  return (
    <div className="relative max-w-2xl mx-auto">
      <div className="bg-gray-50 p-8 rounded-lg shadow text-center animate-fadein">
        <p className="italic text-lg mb-4">“{testimonials[index].quote}”</p>
        <div className="font-bold text-blue-700">{testimonials[index].author}</div>
      </div>
      <div className="flex justify-center space-x-4 mt-4">
        <button onClick={prev} aria-label="Previous" className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold hover:bg-blue-200 transition-base">‹</button>
        <button onClick={next} aria-label="Next" className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold hover:bg-blue-200 transition-base">›</button>
      </div>
    </div>
  );
}
