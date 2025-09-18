import Head from 'next/head';
import { useState } from 'react';
import ScrollReveal from '../components/ScrollReveal';
import Breadcrumbs from '../components/Breadcrumbs';
import Image from 'next/image';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  // Deliver submissions to Outlook inbox via FormSubmit (no backend needed)
  const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/A2Zautomation@outlook.com';

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;

    const formData = new FormData(form);
    formData.append('_subject', 'New message from Web Guardians contact form');
    formData.append('_template', 'table');
    formData.append('_captcha', 'false');

    try {
      await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        body: formData,
      });
      setSubmitted(true);
      form.reset();
    } catch (err) {
      console.error('Contact form submission failed', err);
      alert('Sorry, there was a problem sending your message. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-accent font-inter">
      <Head>
        <title>Contact | Web Guardians</title>
      </Head>
      <Breadcrumbs />
      <ScrollReveal>
        <section className="py-20 px-4 max-w-6xl mx-auto">
          <h1 className="text-4xl font-extrabold text-center mb-10 text-white">Contact Us</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
            <div className="flex justify-center order-2 lg:order-1">
              <div className="w-full max-w-md">
                <Image 
                  src="/images/contact-realistic.svg" 
                  alt="Contact Web Guardians"
                  width={400}
                  height={300}
                  className="rounded-lg shadow-2xl"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="glass p-8 rounded-2xl">
                <h2 className="text-2xl font-bold mb-4 text-accent">Get in Touch</h2>
                <div className="space-y-4 text-gray-700 font-semibold">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                      </svg>
                    </div>
                    <span>A2Zautomation@outlook.com</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                      </svg>
                    </div>
                    <span>+91 9643236258</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <span>India</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {submitted ? (
            <div className="bg-green-100 text-green-800 p-8 rounded-2xl text-center font-semibold shadow-lg animate-fadein">
              Thank you for reaching out! We will get back to you soon.
            </div>
          ) : (
            <ScrollReveal><form className="glass p-8 rounded-2xl space-y-6 hover:shadow-2xl hover:scale-105 transition-base tilt-3d" onSubmit={handleSubmit}>
              <input type="hidden" name="_next" value="/contact" />
              <input type="text" name="_honey" style={{ display: 'none' }} tabIndex="-1" autoComplete="off" />
              <div>
                <label className="block mb-2 font-semibold text-accent">Name</label>
                <input name="name" type="text" className="w-full border border-gray-300 rounded px-3 py-2" required />
              </div>
              <div>
                <label className="block mb-2 font-semibold text-accent">Email</label>
                <input name="email" type="email" className="w-full border border-gray-300 rounded px-3 py-2" required />
              </div>
              <div>
                <label className="block mb-2 font-semibold text-accent">Message</label>
                <textarea name="message" className="w-full border border-gray-300 rounded px-3 py-2" rows="5" required></textarea>
              </div>
              <button type="submit" className="btn-gradient w-full py-3 rounded font-extrabold transition-base text-xl">Send Message</button>
            </form></ScrollReveal>
          )}
        </section>
      </ScrollReveal>
    </div>
  );
}
