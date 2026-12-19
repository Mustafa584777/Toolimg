import type { Metadata } from 'next';
import { AdminPanelClient } from '@/components/AdminPanelClient';

export const metadata: Metadata = {
  title: 'Admin Analytics Console | toolimg.online',
  description:
    'Private Google Search Console, GA4 Data API, and GitHub snapshot synchronization dashboard.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function AdminPanelPage() {
  return <AdminPanelClient />;
}
