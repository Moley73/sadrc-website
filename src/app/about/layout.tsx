import type { Metadata } from 'next';
import { baseOpenGraph, baseTwitter } from '@/data/locations';

const title = 'About SADRC | Running Club in Skegness, Boston, Spilsby & Horncastle';
const description = 'The story of Skegness and District Running Club, founded in 2015 and now with members across Skegness, Boston, Spilsby and Horncastle in Lincolnshire. Coaches, events and club constitution.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/about' },
  openGraph: { ...baseOpenGraph, title, description, url: '/about' },
  twitter: { ...baseTwitter, title, description },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
