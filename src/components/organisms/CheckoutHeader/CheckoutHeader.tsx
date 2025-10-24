import React from 'react';
import Image from 'next/image';
import styles from './CheckoutHeader.module.scss';
import logoImage from '../../../assets/images/logo.svg';
import securityBadgeImage from '../../../assets/images/badge.svg'; 

const CheckoutHeader: React.FC = () => {
  return (
    <header className={styles.checkoutHeader}>
      <div className={styles.checkoutHeader__container}>
        <a href="/" className={styles.checkoutHeader__logo}>
          <Image src={logoImage} alt="inspire" />
        </a>
        
        <div className={styles.checkoutHeader__securityBadge}>
          <Image src={securityBadgeImage} alt="security badge" className={styles.checkoutHeader__securityBadge__icon} />
          <div className={styles.checkoutHeader__securityBadge__text}>
            <span className={styles.checkoutHeader__securityBadge__text__primary}>
              COMPRA SEGURA
            </span>
            <span className={styles.checkoutHeader__securityBadge__text__secondary}>
              100% PROTEGIDO
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default CheckoutHeader;
