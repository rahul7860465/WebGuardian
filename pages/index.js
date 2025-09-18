import Head from 'next/head';
import TestimonialsCarousel from '../components/TestimonialsCarousel';
import AnimatedCounter from '../components/AnimatedCounter';
import ScrollReveal from '../components/ScrollReveal';
import ParticlesHero from '../components/ParticlesHero';
import { useEffect, useRef } from 'react';
import Image from 'next/image';

function useParallax(ref, intensity = 20) {
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!ref.current) return;
      const { left, top, width, height } = ref.current.getBoundingClientRect();
      const x = (e.clientX - left - width / 2) / width;
      const y = (e.clientY - top - height / 2) / height;
      ref.current.style.transform = `translate3d(${x * intensity}px, ${y * intensity}px, 0)`;
    };
    const node = ref.current;
    if (node) node.addEventListener('mousemove', handleMouseMove);
    return () => node && node.removeEventListener('mousemove', handleMouseMove);
  }, [ref, intensity]);
}

export default function Home() {
  const heroRef = useRef();
  useParallax(heroRef, 18);
  return (
    <div>
      <Head>
        <title>Web Guardians | Digital Agency</title>
        <meta name="description" content="Web Guardians - Digital Transformation, Web Development, AI, Cloud, and more." />
      </Head>
      {/* Hero Section with SVG background and particles */}
      <section ref={heroRef} className="relative bg-deep text-white py-28 px-4 text-center overflow-hidden animate-fadein tilt-3d" style={{animation: 'fadein 1.2s ease'}}>
        <ParticlesHero />
        <svg className="absolute left-0 top-0 w-full h-full opacity-20 pointer-events-none" viewBox="0 0 1440 320"><path fill="#fff" fillOpacity="0.3" d="M0,160L60,170.7C120,181,240,203,360,197.3C480,192,600,160,720,133.3C840,107,960,85,1080,101.3C1200,117,1320,171,1380,197.3L1440,224L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"></path></svg>
        <div className="inline-block px-12 py-8 rounded-2xl">
          <h1 className="text-6xl font-extrabold mb-6 drop-shadow-lg text-white">Web Guardians</h1>
          <p className="text-2xl mb-10 font-bold text-blue-200">Empowering Your Digital Transformation</p>
          <a href="/contact" className="btn-gradient px-10 py-5 rounded-full font-extrabold shadow-lg text-2xl inline-block mt-4">Get Started</a>
        </div>
      </section>
      <ScrollReveal>
        {/* Animated Counters Section */}
        <section className="py-12 px-4 bg-accent">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <AnimatedCounter end={10} label="Years Experience" />
            <AnimatedCounter end={25} label="Projects Delivered" />
            <AnimatedCounter end={20} label="Happy Clients" />
          </div>
        </section>
      </ScrollReveal>
      {/* Upwork CTA Section */}
      <ScrollReveal>
        <section className="py-16 px-4 bg-white">
          <div className="max-w-4xl mx-auto text-center glass p-10 rounded-2xl shadow-soft">
            <div className="mx-auto inline-flex items-center justify-center bg-green-100 text-green-700 px-4 py-1 rounded-full font-bold mb-4">
              Upwork Agency
            </div>
            <h2 className="text-4xl font-extrabold mb-4 text-deep">Work With Web Guardians on Upwork</h2>
            <p className="text-lg text-gray-700 mb-6 font-semibold">Hire a proven team for web development, AI, and digital transformation. Check our reviews, portfolio, and availability on Upwork.</p>
            <a href="https://www.upwork.com/agencies/1947575893254269209/" target="_blank" rel="noopener noreferrer" className="btn-gradient px-8 py-4 rounded-full font-extrabold shadow-lg text-xl inline-block">Hire on Upwork</a>
          </div>
        </section>
      </ScrollReveal>
      <ScrollReveal>
        {/* Services Section */}
        <section className="py-16 px-4 bg-white">
          <h2 className="text-4xl font-extrabold text-center mb-10 text-deep">Our Services</h2>
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass p-6 rounded-lg shadow hover:shadow-lg transition tilt-3d">
              <div className="mb-4 flex justify-center">
                <Image 
                  src="/images/web-development-realistic.svg" 
                  alt="Web Development"
                  width={80}
                  height={60}
                  className="rounded-lg"
                />
              </div>
              <h3 className="font-bold text-xl mb-2 text-accent">Digital Engineering</h3>
              <p className="font-semibold text-gray-700">Web & Mobile Development, UX/UI, Product Engineering</p>
            </div>
            <div className="glass p-6 rounded-lg shadow hover:shadow-lg transition tilt-3d">
              <div className="mb-4 flex justify-center">
                <Image 
                  src="/images/mobile-app-realistic.svg" 
                  alt="Mobile App Development"
                  width={80}
                  height={60}
                  className="rounded-lg"
                />
              </div>
              <h3 className="font-bold text-xl mb-2 text-accent">Data & AI</h3>
              <p className="font-semibold text-gray-700">Analytics, Data Science, AI Solutions, Automation</p>
            </div>
            <div className="glass p-6 rounded-lg shadow hover:shadow-lg transition tilt-3d">
              <div className="mb-4 flex justify-center">
                <Image 
                  src="/images/cloud-solutions-realistic.svg" 
                  alt="Cloud Solutions"
                  width={80}
                  height={60}
                  className="rounded-lg"
                />
              </div>
              <h3 className="font-bold text-xl mb-2 text-accent">Cloud & DevOps</h3>
              <p className="font-semibold text-gray-700">Cloud Strategy, Migrations, DevOps, Security</p>
            </div>
          </div>
          <div className="text-center mt-8">
            <a href="/services" className="btn-gradient px-8 py-3 rounded-full font-bold shadow-lg text-lg inline-block underline-animate">See All Services</a>
          </div>
        </section>
      </ScrollReveal>
      <ScrollReveal>
        {/* About Section */}
        <section className="py-16 px-4 bg-accent">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-extrabold text-center mb-6 text-white">About Web Guardians</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-lg text-white font-semibold mb-6">Web Guardians is a next-gen digital agency delivering innovative solutions in web development, AI, cloud, and digital transformation. Our mission is to empower businesses to scale, automate, and thrive in the digital era.</p>
                <div className="text-center">
                  <a href="/about" className="btn-gradient px-8 py-3 rounded-full font-bold shadow-lg text-lg inline-block underline-animate">Learn More</a>
                </div>
              </div>
              <div className="flex justify-center">
                <div className="w-full max-w-md">
                  <Image 
                    src="/images/team-realistic.svg" 
                    alt="Web Guardians Team"
                    width={500}
                    height={400}
                    className="rounded-lg shadow-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>
      <ScrollReveal>
        {/* Testimonials Section (Carousel) */}
        <section className="py-16 px-4 bg-white">
          <h2 className="text-4xl font-extrabold text-center mb-10 text-deep">What Our Clients Say</h2>
          <div className="tilt-3d">
            <TestimonialsCarousel />
          </div>
        </section>
      </ScrollReveal>
      <ScrollReveal>
        {/* Partners Section */}
        <section className="py-12 px-4 bg-accent">
          <h2 className="text-2xl font-bold text-center mb-8 text-white">Our Partners</h2>
          <div className="flex flex-wrap justify-center items-center gap-8 max-w-4xl mx-auto">
            <div className="bg-white px-5 py-3 rounded shadow flex items-center transition-base hover:scale-105 tilt-3d" loading="lazy" aria-label="Azure">
              <svg width="80" height="26"><rect width="80" height="26" rx="4" fill="#1e3a8a"/><text x="40" y="18" textAnchor="middle" fill="#fff" fontSize="14" fontFamily="Arial, Helvetica, sans-serif">Azure</text></svg>
            </div>
            <div className="bg-white px-5 py-3 rounded shadow flex items-center transition-base hover:scale-105 tilt-3d" loading="lazy" aria-label="AWS">
              <svg width="80" height="26"><rect width="80" height="26" rx="4" fill="#f59e42"/><text x="40" y="18" textAnchor="middle" fill="#fff" fontSize="14" fontFamily="Arial, Helvetica, sans-serif">AWS</text></svg>
            </div>
            <div className="bg-white px-5 py-3 rounded shadow flex items-center transition-base hover:scale-105 tilt-3d" loading="lazy" aria-label="Salesforce">
              <svg width="90" height="26"><rect width="90" height="26" rx="4" fill="#0a66c2"/><text x="45" y="18" textAnchor="middle" fill="#fff" fontSize="14" fontFamily="Arial, Helvetica, sans-serif">Salesforce</text></svg>
            </div>
            <div className="bg-white px-5 py-3 rounded shadow flex items-center transition-base hover:scale-105 tilt-3d" loading="lazy" aria-label="Google">
              <svg width="80" height="26"><rect width="80" height="26" rx="4" fill="#34a853"/><text x="40" y="18" textAnchor="middle" fill="#fff" fontSize="14" fontFamily="Arial, Helvetica, sans-serif">Google</text></svg>
            </div>
          </div>
        </section>
      </ScrollReveal>
      <ScrollReveal>
        {/* Contact CTA Section */}
        <section className="bg-deep text-white py-16 px-4 text-center">
          <h2 className="text-4xl font-extrabold mb-4">Ready to Transform Your Business?</h2>
          <p className="mb-8 text-blue-200 font-semibold">Contact Web Guardians for a free consultation and discover how we can help you grow.</p>
          <a href="/contact" className="btn-gradient px-8 py-4 rounded-full font-extrabold shadow-lg text-2xl inline-block underline-animate">Contact Us</a>
        </section>
      </ScrollReveal>
    </div>
  );
}
