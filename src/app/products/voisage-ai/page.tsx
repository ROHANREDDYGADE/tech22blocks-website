import React from 'react';
import type { Metadata } from 'next';
import VoiSageRedirect from '@/components/products/VoiSageRedirect';

export const metadata: Metadata = {
  title: 'VoiSage AI — Official Site | Tech22Blocks',
  description: 'Visit VoiSage AI at https://voisage.in/.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function VoiSageRoutePage() {
  return <VoiSageRedirect />;
}
