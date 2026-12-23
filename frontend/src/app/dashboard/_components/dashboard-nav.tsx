'use client';

import GooeyNav from '@/components/GooeyNav';
import { DASHBOARD_NAV_ITEMS } from '@/config/nav-bar';

export const NavBar = () => {
  return (
    <GooeyNav
      items={DASHBOARD_NAV_ITEMS}
      colors={[
        '#047857',
        '#059669',
        '#10b981',
        '#4c1d95',
        '#6d28d9',
        '#1e3a8a',
        '#2563eb',
        '#f4f4f5',
      ]}
      color="#059669"
      spread={70}
      animationTime={650}
      timeVariance={200}
      gooeyness={0.75}
      wobble={0.4}
      frame={false}
    />
  );
};
