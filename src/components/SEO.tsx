import { useLocation } from 'react-router-dom';
import { useLayoutEffect } from 'react';
import { SITE_URL, GITHUB_URL, LINKEDIN_URL, buildCanonicalUrl, buildPageTitle } from '../lib/site';

const author = SITE_URL + '/#person';
const identity = [
  { '@type': 'Person', '@id': author, name: 'Elijah De Los Santos',
    jobTitle: 'Full-stack developer', url: SITE_URL + '/', sameAs: [GITHUB_URL, LINKEDIN_URL] },
  { '@type': 'WebSite', '@id': SITE_URL + '/#website', url: SITE_URL + '/',
    name: 'Elijah De Los Santos', publisher: { '@id': author } },
];

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  type?: 'website' | 'article';
  noIndex?: boolean;
}

const defaultSEO = {
  title: buildPageTitle(),
  description: 'Independent full-stack developer delivering production web, commerce, rewards, automotive, and business systems for clients.',
  image: '/assets/elijah-de-los-santos.png',
  type: 'website' as const,
};

export function SEO(props: SEOProps) {
  // Keep the built head intact until React has committed its replacement.
  useLayoutEffect(() => {
    document.head.querySelectorAll("[data-route-meta]").forEach(node => node.remove());
  }, []);
  return <PageHead {...props} pathname={useLocation().pathname}/>;
}

export function PageHead({ title, description, image, type, noIndex,pathname }: SEOProps & {pathname:string}) {
  const fullTitle = title ? buildPageTitle(title) : defaultSEO.title;
  const metaDescription = description || defaultSEO.description;
  const metaImage = image || defaultSEO.image;
  const metaType = type || defaultSEO.type;
  const url = buildCanonicalUrl(pathname);
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [...identity, {
      '@type': pathname === '/contact' ? 'ContactPage' : pathname === '/about' ? 'AboutPage' :
        pathname === '/projects' ? 'CollectionPage' : 'WebPage',
      '@id': url + '#page', url, name: fullTitle, description: metaDescription,
      isPartOf: { '@id': SITE_URL + '/#website' }, author: { '@id': author },
    }],
  };
  const imageUrl = metaImage.startsWith('http')
    ? metaImage
    : `${SITE_URL}${metaImage.startsWith('/') ? metaImage : `/${metaImage}`}`;

  return (
    <>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={metaDescription} />
      <meta
        name="robots"
        content={noIndex ? "noindex, nofollow" : "index, follow"}
      />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={metaType} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:site_name" content="Elijah De Los Santos" />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={url} />
      <meta property="twitter:title" content={fullTitle} />
      <meta property="twitter:description" content={metaDescription} />
      <meta property="twitter:image" content={imageUrl} />

      {/* Canonical URL */}
      <link rel="canonical" href={url} />
      {!noIndex && <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
      }} />}
    </>
  );
}
