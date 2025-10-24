import React from 'react';
import { FormSectionProps } from '../../../types';
import styles from './FormSection.module.scss';

const FormSection: React.FC<FormSectionProps> = ({
  title,
  children,
  className = '',
}) => {
  const sectionClasses = [
    styles.formSection,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section className={sectionClasses}>
      <h2 className={styles.formSection__title}>{title}</h2>
      <div className={styles.formSection__content}>
        {children}
      </div>
    </section>
  );
};

export default FormSection;
