import Head from 'next/head';
import ScrollReveal from '../components/ScrollReveal';
import Breadcrumbs from '../components/Breadcrumbs';
import Image from 'next/image';

const industries = [
  {
    id: 'banking-financial',
    title: 'Banking & Financial Services',
    image: '/images/banking-financial.svg',
    description: 'Digital banking solutions, fintech platforms, and financial analytics'
  },
  {
    id: 'industrial-manufacturing',
    title: 'Industrial & Manufacturing',
    image: '/images/industrial-manufacturing.svg',
    description: 'Manufacturing automation, industrial IoT, and supply chain optimization'
  },
  {
    id: 'logistics-transportation',
    title: 'Logistics & Transportation',
    image: '/images/logistics-transportation.svg',
    description: 'Fleet management, route optimization, and logistics automation'
  },
  {
    id: 'education-learning',
    title: 'Education & Learning',
    image: '/images/education-learning.svg',
    description: 'E-learning platforms, educational technology, and learning management systems'
  },
  {
    id: 'software-hitech',
    title: 'Software & Hi-Tech',
    image: '/images/software-hitech.svg',
    description: 'Software development, technology consulting, and digital transformation'
  },
  {
    id: 'healthcare-life',
    title: 'Healthcare & Life Science',
    image: '/images/healthcare-realistic.svg',
    description: 'Medical software, telemedicine, and healthcare data management'
  },
  {
    id: 'travel-hospitality',
    title: 'Travel & Hospitality',
    image: '/images/travel-hospitality.svg',
    description: 'Booking platforms, hospitality management, and travel technology'
  },
  {
    id: 'retail-commerce',
    title: 'Retail & Commerce',
    image: '/images/ecommerce-realistic.svg',
    description: 'E-commerce solutions, retail analytics, and omnichannel platforms'
  },
  {
    id: 'media-entertainment',
    title: 'Media & Entertainment',
    image: '/images/media-entertainment.svg',
    description: 'Content management, streaming platforms, and digital media solutions'
  },
  {
    id: 'real-estate',
    title: 'Real Estate',
    image: '/images/real-estate.svg',
    description: 'Property management, real estate platforms, and virtual tours'
  },
  {
    id: 'energy',
    title: 'Energy',
    image: '/images/energy.svg',
    description: 'Energy management, smart grids, and renewable energy solutions'
  },
  {
    id: 'consulting',
    title: 'Consulting',
    image: '/images/consulting.svg',
    description: 'Business consulting, digital strategy, and process optimization'
  }
];

export default function Industries() {
  return (
    <div className="min-h-screen bg-white font-inter">
      <Head>
        <title>Industries | Web Guardians</title>
        <meta name="description" content="Web Guardians serves diverse industries with cutting-edge technology solutions including banking, healthcare, manufacturing, and more." />
      </Head>
      
      {/* Hero Section */}
      <section className="relative py-24 px-4 bg-gradient-to-br from-primary to-secondary text-white overflow-hidden">
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <h1 className="text-5xl lg:text-6xl font-extrabold mb-6">
            OUR INDUSTRIES
          </h1>
          <div className="w-24 h-1 bg-accent mx-auto mb-8"></div>
          <p className="text-xl text-gray-200 leading-relaxed max-w-4xl mx-auto">
            Accelerating innovation and developing competitive edge across industries worldwide. 
            Get the best IT solutions and development capabilities to achieve targeted revenue.
          </p>
        </div>
      </section>

      <Breadcrumbs />
      
      <ScrollReveal>
        {/* Industries Grid */}
        <section className="py-20 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {industries.map((industry, index) => (
                <ScrollReveal key={industry.id}>
                  <div className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                    <div className="relative h-48 bg-gray-800">
                      <Image 
                        src={industry.image} 
                        alt={industry.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <h3 className="text-white font-bold text-lg mb-2">
                          {industry.title}
                        </h3>
                        <p className="text-gray-200 text-sm leading-relaxed">
                          {industry.description}
                        </p>
                      </div>
                    </div>
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-accent bg-opacity-0 group-hover:bg-opacity-90 transition-all duration-300 flex items-center justify-center">
                      <div className="text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <h3 className="text-white font-bold text-xl mb-3">
                          {industry.title}
                        </h3>
                        <p className="text-white text-sm mb-4 px-4">
                          {industry.description}
                        </p>
                        <button className="bg-white text-primary px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                          Learn More
                        </button>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* CTA Section */}
      <ScrollReveal>
        <section className="py-16 px-4 bg-accent">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-extrabold text-white mb-6">
              Ready to Transform Your Industry?
            </h2>
            <p className="text-xl text-blue-200 mb-8 font-semibold">
              Let's discuss how our industry-specific solutions can drive your business forward.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="bg-white text-primary px-8 py-4 rounded-full font-bold shadow-lg hover:bg-gray-100 transition-colors">
                Get Started Today
              </a>
              <a href="/solutions" className="border-2 border-white text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-primary transition-colors">
                View Our Solutions
              </a>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
