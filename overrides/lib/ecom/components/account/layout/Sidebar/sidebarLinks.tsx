import {
  AccountIcon, ChangePasswordIcon, HeartIcon, LocationIcon, OrderHistoryIcon, SignOutIcon,
} from '@/ui/icons';
import GridIcon from '@/ui/icons/GridIcon';
import ExploreIcon from '@/ui/icons/ExploreIcon';
import { getProductListPath } from '@/ecom/utils/pathUtils';
import type { SidebarLink } from '@/ecom-base/components/account/layout/Sidebar/sidebarLinks';

export type { SidebarLink };

// The ecom lib's account links, with the customer's courses first, then browsing and the wishlist
export const sidebarLinks: SidebarLink[] = [
  { icon: <GridIcon width={18} height={18} />, label: 'My Courses', link: '/account/dashboard' },
  { icon: <ExploreIcon width={18} height={18} />, label: 'Browse Courses', link: getProductListPath() },
  { icon: <HeartIcon width={18} height={18} />, label: 'Wishlist', link: '/wishlist' },
  { icon: <AccountIcon />, label: 'Profile', link: '/account' },
  { icon: <ChangePasswordIcon />, label: 'Change Password', link: '/account/change-password' },
  { icon: <LocationIcon />, label: 'Billing Address', link: '/account/addresses' },
  { icon: <OrderHistoryIcon />, label: 'Order History', link: '/account/orders' },
  { icon: <SignOutIcon />, label: 'Sign Out' },
];
