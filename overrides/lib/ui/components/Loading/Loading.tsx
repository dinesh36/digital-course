import type { ComponentProps } from 'react';
import { Loading as BaseLoading } from '@/lib/ui/components/Loading/Loading';
import styles from './Loading.module.scss';

// The store's loader: a ring that turns around the store's icon, which breathes, with the message below
export function Loading({ message = 'Loading...', minHeight = '400px' }: ComponentProps<typeof BaseLoading>) {
  return (
    <div className={styles.loadingContainer} style={{ minHeight }} role="status" aria-label={message ? undefined : 'Loading'}>
      <div className={styles.spinner} aria-hidden="true">
        <span className={styles.logo} style={{ backgroundImage: 'url("/icon.png")' }} />
      </div>
      <p className={styles.message}>{message}</p>
    </div>
  );
}
