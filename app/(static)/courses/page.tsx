import CoursesList from '@/ecom/pages/product/ProductList/CoursesList';
import StaticPageSeo from '@/ecom/components/PageSeo/StaticPageSeo';
import { getSeoData } from '@/ecom/ssr-utils/seo-metadata';
import { getProducts } from '@/ecom/services/product/product.service';
import { PRODUCTS_PER_PAGE } from '@/ecom/constants';
import type { Product } from '@/ecom/types/product';

export default async function CoursesPage() {
  // The default list (first page, default sort), read when the site is built: its courses and their first images are in the built
  // page (the first image is its largest paint, LCP, on phones). The browser still loads the list (the customer's purchases, a
  // course added since the build) and shows it in their place.
  const [seoData, { items }] = await Promise.all([
    getSeoData('courses'),
    getProducts({ pageSize: PRODUCTS_PER_PAGE, currentPage: 1, sortBy: 'featured', showErrorToast: false }),
  ]);
  // The data goes into the page's HTML: without what a tile does not show (the descriptions, the custom fields but the author's,
  // about two thirds of the data), so the page stays small
  const initialProducts = items.map(({ description, shortDescription, productCustomFields, ...product }) => ({
    ...product,
    productCustomFields: productCustomFields?.author ? { author: productCustomFields.author } : undefined,
  })) as Product[];

  return (
    <>
      <StaticPageSeo seoData={seoData} />
      <CoursesList initialProducts={initialProducts} />
    </>
  );
}
