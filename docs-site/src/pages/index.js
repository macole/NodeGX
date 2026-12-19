import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import Translate, { translate } from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

function cards() {
  return [
    {
      title: translate({
        id: 'homepage.card.gettingStarted.title',
        message: 'Getting started'
      }),
      description: translate({
        id: 'homepage.card.gettingStarted.description',
        message: 'Build a real, working two-page app with data, in the editor, in one sitting.'
      }),
      to: '/docs/getting-started'
    },
    {
      title: translate({
        id: 'homepage.card.bubble.title',
        message: 'Coming from Bubble'
      }),
      description: translate({
        id: 'homepage.card.bubble.description',
        message:
          'A phrasebook of Bubble operators and what each one is in NodeGX — including the ones with no equivalent.'
      }),
      to: '/docs/coming-from-bubble'
    },
    {
      title: translate({
        id: 'homepage.card.concepts.title',
        message: 'Concepts'
      }),
      description: translate({
        id: 'homepage.card.concepts.description',
        message:
          'The small set of ideas everything else assumes you already have — node, port, wire, and the signal/value split.'
      }),
      to: '/docs/concepts'
    },
    {
      title: translate({
        id: 'homepage.card.nodes.title',
        message: 'Node reference'
      }),
      description: translate({
        id: 'homepage.card.nodes.description',
        message: 'Every node in the picker: ports, defaults, behaviour, generated from the same catalog the editor reads.'
      }),
      to: '/docs/nodes'
    },
    {
      title: translate({
        id: 'homepage.card.troubleshooting.title',
        message: 'Troubleshooting'
      }),
      description: translate({
        id: 'homepage.card.troubleshooting.description',
        message: 'Known issues, harvested from real reports rather than guessed at.'
      }),
      to: '/docs/troubleshooting'
    }
  ];
}

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  const homepageCards = cards();
  return (
    <Layout title={siteConfig.title} description={siteConfig.tagline}>
      <header style={{ padding: '4rem 0 2rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem' }}>{siteConfig.title}</h1>
        <p style={{ fontSize: '1.2rem', opacity: 0.8 }}>
          <Translate id="homepage.tagline" description="The homepage tagline under the NodeGX title">
            Documentation for the low-code editor
          </Translate>
        </p>
      </header>
      <main>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1.5rem',
            maxWidth: '960px',
            margin: '0 auto',
            padding: '0 2rem 4rem'
          }}
        >
          {homepageCards.map((card) => (
            <Link
              key={card.to}
              to={card.to}
              style={{
                display: 'block',
                padding: '1.5rem',
                borderRadius: '12px',
                border: '1px solid var(--ifm-color-emphasis-300)',
                color: 'inherit',
                textDecoration: 'none'
              }}
            >
              <h3 style={{ marginBottom: '0.5rem' }}>{card.title}</h3>
              <p style={{ margin: 0, opacity: 0.8 }}>{card.description}</p>
            </Link>
          ))}
        </div>
      </main>
    </Layout>
  );
}
