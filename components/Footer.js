import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="glass shadow-soft border-t border-blue-200/30 bg-white/60 backdrop-blur-lg py-12 px-4 text-center mt-16">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 items-start text-left">
        {/* Brand & Social */}
        <div>
          <div className="font-extrabold text-2xl mb-2 text-blue-700">Web Guardians</div>
          <div className="text-sm mb-4 text-blue-900">Empowering Your Digital Transformation</div>
          <div className="flex space-x-4 mt-2">
            <a href="#" aria-label="LinkedIn" className="transition-base hover:scale-125 hover:text-blue-400 text-blue-700 text-2xl"><svg width="28" height="28" fill="currentColor"><path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-9h3v9zm-1.5-10.29c-.97 0-1.75-.79-1.75-1.75s.78-1.75 1.75-1.75 1.75.79 1.75 1.75-.78 1.75-1.75 1.75zm13.5 10.29h-3v-4.5c0-1.08-.02-2.47-1.5-2.47-1.5 0-1.73 1.17-1.73 2.39v4.58h-3v-9h2.89v1.23h.04c.4-.75 1.38-1.54 2.84-1.54 3.04 0 3.6 2 3.6 4.59v4.72z"/></svg></a>
            <a href="#" aria-label="Twitter" className="transition-base hover:scale-125 hover:text-blue-400 text-blue-700 text-2xl"><svg width="28" height="28" fill="currentColor"><path d="M24 4.56c-.89.39-1.84.65-2.84.77 1.02-.61 1.8-1.57 2.17-2.72-.95.56-2.01.97-3.13 1.19-.9-.96-2.18-1.56-3.6-1.56-2.72 0-4.93 2.21-4.93 4.93 0 .39.04.77.12 1.13-4.1-.21-7.73-2.17-10.16-5.15-.43.74-.68 1.6-.68 2.52 0 1.74.89 3.28 2.25 4.18-.83-.03-1.61-.25-2.29-.63v.06c0 2.43 1.73 4.46 4.03 4.92-.42.12-.87.18-1.33.18-.32 0-.63-.03-.93-.09.63 1.97 2.45 3.4 4.6 3.44-1.68 1.32-3.8 2.11-6.1 2.11-.4 0-.79-.02-1.18-.07 2.18 1.4 4.77 2.22 7.55 2.22 9.06 0 14.02-7.51 14.02-14.02 0-.21 0-.42-.02-.63.96-.7 1.8-1.56 2.46-2.54z"/></svg></a>
            <a href="#" aria-label="Facebook" className="transition-base hover:scale-125 hover:text-blue-400 text-blue-700 text-2xl"><svg width="28" height="28" fill="currentColor"><path d="M22.68 0h-21.36c-.73 0-1.32.59-1.32 1.32v21.36c0 .73.59 1.32 1.32 1.32h11.49v-9.29h-3.13v-3.62h3.13v-2.67c0-3.1 1.89-4.79 4.65-4.79 1.32 0 2.45.1 2.78.14v3.22h-1.91c-1.5 0-1.79.71-1.79 1.75v2.35h3.58l-.47 3.62h-3.11v9.29h6.09c.73 0 1.32-.59 1.32-1.32v-21.36c0-.73-.59-1.32-1.32-1.32z"/></svg></a>
          </div>
        </div>
        {/* Quick Links */}
        <div>
          <div className="font-bold mb-3 text-blue-900">Quick Links</div>
          <ul className="space-y-2">
            <li><Link href="/services" className="hover:underline underline-animate">Services</Link></li>
            <li><Link href="/solutions" className="hover:underline underline-animate">Solutions</Link></li>
            <li><Link href="/industries" className="hover:underline underline-animate">Industries</Link></li>
            <li><Link href="/about" className="hover:underline underline-animate">About</Link></li>
            <li><Link href="/blog" className="hover:underline underline-animate">Blog</Link></li>
            <li><Link href="/contact" className="hover:underline underline-animate">Contact</Link></li>
            <li><a href="https://www.upwork.com/agencies/1947575893254269209/" target="_blank" rel="noopener noreferrer" className="hover:underline underline-animate">Hire on Upwork</a></li>
          </ul>
        </div>
        {/* Upwork CTA */}
        <div className="col-span-2 md:col-span-1">
          <div className="font-bold mb-3 text-blue-900">Work With Us</div>
          <a href="https://www.upwork.com/agencies/1947575893254269209/" target="_blank" rel="noopener noreferrer" className="btn-gradient px-6 py-3 rounded-full font-bold shadow-lg text-lg inline-block">Hire on Upwork</a>
        </div>
        {/* Newsletter */}
        <div className="col-span-2 md:col-span-1">
          <div className="font-bold mb-3 text-blue-900">Newsletter</div>
          <form className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-2">
            <input type="email" placeholder="Your email" className="px-3 py-2 rounded text-blue-900 w-48 glass" />
            <button type="submit" className="btn-gradient px-4 py-2 rounded font-semibold shadow hover:bg-blue-100 transition-base flex items-center">
              <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16 12H8m0 0l4-4m-4 4l4 4" /></svg>
              Subscribe
            </button>
          </form>
        </div>
        {/* Copyright */}
        <div className="col-span-1 md:col-span-4 text-center mt-8 text-sm text-blue-200 md:mt-12">
          Web Guardians &copy; {new Date().getFullYear()} &mdash; All rights reserved.
        </div>
      </div>
    </footer>
  );
}
