import React from 'react';
import Image from 'next/image';
import styles from './Breadcrumb.module.scss';
import angleRightIcon from '../../../assets/images/icons/angleRight.svg'; 

interface BreadcrumbItem {
  label: string;
  href?: string;
  isActive?: boolean;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  separator?: React.ReactNode;
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items, separator = <Image src={angleRightIcon} alt="angle right" className={styles.breadcrumb__separator} /> }) => {
  return (
    <nav className={styles.breadcrumb} aria-label="Breadcrumb">
      <div className={styles.breadcrumb__container}>
        <ol className={styles.breadcrumb__list}>
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            const isPrevious = !item.isActive && !isLast;
            
            return (
              <li key={index} className={styles.breadcrumb__item}>
                {item.href && !item.isActive ? (
                  <a
                    href={item.href}
                    className={`${styles.breadcrumb__link} ${
                      isPrevious ? styles['breadcrumb__link--previous'] : ''
                    }`}
                    aria-current={item.isActive ? 'page' : undefined}
                  >
                    {item.label}
                  </a>
                ) : (
                  <span
                    className={`${styles.breadcrumb__link} ${
                      item.isActive ? styles['breadcrumb__link--active'] : ''
                    }`}
                    aria-current={item.isActive ? 'page' : undefined}
                  >
                    {item.label}
                  </span>
                )}
                {!isLast && (
                  <span className={styles.breadcrumb__separator} aria-hidden="true">
                    {separator}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
};

export default Breadcrumb;

