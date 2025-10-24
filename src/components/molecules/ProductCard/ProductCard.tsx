import React from 'react';
import Image from 'next/image';
import { ProductCardProps } from '../../../types';
import styles from './ProductCard.module.scss';

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  quantity = 1,
  showQuantity = false,
}) => {
  return (
    <div className={styles.productCard}>
      <div className={styles.productCard__image}>
        <Image
          src={product.image}
          alt={product.name}
          width={60}
          height={60}
          className={styles.productCard__image__img}
        />
      </div>
      <h4 className={styles.productCard__name}>{product.name}</h4>
      <div className={styles.productCard__price}>
        <span className={styles.productCard__price__value}>
          R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
        </span>
      </div>
    </div>
  );
};

export default ProductCard;
