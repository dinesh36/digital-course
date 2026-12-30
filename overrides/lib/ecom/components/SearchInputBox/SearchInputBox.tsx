'use client';

import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import { usePathname, useRouter } from 'next/navigation';
import styles from '@/ecom/components/SearchInputBox/SearchInputBox.module.scss';
import { SearchIcon, CloseIcon } from '@/ui/icons';
import { LazySearchResultsPanel } from '@/ecom/components/SearchResultsPanel/LazySearchResultsPanel';
import { Button } from '@/ui/components';
import { BREAKPOINTS, useMediaQuery } from '@/ecom/utils';
import { useAppDispatch } from '@/ecom/store/hooks';
import { closeMobileMenu } from '@/ecom/store/layout/layout-slice';
import { lockBodyScroll } from '@/ecom/utils/scrollLock';

interface Props {
    initialSearchText?: string;
}

// The lib's search box, with a name on the icon-only search button of phones (`Search courses`), for screen readers
export function SearchInputBox({ initialSearchText = '' }: Props) {
  const dispatch = useAppDispatch();
  const [searchText, setSearchText] = useState(initialSearchText);
  const [showSearch, setShowSearch] = useState(false);
  const isTablet = useMediaQuery(`(max-width: ${BREAKPOINTS.TABLET}px)`);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!showSearch) {
      setSearchText('');
    }
  }, [showSearch]);

  useEffect(() => {
    // eslint-disable-next-line no-undef
    function handleClickOutside(event: MouseEvent) {
      // eslint-disable-next-line no-undef
      const target = event.target as HTMLElement;
      // Check if the click is outside the search results panel and mobile search overlay
      if (
        !target.closest('[data-testid="search-results-panel"]')
        && !target.closest('[data-testid="mobile-search-box"]')
        && !target.closest('[data-testid="search-input-container"]')
      ) {
        setShowSearch(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (!(isTablet && showSearch)) return undefined;
    return lockBodyScroll();
  }, [isTablet, showSearch]);

  useEffect(() => {
    if (pathname !== '/search') {
      setShowSearch(false);
    }
  }, [pathname]);

  const renderSearchPanel = () => showSearch && searchText.trim() && (
  <LazySearchResultsPanel
    searchText={searchText}
    onClose={() => setShowSearch(false)}
  />
  );

  const onInputKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      const query = searchText.trim();
      if (!query) return;
      setShowSearch(false);
      setSearchText('');
      (e.currentTarget as { blur?: () => void }).blur?.();
      router.push(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  const renderSearchInput = ({ showCloseIcon }: {showCloseIcon: boolean}) => (
    <div className={styles.searchInputContainer} data-testid="search-input-container">
      <SearchIcon className={styles.searchIcon} />
      <input
        className={styles.searchInput}
        placeholder="Search"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        onFocus={() => setShowSearch(true)}
        onKeyDown={onInputKeyPress}
      />
      {showCloseIcon && searchText && (
        <Button
          variant="clear"
          className={styles.closeIconButton}
          onClick={() => setSearchText('')}
          aria-label="Clear search"
        >
          <CloseIcon height={19} />
        </Button>
      )}
    </div>
  );

  const renderDesktopSearch = () => (
    <div className={styles.desktopSearchContainer}>
      {renderSearchInput({ showCloseIcon: false })}
    </div>
  );

  const renderMobileSearchInput = () => {
    if (!showSearch) return null;
    const mobileSearchBox = (
      <div className={styles.mobileSearchBoxOverlay}>
        <div className={styles.mobileSearchBoxContainer} data-testid="mobile-search-box">
          {renderSearchInput({ showCloseIcon: true })}
        </div>
      </div>
    );
    return ReactDOM.createPortal(mobileSearchBox, document.body);
  };

  const renderMobileSearch = () => (
    <div className={styles.mobileSearchBox}>
      <Button
        aria-label="Search courses"
        variant="clear"
        onClick={() => {
          setShowSearch(!showSearch);
          if (!showSearch) {
            dispatch(closeMobileMenu());
          }
        }}
      >
        <SearchIcon className={styles.searchIcon} />
      </Button>
      {renderMobileSearchInput()}
    </div>
  );

  return (
    <div className={styles.searchBoxContainer}>
      {renderMobileSearch()}
      {renderDesktopSearch()}
      {renderSearchPanel()}
    </div>
  );
}
