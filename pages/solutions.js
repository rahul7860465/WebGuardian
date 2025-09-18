import Head from 'next/head';
import ScrollReveal from '../components/ScrollReveal';
import Breadcrumbs from '../components/Breadcrumbs';
import Image from 'next/image';

export default function Solutions() {
  return (
    <div className="min-h-screen bg-white font-inter">
      <Head>
        <title>Solutions | Web Guardians</title>
      </Head>
      <Breadcrumbs />
      <ScrollReveal>
        <section className="py-20 px-4 bg-accent">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl font-extrabold text-center mb-12 text-white">Solutions & Industries</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
              <ScrollReveal><div className="glass p-8 rounded-2xl hover:shadow-2xl hover:scale-105 transition-base tilt-3d">
                <div className="mb-4 flex justify-center">
                  <Image 
                    src="/images/cloud-solutions-realistic.svg" 
                    alt="Enterprise Solutions"
                    width={100}
                    height={75}
                    className="rounded-lg"
                  />
                </div>
                <h2 className="font-bold text-2xl mb-3 text-accent">Enterprise Solutions</h2>
                <ul className="list-disc ml-6 text-gray-700 space-y-1 font-semibold">
                  <li>Microsoft, Salesforce, SAP, Odoo, NetSuite, ServiceNow</li>
                  <li>Custom Integrations</li>
                  <li>Business Process Automation</li>
                </ul>
              </div></ScrollReveal>
              <ScrollReveal><div className="glass p-8 rounded-2xl hover:shadow-2xl hover:scale-105 transition-base tilt-3d">
                <div className="mb-4 flex justify-center">
                  <Image 
                    src="/images/ecommerce-realistic.svg" 
                    alt="Industries Served"
                    width={100}
                    height={75}
                    className="rounded-lg"
                  />
                </div>
                <h2 className="font-bold text-2xl mb-3 text-accent">Industries Served</h2>
                <ul className="list-disc ml-6 text-gray-700 space-y-1 font-semibold">
                  <li>Banking & Financial Services</li>
                  <li>Industrial & Manufacturing</li>
                  <li>Education & eLearning</li>
                  <li>Healthcare & Life Science</li>
                  <li>Travel & Hospitality</li>
                  <li>Retail & Commerce</li>
                  <li>Energy</li>
                </ul>
              </div></ScrollReveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <ScrollReveal><div className="glass p-6 rounded-2xl hover:shadow-2xl hover:scale-105 transition-base tilt-3d text-center">
                <div className="mb-4 flex justify-center">
                  <Image 
                    src="/images/fintech-realistic.svg" 
                    alt="Financial Services"
                    width={80}
                    height={60}
                    className="rounded-lg"
                  />
                </div>
                <h3 className="font-bold text-xl mb-2 text-accent">Financial Services</h3>
                <p className="text-gray-700 font-semibold">Banking, Fintech, Payment Solutions, Trading Platforms</p>
              </div></ScrollReveal>
              <ScrollReveal><div className="glass p-6 rounded-2xl hover:shadow-2xl hover:scale-105 transition-base tilt-3d text-center">
                <div className="mb-4 flex justify-center">
                  <Image 
                    src="/images/healthcare-realistic.svg" 
                    alt="Healthcare"
                    width={80}
                    height={60}
                    className="rounded-lg"
                  />
                </div>
                <h3 className="font-bold text-xl mb-2 text-accent">Healthcare</h3>
                <p className="text-gray-700 font-semibold">Medical Systems, Telemedicine, Health Records, Analytics</p>
              </div></ScrollReveal>
              <ScrollReveal><div className="glass p-6 rounded-2xl hover:shadow-2xl hover:scale-105 transition-base tilt-3d text-center">
                <div className="mb-4 flex justify-center">
                  <Image 
                    src="/images/ecommerce-realistic.svg" 
                    alt="E-commerce"
                    width={80}
                    height={60}
                    className="rounded-lg"
                  />
                </div>
                <h3 className="font-bold text-xl mb-2 text-accent">E-commerce</h3>
                <p className="text-gray-700 font-semibold">Online Stores, Marketplaces, Payment Gateways, Inventory</p>
              </div></ScrollReveal>
            </div>

            <div className="text-center">
              <a href="/contact" className="btn-gradient px-8 py-3 rounded-full font-extrabold shadow-lg text-xl inline-block underline-animate">Contact Us for Solutions</a>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
