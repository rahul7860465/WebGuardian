import Link from 'next/link';
import { useRouter } from 'next/router';

export default function Breadcrumbs() {
  const router = useRouter();
  const path = router.asPath.split('?')[0];
  const segments = path.split('/').filter(Boolean);
  let href = '';
  return (
    <nav className="text-sm text-gray-500 mb-6" aria-label="Breadcrumb">
      <ol className="list-none p-0 inline-flex">
        <li className="flex items-center">
          <Link href="/" className="hover:underline text-blue-700">Home</Link>
        </li>
        {segments.map((seg, i) => {
          href += '/' + seg;
          const isLast = i === segments.length - 1;
          return (
            <li key={href} className="flex items-center">
              <span className="mx-2">/</span>
              {isLast ? (
                <span className="text-blue-900 font-semibold">{decodeURIComponent(seg.charAt(0).toUpperCase() + seg.slice(1))}</span>
              ) : (
                <Link href={href} className="hover:underline text-blue-700">{decodeURIComponent(seg.charAt(0).toUpperCase() + seg.slice(1))}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
