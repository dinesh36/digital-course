'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Menu, X,
} from 'lucide-react';
import { Button } from '@/ui/components';
import styles from './Navbar.module.scss';
import { SearchInputBox } from '@/ecom/components/SearchInputBox/SearchInputBox';
import { openAuthModal, openCartSlider } from '@/ecom/store/layout/layout-slice';
import { useAppDispatch, useAppSelector } from '@/ecom/store/hooks';
import { AuthModal } from '@/ecom/components/auth';
import { AnnouncementHeader, useCartDisplayCount } from '@/ecom/components/layout';
import { CartIcon, HeartIcon, UserIcon } from '@/ui/icons';
import CartSlider from '@/ecom/components/cart/CartSlider/CartSlider';
import { useIsMobile } from '@/ecom/utils';

// `checkSession`: on a built page the browser does not know yet whether a customer is signed in, so a placeholder takes
// the place of the `Log in` button and the user name until the backend has answered.
export function Navbar({ checkSession = false }: { checkSession?: boolean }) {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const isMobile = useIsMobile();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const headerMenuItems = (useAppSelector((state) => state.layout.menus.headerMenu) || [])
    .filter((item) => item.link?.replace(/\/+$/, '') !== '/blogs');
  const { isUserLoggedIn, user, isSessionChecked } = useAppSelector((state) => state.auth);
  const isCheckingSession = checkSession && !isSessionChecked;
  const { cartItemsCount, displayCount } = useCartDisplayCount();
  const wishlistCount = useAppSelector((state) => state.wishlist.productIds.length);
  const userFirstName = user?.firstName?.trim() || 'Account';

  const handleCartClick = () => {
    if (pathname !== '/cart' && !isMobile) {
      dispatch(openCartSlider());
    } else {
      router.push('/cart');
    }
  };

  const handleUserClick = () => {
    if (isUserLoggedIn) {
      router.push('/account/dashboard');
    } else {
      dispatch(openAuthModal());
    }
    if (isMobile) {
      setIsMobileMenuOpen(false);
    }
  };

  const isActiveLink = (linkPath: string) => (
    pathname === linkPath
    || (linkPath !== '/' && pathname?.startsWith(`${linkPath}/`))
  );

  const renderWishlistIcon = () => (
    <Button
      type="button"
      aria-label="Wishlist"
      variant="clear"
      onClick={() => router.push('/wishlist')}
      className={styles.cartIconWrapper}
    >
      <HeartIcon />
      {wishlistCount > 0 && (
        <span className={styles.cartBadge}>{wishlistCount > 9 ? '9+' : wishlistCount}</span>
      )}
    </Button>
  );

  const renderCartIcon = () => (
    <Button type="button" aria-label="Cart" variant="clear" onClick={handleCartClick} className={styles.cartIconWrapper}>
      <CartIcon />
      {cartItemsCount > 0 && (
        <span className={styles.cartBadge}>{displayCount}</span>
      )}
    </Button>
  );

  const renderLinks = (className: string, closeMenu?: () => void) => headerMenuItems.map((link) => (
    <Link
      key={link.id}
      href={link.link}
      className={`${className} ${isActiveLink(link.link) ? styles.activeLink : ''}`}
      onClick={closeMenu}
    >
      {link.title}
    </Link>
  ));

  const renderLogo = () => (
    <Link href="/" className={styles.logoLink} data-testid="link-home">
      <img src="/assets/images/digitalcourseio-logo.png" alt="Logo" className={styles.logoImage} />
    </Link>
  );

  const renderDesktopSearch = () => (
    <div className={styles.desktopSearch}>
      <SearchInputBox />
    </div>
  );

  const renderMobileSearch = () => (
    <div className={styles.mobileSearch}>
      <SearchInputBox />
    </div>
  );

  const renderAuthButton = () => {
    if (isCheckingSession) {
      return <span className={styles.authLoader} role="status" aria-label="Checking sign-in" />;
    }
    if (isUserLoggedIn) {
      return (
        <Button variant="clear" className={styles.userBtn} onClick={handleUserClick}>
          <span className={styles.userInfo}>
            <UserIcon width={16} />
            <span className={styles.userName}>{userFirstName}</span>
          </span>
        </Button>
      );
    }
    return (
      <Button variant="contained" className={styles.signupBtn} onClick={handleUserClick}>
        Log in
      </Button>
    );
  };

  const renderAuthActions = () => (
    <div className={styles.actions}>{renderAuthButton()}</div>
  );

  const renderMobileToggle = () => (
    <button
      type="button"
      className={styles.mobileToggle}
      onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      aria-label="Toggle mobile menu"
      data-testid="button-mobile-menu"
    >
      {isMobileMenuOpen ? <X className={styles.icon} /> : <Menu className={styles.icon} />}
    </button>
  );

  const renderMobileMenu = () => (isMobileMenuOpen ? (
    <div className={styles.mobileMenu} role="dialog" aria-modal="true">
      <div className={styles.mobileMenuInner}>
        {renderLinks(styles.mobileNavLink, () => setIsMobileMenuOpen(false))}
        <div className={styles.divider} />
        <div className={styles.mobileActions}>
          {isCheckingSession ? <span className={styles.authLoader} role="status" aria-label="Checking sign-in" /> : (
            <Button variant="contained" className={styles.mobileActionBtn} onClick={handleUserClick}>
              {isUserLoggedIn ? 'My account' : 'Log in'}
            </Button>
          )}
        </div>
      </div>
    </div>
  ) : null);

  return (
    <>
      <div className={styles.announcement}>
        <AnnouncementHeader />
      </div>
      <nav className={styles.navbar} aria-label="Primary">
        <div className={styles.container}>
          <div className={styles.headerRow}>
            {renderLogo()}
            {renderDesktopSearch()}
            {renderMobileSearch()}
            <div className={styles.desktopNav}>
              <div className={styles.linksGroup}>{renderLinks(styles.navLink)}</div>
              {renderAuthActions()}
            </div>
            {renderWishlistIcon()}
            {renderCartIcon()}
            {renderMobileToggle()}
          </div>
        </div>
        {renderMobileMenu()}
        <AuthModal />
      </nav>
      <CartSlider />
    </>
  );
}

export default Navbar;
