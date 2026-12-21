import { ChangePasswordForm } from '@/ecom/pages/account/ChangePassword/ChangePasswordForm';
import StaticPageSeo from '@/ecom/components/PageSeo/StaticPageSeo';
import { getSeoData } from '@/ecom/ssr-utils/seo-metadata';

export default async function ChangePasswordPage() {
  const seoData = await getSeoData('account/change-password');

  return (
    <>
      <StaticPageSeo seoData={seoData} />
      <ChangePasswordForm />
    </>
  );
}
