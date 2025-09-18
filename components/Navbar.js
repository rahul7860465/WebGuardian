import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/router';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/solutions', label: 'Solutions' },
  { href: '/industries', label: 'Industries' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  return (
    <nav className="glass shadow-soft sticky top-0 z-50 py-3 px-4 md:px-10 flex items-center justify-between w-full backdrop-blur-lg bg-white/60">
      {/* Logo Left */}
      <div className="flex items-center space-x-3">
        <Image src="/logo.svg" alt="Web Guardians Logo" width={44} height={44} priority />
        <span className="font-extrabold text-2xl text-blue-700 font-inter tracking-tight">Web Guardians</span>
      </div>
      {/* Links Center (desktop) */}
      <div className="hidden md:flex flex-1 justify-center space-x-8">
        {navLinks.map(link => (
          <Link
            key={link.href}
            href={link.href}
            className={`font-semibold text-lg underline-animate transition-base ${router.pathname === link.href ? 'text-blue-700 underline' : 'text-gray-700 hover:text-blue-700'}`}
          >
            {link.label}
          </Link>
        ))}
      </div>
      {/* CTA Right (desktop) */}
      <div className="hidden md:flex items-center space-x-3">
        <a href="https://www.upwork.com/agencies/1947575893254269209/" target="_blank" rel="noopener noreferrer" className="btn-gradient px-4 py-2 rounded-full font-bold shadow-lg text-sm transition-base">Hire on Upwork</a>
        <Link href="/contact" className="btn-gradient px-6 py-2 rounded-full font-bold shadow-lg text-lg transition-base">Contact</Link>
      </div>
      {/* Hamburger (mobile) */}
      <button className="md:hidden flex flex-col space-y-1 focus:outline-none ml-2" onClick={() => setOpen(!open)} aria-label="Open menu">
        <span className={`block w-7 h-0.5 bg-blue-700 transition-base ${open ? 'rotate-45 translate-y-2' : ''}`}></span>
        <span className={`block w-7 h-0.5 bg-blue-700 transition-base ${open ? 'opacity-0' : ''}`}></span>
        <span className={`block w-7 h-0.5 bg-blue-700 transition-base ${open ? '-rotate-45 -translate-y-2' : ''}`}></span>
      </button>
      {/* Mobile menu */}
      {open && (
        <div className="fixed inset-0 bg-white/90 z-50 flex flex-col items-center justify-center animate-fadein">
          <button className="absolute top-6 right-6 text-3xl text-blue-700" onClick={() => setOpen(false)} aria-label="Close menu">×</button>
          <div className="flex flex-col space-y-8 text-2xl font-bold">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={`underline-animate transition-base ${router.pathname === link.href ? 'text-blue-700 underline' : 'text-gray-700 hover:text-blue-700'}`}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a href="https://www.upwork.com/agencies/1947575893254269209/" target="_blank" rel="noopener noreferrer" className="btn-gradient px-8 py-3 rounded-full font-bold shadow-lg text-xl transition-base" onClick={() => setOpen(false)}>Hire on Upwork</a>
            <Link href="/contact" className="btn-gradient px-8 py-3 rounded-full font-bold shadow-lg text-xl transition-base" onClick={() => setOpen(false)}>Contact</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
