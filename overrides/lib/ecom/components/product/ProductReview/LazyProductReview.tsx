'use client';

import { withLazyComponent } from '@/ecom/components/layout/LazyComponent/withLazyComponent';
import type { ProductReviewProps } from '@/ecom/components/product/ProductReview/ProductReview';

// The store's "Reviews & Ratings" panel (`ProductReview`, overridden here) as a block of its own: the lib's `LazyProductReview`
// puts it in a section of the product page titled "Customer Reviews" and keeps it closed until it is asked for.
// Its code is a separate chunk, downloaded when the block is about to come into view, or at once when the form is asked for
// (`showForm`). The place has the anchor `#reviews` (the "Write a Review" link of the product info scrolls to it).
export const LazyProductReview = withLazyComponent<ProductReviewProps>(
  () => import('@/ecom/components/product/ProductReview/ProductReview').then((module) => module.ProductReview),
  {
    id: 'reviews', minHeight: '20rem', style: { scrollMarginTop: '88px' }, forceLoad: ({ showForm }) => !!showForm,
  },
);
