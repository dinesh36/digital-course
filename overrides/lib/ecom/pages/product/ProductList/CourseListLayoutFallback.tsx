import React from 'react';
import { ProductListSkeleton } from '@/ecom/components/product/ProductList/ProductListSkeleton/ProductListSkeleton';
import styles from './CoursesList.module.scss';

// What the built page shows until the browser has the courses: the placeholders the grid shows while it loads, as tall as
// the list. With nothing there, the footer started just below the title and jumped down when the courses arrived, a large
// layout shift (CLS) that took most of the Performance score of the page.
export function CourseListLayoutFallback() {
  return (
    <div className={styles.productListLayout}>
      <div>
        <div className={styles.toolbarPlaceholder} />
        <h2 className={styles.visuallyHidden}>Courses</h2>
        <ProductListSkeleton />
      </div>
    </div>
  );
}
