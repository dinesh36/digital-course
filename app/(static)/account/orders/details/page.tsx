import { Suspense } from 'react';
import OrderDetailsPage from '@/ecom/pages/account/Order/OrderDetailsPage/OrderDetailsPage';
import StaticPageSeo from '@/ecom/components/PageSeo/StaticPageSeo';
import { getSeoData } from '@/ecom/ssr-utils/seo-metadata';
import { ShowFullScreenLoader } from '@/ecom/components/layout/GlobalLoader/ShowFullScreenLoader';

// An order has no page of its own in a static site: this one page shows the order whose number is in the query (`?orderNumber=`)
export default async function OrderDetailsRoute() {
  const seoData = await getSeoData('account/orders/*');

  return (
    <>
      <StaticPageSeo seoData={seoData} />
      <Suspense fallback={<ShowFullScreenLoader />}>
        <OrderDetailsPage />
      </Suspense>
    </>
  );
}
