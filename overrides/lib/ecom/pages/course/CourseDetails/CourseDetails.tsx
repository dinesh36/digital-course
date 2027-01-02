'use client';

import React, { useEffect, useState } from 'react';
import { notFound, useParams } from 'next/navigation';
import styles from './CourseDetails.module.scss';
import { useAppDispatch, useAppSelector } from '@/ecom/store/hooks';
import { getProductAttributesFromQuery } from '@/ecom/utils';
import { trackPixelEvent } from '@/ecom/utils/meta-pixel';
import { getCourseDetails } from '@/ecom/utils/product-utils/courseDetails';
import { fetchProductByUrlKey } from '@/ecom/store/product/product-details-thunk';
import { setProductData } from '@/ecom/store/product/product-details-slice';
import type { Product } from '@/ecom/types/product';
import { ApiState } from '@/ecom/types/common';
import { Loading } from '@/ui/components';
import PreviewCard from '@/ecom/components/course/PreviewCard/PreviewCard';
import CourseInfo from '@/ecom/components/course/CourseInfo/CourseInfo';
import AboutDocumentSection from '@/ecom/components/course/AboutDocumentSection/AboutDocumentSection';
import DocumentStructureSection from '@/ecom/components/course/DocumentStructureSection/DocumentStructureSection';
import { LazyRelatedProduct } from '@/ecom/components/product/RelatedProduct/LazyRelatedProduct';
import { LazyProductReview } from '@/ecom/components/product/ProductReview/LazyProductReview';

// `initialProduct` is the product the page was built with (`next build`): it is in the HTML and shown at once. The browser
// always loads it again from the API, so the price and the rating are the current ones (and `isPurchased` is the signed-in
// customer's). The query is read in the effect, not with `useSearchParams`, which would leave the whole page to the browser
// in a built page.
export default function CourseDetails({ initialProduct }: { initialProduct?: Product }) {
  const params = useParams();
  const rawUrlKey = params?.['courses-urlKey'];
  const urlKey: string | undefined = Array.isArray(rawUrlKey) ? rawUrlKey[0] : rawUrlKey;

  const dispatch = useAppDispatch();
  const storeProduct = useAppSelector((s) => s.productDetails.data);
  const isUserLoggedIn = useAppSelector((s) => s.auth.isUserLoggedIn);
  const isSessionChecked = useAppSelector((s) => s.auth.isSessionChecked);
  const product = storeProduct?.urlKey === urlKey ? storeProduct : (initialProduct ?? storeProduct);
  // Until the API answers for this product, the page shows the built one, whose rating (and price, stock) may be old
  const [isLiveProductLoading, setIsLiveProductLoading] = useState(true);
  const apiState = useAppSelector((s) => s.productDetails.apiState);

  // Another product opened in the same page is loading again. Not a sign in: that would close the reviews and lose what was
  // typed in the form
  useEffect(() => {
    setIsLiveProductLoading(true);
  }, [urlKey]);

  useEffect(() => {
    if (!urlKey) return undefined;
    if (initialProduct && storeProduct?.urlKey !== urlKey) {
      dispatch(setProductData(initialProduct));
    }
    // It waits for the session check: before it a signed-in customer looks like a guest, and the product would be loaded twice
    if (!isSessionChecked) return undefined;
    // An answer that comes after another load has started (another product, a sign in) does not count
    let isCurrent = true;
    const attributes = new URLSearchParams(window.location.search).get('attributes') || '';
    dispatch(fetchProductByUrlKey({ urlKey, urlAttributes: getProductAttributesFromQuery(attributes) }))
      .then(({ payload }) => {
        if (!isCurrent) return;
        setIsLiveProductLoading(!payload);
        // Without an answer the built product stays on the page (the failed call clears it)
        if (!payload && initialProduct) dispatch(setProductData(initialProduct));
      });
    return () => { isCurrent = false; };
  }, [urlKey, isUserLoggedIn, isSessionChecked]);

  // Once for each course that is opened, with the variant it shows (`AddToCart` sends the variant too)
  const viewedSku = product?.urlKey === urlKey ? product?.sku : undefined;
  useEffect(() => {
    if (!viewedSku) return;
    const shown = product?.selectedVariant ?? product;
    trackPixelEvent('ViewContent', { content_ids: [shown?.sku], content_name: product?.name, value: shown?.price });
  }, [viewedSku]);

  if (apiState === ApiState.Loading && !product) {
    return <Loading message="Fetching product details..." minHeight="80vh" />;
  }

  if (!product) {
    return notFound();
  }

  return (
    <div className={styles.courseDetailsWrapper}>
      <div className={styles.courseDetails}>
        <div className={`${styles.courseContent} ${styles.container}`}>
          <div className={styles.gradientBackdrop} />
          <div className={styles.row}>
            <CourseInfo product={product}>
              <AboutDocumentSection description={product.description} />
            </CourseInfo>
            <PreviewCard product={product} />
          </div>
        </div>
      </div>
      <div className={`${styles.documentSection} ${styles.container}`}>
        <DocumentStructureSection documentStructure={getCourseDetails(product).structure} />
        <div className={styles.reviewsCell}>
          <LazyProductReview product={product} isLiveProductLoading={isLiveProductLoading} />
        </div>
      </div>
      <div className={`${styles.container} ${styles.relatedProductsSection}`}>
        {/* Loaded when it is about to come into view; its place keeps the height until then */}
        <LazyRelatedProduct sku={product.sku} />
      </div>
    </div>
  );
}
