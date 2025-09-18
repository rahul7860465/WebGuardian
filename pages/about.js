import Head from 'next/head';
import ScrollReveal from '../components/ScrollReveal';
import Breadcrumbs from '../components/Breadcrumbs';
import Image from 'next/image';

export default function About() {
  return (
    <div className="min-h-screen bg-white font-inter">
      <Head>
        <title>About | Web Guardians</title>
      </Head>
      <Breadcrumbs />
      <ScrollReveal>
        <section className="py-20 px-4 bg-deep">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl font-extrabold text-center mb-10 text-white">About Web Guardians</h1>
            <p className="text-lg text-center mb-10 text-blue-200 font-semibold">Web Guardians is a digital transformation agency specializing in web development, AI, cloud, and business automation. Our mission is to empower organizations to innovate, optimize, and scale in the digital era.</p>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
              <ScrollReveal><div className="glass p-8 rounded-2xl hover:shadow-2xl hover:scale-105 transition-base tilt-3d">
                <h2 className="text-2xl font-bold mb-4 text-accent">Our Team</h2>
                <ul className="list-disc ml-6 text-gray-700 space-y-1 font-semibold">
                  <li>Rahul Yadav - Founder & CEO</li>
                  <li>Expert Developers, Designers, and Consultants</li>
                  <li>10+ Years of Industry Experience</li>
                </ul>
              </div></ScrollReveal>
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

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="flex justify-center order-2 lg:order-1">
                <div className="w-full max-w-md">
                  <Image 
                    src="/images/office-realistic.svg" 
                    alt="Web Guardians Office"
                    width={500}
                    height={400}
                    className="rounded-lg shadow-2xl"
                  />
                </div>
              </div>
              <ScrollReveal><div className="glass p-8 rounded-2xl hover:shadow-2xl hover:scale-105 transition-base tilt-3d order-1 lg:order-2">
                <h2 className="text-2xl font-bold mb-4 text-accent">Our Mission</h2>
                <p className="text-gray-700 font-semibold mb-4">To deliver exceptional digital solutions that drive business growth and innovation.</p>
                <ul className="list-disc ml-6 text-gray-700 space-y-1 font-semibold">
                  <li>Innovation-driven approach</li>
                  <li>Client-focused solutions</li>
                  <li>Cutting-edge technology</li>
                  <li>Proven track record</li>
                </ul>
              </div></ScrollReveal>
            </div>

            <div className="text-center mt-12">
              <a href="/contact" className="btn-gradient px-8 py-3 rounded-full font-extrabold shadow-lg text-xl inline-block underline-animate">Contact Our Team</a>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
