import Head from 'next/head';
import Link from 'next/link';

export default function Blog() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Head>
        <title>Blog | Web Guardians</title>
      </Head>
      <section className="py-16 px-4 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-10">Insights & News</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="font-bold text-2xl mb-2">How AI is Transforming Business in 2025</h2>
            <p className="mb-4 text-gray-700">Discover the latest trends in AI and how businesses are leveraging automation for growth.</p>
            <Link href="/blog/ai-transforming-business" className="text-blue-700 font-semibold underline">Read More</Link>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="font-bold text-2xl mb-2">Cloud Migration: Best Practices</h2>
            <p className="mb-4 text-gray-700">A step-by-step guide to migrating your business to the cloud securely and efficiently.</p>
            <Link href="/blog/cloud-migration-best-practices" className="text-blue-700 font-semibold underline">Read More</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
