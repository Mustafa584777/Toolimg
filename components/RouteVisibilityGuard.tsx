'use client';

import { usePathname } from 'next/navigation';

export function RouteVisibilityGuard({
  excludePrefix,
  children,
}: {
  excludePrefix: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname() || '/';
  if (pathname.startsWith(excludePrefix)) {
    return null;
  }
  return <>{children}</>;
}
