import React from 'react';
import StaticLayoutContainer from '@/ecom/pages/layout/StaticLayoutContainer';

// Built once at `next build`: the layout must not read the request. Pages that can be the same for everyone go in this group.
// The page's own content is the document's `<main>` landmark (accessibility: one per page), the navbar and footer stay outside it.
export default function StaticLayout({ children }: { children: React.ReactNode; }) {
  return (
    <StaticLayoutContainer>
      <main>{children}</main>
    </StaticLayoutContainer>
  );
}
