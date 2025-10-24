import React from 'react';
import Head from 'next/head';
import styles from './CheckoutTemplate.module.scss';
import CheckoutHeader from '../../organisms/CheckoutHeader';
import Breadcrumb from '../../molecules/Breadcrumb';

interface CheckoutTemplateProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
}

const CheckoutTemplate: React.FC<CheckoutTemplateProps> = ({
  children,
  title = 'Checkout - Inspire',
  description = 'Finalize sua compra de forma segura',
}) => {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        
        {/* Open Graph */}
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebPage',
              name: title,
              description: description,
            }),
          }}
        />
      </Head>
      
      <div className={styles.checkoutTemplate}>
        <a href="#main-content" className={styles.checkoutTemplate__skipLink}>
          Pular para o conteúdo principal
        </a>
        
        <CheckoutHeader />
        
        
        <main id="main-content" className={styles.checkoutTemplate__main}>
          <Breadcrumb 
            items={[
              { label: 'Entrega', href: '#', isActive: false },
              { label: 'Pagamento', isActive: true }
            ]} 
          />
          <div className={styles.checkoutTemplate__container}>
            {children}
          </div>
        </main>
      </div>
    </>
  );
};

export default CheckoutTemplate;
