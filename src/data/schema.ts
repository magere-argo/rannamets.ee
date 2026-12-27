/* Structured data for search engines and AI assistants. */
const SITE = 'https://rannamets.ee';

const person = {
  '@type': 'Person',
  '@id': `${SITE}/#argo`,
  name: 'Argo Rannamets',
  jobTitle: 'Senior Advisor to CEOs and Owners',
  description:
    'Independent advisor to CEOs and owners through his own company Magere OÜ since 2019 and full time since November 2025. Former CFO of Enefit Green, Ekspress Grupp and Saku Õlletehas.',
  url: `${SITE}/about/`,
  worksFor: { '@id': `${SITE}/#magere` },
  knowsAbout: ['Strategy', 'Strategy execution', 'Ambition', 'Culture', 'Decentralization'],
  knowsLanguage: ['en', 'et'],
  sameAs: ['https://www.linkedin.com/in/argorannamets'],
};

const organization = {
  '@type': 'Organization',
  '@id': `${SITE}/#magere`,
  name: 'Magere OÜ',
  url: `${SITE}/`,
};

const website = {
  '@type': 'WebSite',
  '@id': `${SITE}/#website`,
  name: 'Argo Rannamets',
  url: `${SITE}/`,
  inLanguage: ['en', 'et'],
  publisher: { '@id': `${SITE}/#magere` },
};

const graph = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes });

export const siteSchema = () => graph(person, organization, website);

export function serviceSchema(page: any, pathname: string) {
  const s = page.service;
  return graph(
    {
      '@type': 'Service',
      '@id': `${SITE}${pathname}#service`,
      name: s.name,
      ...(s.alternateName && { alternateName: s.alternateName }),
      serviceType: s.serviceType,
      description: page.description,
      url: `${SITE}${pathname}`,
      provider: [{ '@id': `${SITE}/#argo` }, { '@id': `${SITE}/#magere` }],
      ...(s.place && {
        availableChannel: [
          { '@type': 'ServiceChannel', name: 'In person', serviceLocation: { '@type': 'Place', name: s.place } },
          { '@type': 'ServiceChannel', name: 'Video' },
        ],
      }),
    },
    person,
    organization,
  );
}
