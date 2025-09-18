import Head from 'next/head';
import ScrollReveal from '../components/ScrollReveal';
import Breadcrumbs from '../components/Breadcrumbs';
import Image from 'next/image';

export default function Services() {
  return (
    <div className="min-h-screen bg-white font-inter">
      <Head>
        <title>Services | Web Guardians</title>
      </Head>
      <Breadcrumbs />
      <ScrollReveal>
        <section className="py-20 px-4 bg-deep">
          <h1 className="text-4xl font-extrabold text-center mb-12 text-white">Our Services</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <ScrollReveal><div className="glass p-8 rounded-2xl hover:shadow-2xl hover:scale-105 transition-base tilt-3d">
              <div className="mb-4 flex justify-center">
                <Image 
                  src="/images/web-development-realistic.svg" 
                  alt="Digital Engineering"
                  width={100}
                  height={75}
                  className="rounded-lg"
                />
              </div>
              <h2 className="font-bold text-2xl mb-3 text-accent">Digital Engineering</h2>
              <ul className="list-disc ml-6 text-gray-700 space-y-1 font-semibold">
                <li>Web Development</li>
                <li>Mobile Application Development</li>
                <li>UX/UI Design</li>
                <li>Product Engineering</li>
                <li>Software Testing & QA</li>
              </ul>
            </div></ScrollReveal>
            <ScrollReveal><div className="glass p-8 rounded-2xl hover:shadow-2xl hover:scale-105 transition-base tilt-3d">
              <div className="mb-4 flex justify-center">
                <Image 
                  src="/images/mobile-app-realistic.svg" 
                  alt="Data & AI"
                  width={100}
                  height={75}
                  className="rounded-lg"
                />
              </div>
              <h2 className="font-bold text-2xl mb-3 text-accent">Data & AI</h2>
              <ul className="list-disc ml-6 text-gray-700 space-y-1 font-semibold">
                <li>Data Analytics & Advisory</li>
                <li>Business Analytics</li>
                <li>Data Science</li>
                <li>Artificial Intelligence</li>
                <li>Automation & RPA</li>
              </ul>
            </div></ScrollReveal>
            <ScrollReveal><div className="glass p-8 rounded-2xl hover:shadow-2xl hover:scale-105 transition-base tilt-3d">
              <div className="mb-4 flex justify-center">
                <Image 
                  src="/images/cloud-solutions-realistic.svg" 
                  alt="Cloud & DevOps"
                  width={100}
                  height={75}
                  className="rounded-lg"
                />
              </div>
              <h2 className="font-bold text-2xl mb-3 text-accent">Cloud & DevOps</h2>
              <ul className="list-disc ml-6 text-gray-700 space-y-1 font-semibold">
                <li>Cloud Strategy & Consulting</li>
                <li>Cloud Migrations</li>
                <li>DevOps as a Service</li>
                <li>Cloud Security & Monitoring</li>
              </ul>
            </div></ScrollReveal>
            <ScrollReveal><div className="glass p-8 rounded-2xl hover:shadow-2xl hover:scale-105 transition-base tilt-3d">
              <h2 className="font-bold text-2xl mb-3 text-accent">CX & Content</h2>
              <ul className="list-disc ml-6 text-gray-700 space-y-1 font-semibold">
                <li>Digital Experience Platforms</li>
                <li>Content Management Systems</li>
                <li>CRM Solutions</li>
                <li>Enterprise eCommerce</li>
              </ul>
            </div></ScrollReveal>
          </div>
          <div className="text-center mt-10">
            <a href="/contact" className="btn-gradient px-8 py-3 rounded-full font-extrabold shadow-lg text-xl inline-block underline-animate">Contact Us for Services</a>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
