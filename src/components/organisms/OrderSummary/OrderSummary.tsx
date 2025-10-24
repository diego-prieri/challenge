import React, { useState } from 'react';
import { OrderSummaryProps } from '../../../types';
import { ProductCard } from '../../molecules';
import { Button, Input } from '../../atoms';
import styles from './OrderSummary.module.scss';
import Image from 'next/image';
import couponIcon from '../../../assets/images/icons/couponFilled.svg';

const OrderSummary: React.FC<OrderSummaryProps> = ({
  order,
  onApplyCoupon,
  couponLoading,
  appliedCoupon,
}) => {
  const [showCouponInput, setShowCouponInput] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState('');

  const handleApplyCoupon = async () => {
    if (!couponCode.trim() || !onApplyCoupon) return;
    
    setCouponError('');
    const result = await onApplyCoupon(couponCode);
    
    if (!result.valid) {
      setCouponError(result.message);
    } else {
      setShowCouponInput(false);
      setCouponCode('');
    }
  };
  return (
    <div className={styles.orderSummary}>      
      <div className={styles.orderSummary__products}>
        {order.items.map((item) => (
          <ProductCard
            key={item.product.id}
            product={item.product}
            quantity={item.quantity}
            showQuantity={item.quantity > 1}
          />
        ))}
      </div>
      
      <div className={styles.orderSummary__totals}>
        <div className={styles.orderSummary__totals__row}>
          <span>
            Subtotal
          </span>
          <span>
            R$ {order.subtotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </span>
        </div>
        
        <div className={styles.orderSummary__totals__row}>
          <span>
            Frete
          </span>
          <span>
            R$ {order.shipping.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </span>
        </div>
        
        {order.discount && order.discount > 0 && (
          <div className={styles.orderSummary__totals__row}>
            <span>
              Desconto
            </span>
            <span className={styles.orderSummary__totals__discount}>
              - R$ {order.discount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </span>
          </div>
        )}
        
        <div className={styles.orderSummary__totals__row}>
          <span>
            Total
          </span>
          <span>
            R$ {order.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </span>
        </div>
      </div>
      
      {onApplyCoupon && !appliedCoupon && (
        <div className={styles.orderSummary__coupon}>
          {!showCouponInput ? (
            <Button
              type="button"
              onClick={() => setShowCouponInput(true)}
              variant="outline"
              fullWidth
            >
              <Image 
                src={couponIcon} 
                alt="Cupom" 
                width={16} 
                height={16}
              />
              Adicionar cupom de desconto
            </Button>
          ) : (
            <div className={styles.orderSummary__coupon__input}>
              <Input
                label="Código do cupom"
                name="coupon"
                value={couponCode}
                onChange={setCouponCode}
                error={couponError}
                placeholder="Digite o código"
              />
              <div className={styles.orderSummary__coupon__actions}>
                <Button
                  type="button"
                  onClick={handleApplyCoupon}
                  variant="primary"
                  loading={couponLoading}
                  disabled={!couponCode.trim() || couponLoading}
                >
                  Aplicar
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    setShowCouponInput(false);
                    setCouponCode('');
                    setCouponError('');
                  }}
                  variant="ghost"
                  disabled={couponLoading}
                >
                  Cancelar
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
      
      {appliedCoupon && (
        <div className={styles.orderSummary__coupon__applied}>
          <Image 
            src={couponIcon} 
            alt="Cupom" 
            width={16} 
            height={16}
          />
          <span>Cupom aplicado: {appliedCoupon}</span>
        </div>
      )}
    </div>
  );
};

export default OrderSummary;
