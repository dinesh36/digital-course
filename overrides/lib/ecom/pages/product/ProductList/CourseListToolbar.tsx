import React from 'react';
import { DropDownIcon, FilterIcon } from '@/ui/icons';
import { productListDropDownOptions } from '@/ecom/constants';
import type { SortBy } from '@/ecom/types/product';
import styles from './CoursesList.module.scss';

// The id of the visible "Sort by:" of the course list, which names the sort select for screen readers (`aria-labelledby`)
export const SORT_LABEL_ID = 'course-sort-label';

type CourseListToolbarProps = {
  sortBy?: SortBy;
  // Without them (the placeholder shown until the courses are loaded) the toolbar is shown, as tall as the list's, but does nothing
  onSortChange?: (sortBy: SortBy) => void;
  onFilterClick?: () => void;
};

// The filter button (phones and tablets) and the sort of the course list
export function CourseListToolbar({ sortBy, onSortChange, onFilterClick }: CourseListToolbarProps) {
  return (
    <div className={styles.toolbar}>
      <div className={styles.toolbarLeft}>
        <button type="button" onClick={onFilterClick} className={styles.filterButton}>
          <span className={styles.filterIconWrapper}>
            <FilterIcon />
          </span>
          Filter
        </button>
      </div>
      <div className={styles.toolbarRight}>
        <span id={SORT_LABEL_ID} className={styles.label}>Sort by:</span>
        <div className={styles.sortDropdown}>
          {/* Named by the visible "Sort by:" (Lighthouse Accessibility: "Select elements do not have associated label elements") */}
          <select
            aria-labelledby={SORT_LABEL_ID}
            value={sortBy ?? ''}
            onChange={(e) => onSortChange?.(e.target.value as SortBy)}
          >
            {productListDropDownOptions.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
          <span className={styles.chevron}><DropDownIcon className={styles.icon} /></span>
        </div>
      </div>
    </div>
  );
}
