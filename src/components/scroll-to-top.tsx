
'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    // An address with a #section keeps the position the browser or router gave it.
    if (!window.location.hash) window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
