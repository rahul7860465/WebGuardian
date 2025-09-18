import Head from 'next/head';
import Link from 'next/link';
import ScrollReveal from '../../components/ScrollReveal';
import Breadcrumbs from '../../components/Breadcrumbs';
import Image from 'next/image';

const posts = [
  {
    slug: 'ai-transforming-business',
    title: 'How AI is Transforming Business in 2025',
    excerpt: 'Discover the latest trends in AI and how businesses are leveraging automation for growth.',
    image: '/images/blog-ai-realistic.svg'
  },
  {
    slug: 'cloud-migration-best-practices',
    title: 'Cloud Migration: Best Practices',
    excerpt: 'A step-by-step guide to migrating your business to the cloud securely and efficiently.',
    image: '/images/blog-tech-realistic.svg'
  }
];

export default function Blog() {
  return (
    <div className="min-h-screen bg-deep font-inter">
      <Head>
        <title>Blog | Web Guardians</title>
      </Head>
      <Breadcrumbs />
      <ScrollReveal>
        <section className="py-20 px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl font-extrabold text-center mb-12 text-white">Insights & News</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {posts.map(post => (
              <ScrollReveal key={post.slug}>
                <div className="glass p-8 rounded-2xl hover:shadow-2xl hover:scale-105 transition-base tilt-3d">
                  <div className="mb-4">
                    <Image 
                      src={post.image} 
                      alt={post.title}
                      width={400}
                      height={250}
                      className="rounded-lg w-full"
                    />
                  </div>
                  <h2 className="font-bold text-2xl mb-2 text-accent">{post.title}</h2>
                  <p className="mb-4 text-gray-700 font-semibold">{post.excerpt}</p>
                  <Link href={`/blog/${post.slug}`} className="btn-gradient px-4 py-2 rounded-full font-bold shadow-lg text-lg inline-block underline-animate">Read More</Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
