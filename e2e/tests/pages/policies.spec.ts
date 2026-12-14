import { expect, testResponsivePage } from '@/ecom-base/e2e/utils/responsive-page-tests';

const POLICY_PAGES = [
  {
    name: 'privacy-policy',
    url: '/policies/privacy-policy',
    contentChecks: [
      'Privacy Policy',
      'Personal Information provided by you is used only:',
    ],
  },
  {
    name: 'refund-policy',
    url: '/policies/refund-policy',
    contentChecks: [
      'Refund Policy',
      'How to ask for a refund:',
    ],
  },
  {
    name: 'terms-of-service',
    url: '/policies/terms-of-service',
    contentChecks: [
      'Terms and conditions',
      'SECTION 1 – ONLINE STORE TERMS',
    ],
  },
] as const;

POLICY_PAGES.forEach(({ name, url, contentChecks }) => {
  testResponsivePage({
    name,
    url,
    checks: async (page) => {
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

      for (const text of contentChecks) {
        // eslint-disable-next-line no-await-in-loop
        await expect(page.getByText(text, { exact: true }).first()).toBeVisible();
      }
    },
  });
});
