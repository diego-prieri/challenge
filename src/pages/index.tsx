import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

const HomePage: React.FC = () => {
  return (
    <>
      <Head>
        <title>Inspire - Checkout Page</title>
        <meta name="description" content="Inspire checkout page demonstration" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      <div className="home-page">
        <div className="container">
          <header style={{ padding: '2rem 0', textAlign: 'center' }}>
            <h1 style={{ color: '#2196F3', marginBottom: '1rem' }}>
              <span style={{ color: '#1976D2' }}>X</span> Inspire
            </h1>
            <p style={{ color: '#757575', fontSize: '1.125rem', marginBottom: '2rem' }}>
              Checkout page demonstration
            </p>
            <Link 
              href="/checkout"
              style={{
                display: 'inline-block',
                backgroundColor: '#2196F3',
                color: 'white',
                padding: '1rem 2rem',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: '600',
                fontSize: '1rem',
                transition: 'background-color 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#1976D2';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#2196F3';
              }}
            >
              View Checkout Page
            </Link>
          </header>
          
          <main style={{ padding: '2rem 0' }}>
            <div style={{ 
              backgroundColor: 'white', 
              padding: '2rem', 
              borderRadius: '12px',
              border: '1px solid #E0E0E0',
              marginBottom: '2rem'
            }}>
              <h2 style={{ marginBottom: '1rem', color: '#212121' }}>
                Implemented Features
              </h2>
              <ul style={{ color: '#757575', lineHeight: '1.6' }}>
                <li>✅ Mobile-first responsive design</li>
                <li>✅ Reusable atomic components</li>
                <li>✅ Atomic Design architecture</li>
                <li>✅ Design tokens for colors, typography and spacing</li>
                <li>✅ WCAG 2.1 AA accessibility</li>
                <li>✅ TypeScript for strict typing</li>
                <li>✅ Sass for modular styles</li>
                <li>✅ Form validation</li>
                <li>✅ Error and success states</li>
                <li>✅ Keyboard navigation</li>
                <li>✅ SEO optimized</li>
              </ul>
            </div>
            
            <div style={{ 
              backgroundColor: 'white', 
              padding: '2rem', 
              borderRadius: '12px',
              border: '1px solid #E0E0E0'
            }}>
              <h2 style={{ marginBottom: '1rem', color: '#212121' }}>
                Technologies Used
              </h2>
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
                gap: '1rem',
                color: '#757575'
              }}>
                <div>
                  <strong>Frontend:</strong>
                  <ul style={{ marginTop: '0.5rem' }}>
                    <li>Next.js 14</li>
                    <li>React 18</li>
                    <li>TypeScript</li>
                    <li>Sass</li>
                  </ul>
                </div>
                <div>
                  <strong>Testing:</strong>
                  <ul style={{ marginTop: '0.5rem' }}>
                    <li>Jest</li>
                    <li>React Testing Library</li>
                    <li>Storybook</li>
                  </ul>
                </div>
                <div>
                  <strong>Tools:</strong>
                  <ul style={{ marginTop: '0.5rem' }}>
                    <li>ESLint</li>
                    <li>Prettier</li>
                    <li>Git</li>
                  </ul>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default HomePage;
