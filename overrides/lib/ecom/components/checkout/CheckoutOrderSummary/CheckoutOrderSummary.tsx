'use client';

import React from 'react';
import { CheckCircle2, Clock } from 'lucide-react';
import { useAppSelector } from '@/ecom/store/hooks';
import { getCartItemDisplayPrice, getDisplayPrice } from '@/ecom/utils/price';
import styles from './CheckoutOrderSummary.module.scss';
import { Typography } from '@/ui/components';
import { getProductListPath } from '@/ecom/utils/pathUtils';
import { ApplyCoupon } from '@/ecom/components/cart';

export function CheckoutOrderSummary() {
  const {
    cartItems, subtotal, discount, tax: cartTax, total,
  } = useAppSelector((state) => state.cart);

  const hasSubtotalToShow = subtotal !== total;
  const finalAmount = total;
  const formattedFinal = getDisplayPrice(finalAmount);

  const renderEmptyCartSection = () => (
    <div className={styles.emptyCart}>
      <p>
        {'Cart is empty. '}
        <a href={getProductListPath()} className={styles.browseLink}>
          Browse courses
        </a>
      </p>
    </div>
  );

  const renderDiscountSection = () => (
    discount ? (
      <div className={styles.taxRow}>
        <span className={styles.rowLabel}>Discount</span>
        <span className={styles.rowValue}>{getDisplayPrice(Math.abs(discount), undefined, true)}</span>
      </div>
    ) : null
  );

  const renderTaxSection = () => (
    cartTax.appliedTaxes.map((tax) => (
      <div key={tax.key} className={styles.taxRow}>
        <span className={styles.rowLabel}>{tax.label}</span>
        <span className={styles.rowValue}>{getDisplayPrice(tax.value ?? 0)}</span>
      </div>
    ))
  );

  const renderCartSection = () => (
    <>
      <div className={styles.itemsList}>
        {cartItems.map((item) => (
          <div key={item.cartItemId} className={styles.courseRow}>
            <span className={styles.courseTitle}>{item.product.name}</span>
            <span className={styles.coursePrice}>{getCartItemDisplayPrice(item)}</span>
          </div>
        ))}
      </div>

      {/* The subtotal is shown only when the total differs from it (a discount, or a tax added on top) */}
      {hasSubtotalToShow && (
        <div className={styles.subtotalRow}>
          <span className={styles.rowLabel}>Subtotal</span>
          <span className={styles.rowValue}>{getDisplayPrice(subtotal)}</span>
        </div>
      )}
      {/* A tax that is already in the prices is not shown: the total is what the customer pays */}
      {!cartTax.included && cartTax.appliedTaxes.length > 0 && renderTaxSection()}
      {renderDiscountSection()}
    </>
  );

  const renderBenefits = () => (
    <div className={styles.benefits}>
      <h3 className={styles.benefitsTitle}>What You Get</h3>
      <ul className={styles.benefitsList}>
        <li className={styles.benefitItem}>
          <CheckCircle2 className={styles.checkIcon} />
          <span>Lifetime access to all course materials</span>
        </li>
        <li className={styles.benefitItem}>
          <CheckCircle2 className={styles.checkIcon} />
          <span>Downloadable PDF course materials</span>
        </li>
        <li className={styles.benefitItem}>
          <CheckCircle2 className={styles.checkIcon} />
          <span>Mobile and desktop access</span>
        </li>
      </ul>
    </div>
  );

  const renderDeliveryInfo = () => (
    <div className={styles.deliveryInfo}>
      <Clock className={styles.clockIcon} />
      <div className={styles.deliveryText}>
        <p className={styles.deliveryTitle}>Instant Access</p>
        <p className={styles.deliveryDesc}>Get access immediately after purchase</p>
      </div>
    </div>
  );

  return (
    <div>
      <div className={styles.orderSummaryCard}>
        <Typography variant="h2" className={styles.title}>Order Summary</Typography>
        <div className={styles.itemsSection}>{cartItems.length === 0 ? renderEmptyCartSection() : renderCartSection()}</div>
        {cartItems.length > 0 && <div className={styles.coupon}><ApplyCoupon /></div>}
        <div className={styles.totalRow}>
          <span className={styles.totalLabel}>Total</span>
          <span className={styles.totalAmount}>{formattedFinal}</span>
        </div>
        {renderBenefits()}
        {renderDeliveryInfo()}
      </div>
    </div>
  );
}
