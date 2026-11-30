export interface ClubLocation {
  slug: string;
  town: string;
  day: string;
  time: string;
  venue: string;
  postcode?: string;
  mapUrl: string;
  image: string;
  intro: string;
  history: string;
}

export const SITE_URL = 'https://skegnessanddistrictrc.org';

// Next.js replaces (not merges) a parent's openGraph/twitter, so pages spread these in
export const baseOpenGraph = {
  type: 'website' as const,
  siteName: 'Skegness and District Running Club',
  locale: 'en_GB',
  images: ['/images/hero/running-hero.jpg'],
};

export const baseTwitter = {
  card: 'summary_large_image' as const,
  images: ['/images/hero/running-hero.jpg'],
};

export const clubLocations: ClubLocation[] = [
  {
    slug: 'skegness',
    town: 'Skegness',
    day: 'Thursday',
    time: '6:30 PM',
    venue: 'Links Hotel',
    mapUrl: 'https://maps.google.com/?q=Links+Hotel+Skegness',
    image: '/images/locations/skegness-location.jpg',
    intro: 'Our Skegness club night is led by qualified coaches Andy and Helena Shelton, who co-founded the club in 2015. Andy works with more experienced runners, while Helena supports beginners, including through Couch to 5k.',
    history: 'Skegness is where the club began in January 2015. We also host the monthly Boating Lake Run in Skegness, a free event marshalled and timed by volunteers for club members and other local runners.',
  },
  {
    slug: 'boston',
    town: 'Boston',
    day: 'Thursday',
    time: '6:30 PM',
    venue: 'Fuddy Duck',
    postcode: 'PE21 7TW',
    mapUrl: 'https://maps.google.com/?q=Fuddy+Duck+Boston+PE21+7TW',
    image: '/images/locations/boston-location.jpg',
    intro: 'Our Boston group is led by a team of dedicated Run Leaders and welcomes runners of every ability, from beginners to experienced racers.',
    history: 'The Boston group was formed in 2015, shortly after the club became affiliated with England Athletics.',
  },
  {
    slug: 'spilsby',
    town: 'Spilsby',
    day: 'Tuesday',
    time: '6:30 PM',
    venue: 'New Life Centre',
    mapUrl: 'https://maps.google.com/?q=New+Life+Centre+Spilsby',
    image: '/images/locations/spilsby-location.jpg',
    intro: 'Our Spilsby group is led by a team of dedicated Run Leaders and welcomes runners of every ability, from beginners to experienced racers.',
    history: 'Spilsby has been part of the club from the start: SADRC was founded in 2015 running from the Nelson Butt in Spilsby as well as Skegness. The club also helps organise the Spilsby Show 10K and runs the Bolingbroke Breaker 10K near Spilsby.',
  },
  {
    slug: 'horncastle',
    town: 'Horncastle',
    day: 'Monday',
    time: '6:30 PM',
    venue: 'Cattle Market Car Park',
    mapUrl: 'https://maps.google.com/?q=Cattle+Market+Car+Park+Horncastle',
    image: '/images/locations/horncastle-location.jpg',
    intro: 'Our Horncastle group is led by a team of dedicated Run Leaders and welcomes runners of every ability, from beginners to experienced racers.',
    history: 'The Horncastle group was set up in 2019 because of growing demand from runners in the area.',
  },
];
