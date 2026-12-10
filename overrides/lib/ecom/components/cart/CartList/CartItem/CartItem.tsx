'use client';

import React from 'react';
import Link from 'next/link';
import { getProductImage } from '@/ecom/utils/product-utils/productImage';
import styles from './CartItem.module.scss';
import { useIsMobile } from '@/ecom/utils/hook/useResponsive';
import type { CartItem as CartItemType } from '@/ecom/types/cart';
import { Button, Image } from '@/ui/components';
import { removeCartItemThunk } from '@/ecom/store/cart/cart-thunk';
import { useAppDispatch, useAppSelector } from '@/ecom/store/hooks';
import { ProductPrice } from '@/ecom/components/product';
import { TrashIcon } from '@/ui/icons';
import OutOfStockBadge from '@/ecom/components/product/OutOfStockBadge/OutOfStockBadge';
import { findCategoryChildrenByName } from '@/ecom/utils/categoryUtils';
import { getProductPath } from '@/ecom/utils/pathUtils';
import type { ProductImage } from '@/ecom/types/product';

// `onEditItem` is the edit pencil of the store's cart (a product with options): a course has no options, so it is not used here
interface Props {
  item: CartItemType;
  forceMobileView?: boolean;
  // eslint-disable-next-line react/no-unused-prop-types
  onEditItem?: (item: CartItemType) => void;
  // The picture to show instead of the product's
  image?: ProductImage;
}

export function CartItem({ item, forceMobileView, image: imageOverride }: Props) {
  const dispatch = useAppDispatch();
  const isMobile = forceMobileView || useIsMobile();
  const isCompactView = isMobile || forceMobileView;
  const href = getProductPath(item.product.urlKey);
  const image = imageOverride ?? getProductImage(item);
  const categories = item.product.categories || [];
  const allCategories = useAppSelector((state) => state.layout.categories);

  const coursesGroupChildren = React.useMemo(
    () => findCategoryChildrenByName(allCategories.data, 'Courses Group') ?? [],
    [allCategories.data],
  );

  const categoryBadgeText = React.useMemo(() => {
    if (!categories?.length) return '';

    const idSet = new Set(coursesGroupChildren.map((c) => c.id));
    const nameSet = new Set(coursesGroupChildren.map((c) => c.name?.toLowerCase()));

    const result = categories
      .filter(
        (c: { id: string; name: string; }) => c
                    && ((c.id && idSet.has(c.id)) || nameSet.has(c.name?.toLowerCase())),
      )
      .map((c) => c.name);

    return (result.length ? result : categories.map((c) => c.name)).join(', ');
  }, [categories, coursesGroupChildren]);

  const renderImage = () => (
    <div className={styles.imageWrapper}>
      <Link href={href}>
        {image && <Image src={image.url} alt={image.alt} />}
      </Link>
    </div>
  );

  const renderRemoveButton = (showLabel = false) => (
    <Button
      type="button"
      variant="clear"
      className={styles.removeBtn}
      onClick={() => dispatch(removeCartItemThunk(item.cartItemId))}
    >
      <TrashIcon />
      {showLabel && <span>REMOVE</span>}
    </Button>
  );

  const renderNameAndConfigOptions = () => (
    <div className={styles.details}>
      <p className={styles.category}>{categoryBadgeText}</p>
      <div className={styles.nameRow}>
        <Link href={href}>{item.product.name}</Link>
        {!item.product.isInStock && <OutOfStockBadge className={styles.outOfStock} />}
      </div>
    </div>
  );

  const renderCompactNameAndTrash = () => (
    <div className={styles.titleRow}>
      {renderNameAndConfigOptions()}
      {renderRemoveButton(false)}
    </div>
  );

  const renderDesktopView = () => (
    <div className={styles.cartItem}>
      {renderImage()}
      <div className={styles.productDetails}>
        <div className={styles.textAndTotalPrice}>
          {renderNameAndConfigOptions()}
          <ProductPrice cartItem={item} className={styles.priceBlock} />
        </div>
        <div className={styles.quantityAndRemoveButton}>
          {renderRemoveButton(false)}
        </div>
      </div>
    </div>
  );

  const renderCompactView = () => (
    <div className={styles.cartItemCompact}>
      {renderImage()}
      <div className="w-[100%]">
        <div className={styles.titlePriceRow}>
          {renderCompactNameAndTrash()}
          <ProductPrice cartItem={item} className={styles.priceBlock} showRegularPrice={false} />
        </div>
      </div>
    </div>
  );

  return (
    <div className={styles.cartItemContainer}>
      {isCompactView ? renderCompactView() : renderDesktopView()}
    </div>
  );
}
