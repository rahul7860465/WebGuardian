import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Web Guardians - Digital Transformation, Web Development, AI, Cloud, and more." />
        <meta property="og:title" content="Web Guardians | Digital Agency" />
        <meta property="og:description" content="Empowering Your Digital Transformation. Web, AI, Cloud, and more." />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/logo.svg" />
        <meta property="og:url" content="https://webguardians.com" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Web Guardians | Digital Agency" />
        <meta name="twitter:description" content="Empowering Your Digital Transformation. Web, AI, Cloud, and more." />
        <meta name="twitter:image" content="/logo.svg" />
        <link rel="icon" href="/logo.svg" />
        {/* Google Analytics */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
        <script dangerouslySetInnerHTML={{
          __html: `window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XXXXXXXXXX');`
        }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
