import Head from 'next/head';
import { useRouter } from 'next/router';
import { marked } from 'marked';
import Link from 'next/link';
import ScrollReveal from '../../components/ScrollReveal';
import Breadcrumbs from '../../components/Breadcrumbs';
import Image from 'next/image';

const posts = {
  'ai-transforming-business': {
    title: 'How AI is Transforming Business in 2025',
    content: `# How AI is Transforming Business in 2025\n\nArtificial Intelligence is revolutionizing industries by:\n\n- Automating processes\n- Enhancing decision-making\n- Driving innovation\n\n**Businesses leveraging AI are seeing significant growth and efficiency gains.**`,
    image: '/images/blog-ai-realistic.svg'
  },
  'cloud-migration-best-practices': {
    title: 'Cloud Migration: Best Practices',
    content: `# Cloud Migration: Best Practices\n\nMigrating to the cloud requires careful planning, security considerations, and a clear strategy.\n\n## Best Practices\n\n1. Assess your current infrastructure\n2. Plan your migration\n3. Ensure security\n4. Test and optimize\n\n*Learn the best practices to ensure a smooth and secure transition for your business.*`,
    image: '/images/blog-tech-realistic.svg'
  }
};

export default function BlogPost() {
  const router = useRouter();
  const { slug } = router.query;
  const post = posts[slug];

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-deep font-inter">
        <h1 className="text-3xl font-bold mb-4 text-white">Post Not Found</h1>
        <Link href="/blog" className="btn-gradient px-4 py-2 rounded-full font-bold shadow-lg text-lg inline-block underline-animate">Back to Blog</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-accent font-inter">
      <Head>
        <title>{post.title} | Web Guardians Blog</title>
      </Head>
      <Breadcrumbs />
      <ScrollReveal>
        <section className="py-20 px-4 max-w-4xl mx-auto">
          <Link href="/blog" className="btn-gradient px-4 py-2 rounded-full font-bold shadow-lg text-lg inline-block underline-animate mb-6">← Back to Blog</Link>
          
          <ScrollReveal>
            <div className="mb-8">
              <Image 
                src={post.image} 
                alt={post.title}
                width={800}
                height={400}
                className="rounded-lg w-full shadow-2xl"
              />
            </div>
          </ScrollReveal>
          
          <ScrollReveal>
            <article className="prose prose-blue max-w-none glass p-8 rounded-2xl hover:shadow-2xl hover:scale-105 transition-base tilt-3d">
              <div dangerouslySetInnerHTML={{ __html: marked(post.content) }} />
            </article>
          </ScrollReveal>
        </section>
      </ScrollReveal>
    </div>
  );
}
