import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { baseOpenGraph, baseTwitter, clubLocations, SITE_URL } from '@/data/locations';

export const dynamicParams = false;

export function generateStaticParams() {
  return clubLocations.map(({ slug }) => ({ town: slug }));
}

const findLocation = (slug: string) => clubLocations.find(l => l.slug === slug);

export function generateMetadata({ params }: { params: { town: string } }): Metadata {
  const loc = findLocation(params.town);
  if (!loc) return {};
  const title = `Running Club in ${loc.town}, Lincolnshire | SADRC`;
  const description = `Join Skegness and District Running Club in ${loc.town}. Group runs every ${loc.day} at ${loc.time} from the ${loc.venue}. All abilities welcome, three free trial runs, £10 a year.`;
  return {
    title,
    description,
    alternates: { canonical: `/running-club/${loc.slug}` },
    openGraph: { ...baseOpenGraph, title, description, url: `/running-club/${loc.slug}`, images: [loc.image] },
    twitter: { ...baseTwitter, title, description, images: [loc.image] },
  };
}

export default function TownPage({ params }: { params: { town: string } }) {
  const loc = findLocation(params.town);
  if (!loc) notFound();
  const others = clubLocations.filter(l => l.slug !== loc.slug);
  const venue = loc.postcode ? `${loc.venue}, ${loc.town} ${loc.postcode}` : `${loc.venue}, ${loc.town}`;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SportsActivityLocation',
    name: `Skegness and District Running Club - ${loc.town}`,
    url: `${SITE_URL}/running-club/${loc.slug}`,
    image: `${SITE_URL}${loc.image}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: loc.venue,
      addressLocality: loc.town,
      ...(loc.postcode ? { postalCode: loc.postcode } : {}),
      addressRegion: 'Lincolnshire',
      addressCountry: 'GB',
    },
    parentOrganization: { '@type': 'SportsClub', name: 'Skegness and District Running Club', url: SITE_URL },
  };

  return (
    <div className="bg-[#121212] min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="relative h-[40vh] min-h-[300px]">
        <Image
          src={loc.image}
          alt={`Runners at the ${loc.town} meeting point - Skegness and District Running Club`}
          width={1200}
          height={800}
          className="absolute inset-0 object-cover w-full h-full"
          priority
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center pt-16">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 text-sadrc-orange">Running Club in {loc.town}, Lincolnshire</h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl">
            Group runs every {loc.day} at {loc.time} with Skegness and District Running Club
          </p>
        </div>
      </div>

      <section className="container mx-auto px-4 py-12 max-w-4xl text-gray-300 space-y-8">
        <div className="bg-gray-800 rounded-lg p-6 md:p-8">
          <h2 className="text-2xl font-bold text-sadrc-orange mb-4">When and where we run in {loc.town}</h2>
          <ul className="space-y-2 text-lg">
            <li><span className="text-white font-semibold">Day:</span> Every {loc.day}</li>
            <li><span className="text-white font-semibold">Start time:</span> {loc.time}</li>
            <li><span className="text-white font-semibold">Meeting point:</span> {venue}</li>
          </ul>
          <a
            href={loc.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-6 bg-sadrc-orange hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg transition duration-200"
          >
            Get directions to the {loc.venue}
          </a>
        </div>

        <div className="space-y-4 text-lg leading-relaxed">
          <h2 className="text-2xl font-bold text-sadrc-orange">Running in {loc.town} with SADRC</h2>
          <p>{loc.intro}</p>
          <p>{loc.history}</p>
          <p>
            Skegness and District Running Club is an England Athletics affiliated club with members across Skegness, Boston,
            Spilsby, Horncastle and the wider East Lincolnshire area. Members race in local 10Ks, the Lincs League cross country
            and events across Lincolnshire, and can enter races under the club name.
          </p>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 md:p-8 space-y-3">
          <h2 className="text-2xl font-bold text-sadrc-orange">Joining the club</h2>
          <p>
            You can come along to any of our {loc.town} runs for free, and you get three trial runs before you need to join.
            Membership is £10 a year (April to March) and is open to anyone aged 15 or over. England Athletics affiliation
            is optional and costs £20 a year.
          </p>
          <a href="/join" className="inline-block bg-sadrc-orange hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg transition duration-200">
            How to join
          </a>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-sadrc-orange mb-4">Other SADRC club nights in Lincolnshire</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {others.map(o => (
              <li key={o.slug}>
                <a href={`/running-club/${o.slug}`} className="block bg-gray-800 hover:bg-gray-700 rounded-lg p-4 transition-colors">
                  <span className="block text-white font-semibold">Running club in {o.town}</span>
                  <span className="text-sm text-gray-400">{o.day}s at {o.time}, {o.venue}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
