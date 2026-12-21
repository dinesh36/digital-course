import { Suspense } from 'react';
import { OrderHistory } from '@/ecom/pages/account/Order/OrderHistory/OrderHistory';
import StaticPageSeo from '@/ecom/components/PageSeo/StaticPageSeo';
import { getSeoData } from '@/ecom/ssr-utils/seo-metadata';
import { ShowFullScreenLoader } from '@/ecom/components/layout/GlobalLoader/ShowFullScreenLoader';

export default async function OrdersPage() {
  const seoData = await getSeoData('account/orders');

  return (
    <>
      <StaticPageSeo seoData={seoData} />
      <Suspense fallback={<ShowFullScreenLoader />}>
        <OrderHistory />
      </Suspense>
    </>
  );
}
