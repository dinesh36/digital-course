import { AddressList } from '@/ecom/pages/account/Addresses/AddressList/AddressList';
import StaticPageSeo from '@/ecom/components/PageSeo/StaticPageSeo';
import { getSeoData } from '@/ecom/ssr-utils/seo-metadata';

export default async function AddressesPage() {
  const seoData = await getSeoData('account/addresses');

  return (
    <>
      <StaticPageSeo seoData={seoData} />
      <AddressList />
    </>
  );
}
