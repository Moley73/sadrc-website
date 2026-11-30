import type { Metadata } from 'next';

const title = 'Join a Running Club in Lincolnshire | SADRC Membership';
const description = 'Join Skegness and District Running Club. Three free trial runs, then £10 a year. Group runs in Skegness, Boston, Spilsby and Horncastle, with optional England Athletics affiliation.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/join' },
  openGraph: { title, description, url: '/join' },
  twitter: { title, description },
};

export default function JoinLayout({ children }: { children: React.ReactNode }) {
  return children;
}
