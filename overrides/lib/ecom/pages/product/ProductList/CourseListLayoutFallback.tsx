import React from 'react';
import { ProductListSkeleton } from '@/ecom/components/product/ProductList/ProductListSkeleton/ProductListSkeleton';
import ProductTile from '@/ecom/components/product/ProductTile/ProductTile';
import gridStyles from '@/ecom/components/product/ProductGrid/ProductGrid.module.scss';
import type { Product } from '@/ecom/types/product';
import styles from './CoursesList.module.scss';
import { CourseListToolbar } from './CourseListToolbar';

// The tiles of the first row: their images are loaded first (the first one is the page's largest paint, LCP)
const PRIORITY_TILES = 3;

// What the built page shows until the browser has the courses, laid out as the list: the sidebar's column (empty, the filters
// are drawn in the browser) and the list in the rest of the width, under the same toolbar (so the list does not move when the
// real one replaces it). The list is the default one read when the site was built
// (`initialProducts`), so the first images are in the HTML, or the placeholders the grid shows while it loads, as tall as the
// list. With nothing there, the footer started just below the title and jumped down when the courses arrived (layout shift).
export function CourseListLayoutFallback({ initialProducts }: { initialProducts?: Product[] }) {
  return (
    <div className={styles.productListLayout}>
      <div className={styles.sidebarPlaceholder} />
      <div className={styles.listPlaceholder}>
        <CourseListToolbar sortBy="featured" />
        <h2 className={styles.visuallyHidden}>Courses</h2>
        {initialProducts?.length ? (
          <div className={gridStyles.productListContainer}>
            <div className={gridStyles.productGridContainer}>
              {initialProducts.map((product, index) => (
                <ProductTile key={product.sku} product={product} priority={index < PRIORITY_TILES} />
              ))}
            </div>
          </div>
        ) : (
          <ProductListSkeleton />
        )}
      </div>
    </div>
  );
}
