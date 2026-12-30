import { business, mapSearchUrl } from './business';
import { services } from './services';

export function structuredData(site: URL, canonical: URL, title: string, description: string) {
  const organizationId = new URL('/#organization', site).href;
  const websiteId = new URL('/#website', site).href;
  const pageId = `${canonical.href}#webpage`;
  const home = canonical.pathname === '/';
  const address = business.address;
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'LocalBusiness',
      '@id': organizationId,
      name: business.name,
      alternateName: business.fullName,
      url: site.href,
      description:
        'Limpieza y desinfección especializada para la industria alimentaria, retail, HORECA y transporte de alimentos en Medellín y Bogotá.',
      logo: {
        '@type': 'ImageObject',
        url: new URL('/images/inocuar-logo-master.png', site).href,
        width: 603,
        height: 361,
      },
      image: new URL('/images/inocuar-social.jpg', site).href,
      ...(business.phone ? { telephone: `+${business.phone}` } : {}),
      address: {
        '@type': 'PostalAddress',
        streetAddress: `${address.street}, ${address.building}, oficina ${address.office}`,
        addressLocality: address.city,
        addressRegion: address.region,
        postalCode: address.postalCode,
        addressCountry: address.country,
      },
      areaServed: business.cities.map((name) => ({ '@type': 'City', name })),
      hasMap: mapSearchUrl,
      sameAs: [business.instagram, business.facebook],
      ...(home ? { hasOfferCatalog: { '@id': new URL('/#catalogo-servicios', site).href } } : {}),
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      name: business.name,
      alternateName: business.fullName,
      url: site.href,
      inLanguage: 'es-CO',
      publisher: { '@id': organizationId },
    },
    {
      '@type': home ? 'WebPage' : 'ContactPage',
      '@id': pageId,
      url: canonical.href,
      name: title,
      description,
      inLanguage: 'es-CO',
      isPartOf: { '@id': websiteId },
      about: { '@id': organizationId },
      mainEntity: { '@id': home ? new URL('/#catalogo-servicios', site).href : organizationId },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: new URL('/images/inocuar-social.jpg', site).href,
        width: 1200,
        height: 630,
      },
    },
  ];

  if (home) {
    graph.push({
      '@type': 'OfferCatalog',
      '@id': new URL('/#catalogo-servicios', site).href,
      name: 'Servicios de limpieza y desinfección industrial',
      url: new URL('/#servicios', site).href,
      itemListElement: services.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          '@id': new URL(`/#servicio-${service.id}`, site).href,
          name: service.title,
          description: service.description,
          url: new URL(`/#servicio-${service.id}`, site).href,
          provider: { '@id': organizationId },
          areaServed: business.cities.map((name) => ({ '@type': 'City', name })),
        },
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}
