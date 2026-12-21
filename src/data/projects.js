// Published apps & websites. Edit this file to add / update the portfolio.
// To link an app to its App Store page, add { label: 'App Store', url: '...' } to its links.
const gh = (name) => `https://github.com/mildminihi/${name}`;

export const categories = ['All', 'iOS Apps', 'Websites'];

export const projects = [
  {
    name: 'CoupleWallet',
    category: 'iOS Apps',
    emoji: '💑',
    summary:
      'iOS app for couples to track shared expenses, see who owes what and settle up fairly. Bilingual (EN/TH) and privacy-first with on-device SwiftData.',
    tags: ['Swift', 'SwiftUI', 'SwiftData', 'App Store'],
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/th/app/couplewallet/id6756059219' },
      { label: 'Website', url: gh('couplewallet-site') },
    ],
    featured: true,
  },
  {
    name: 'Jaiyen: Buy Mindfully',
    category: 'iOS Apps',
    emoji: '🌿',
    summary: 'Mobile app published on the App Store, taken from MVP spec all the way to release.',
    tags: ['iOS', 'App Store'],
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/th/app/jaiyen-buy-mindfully/id6841325051' },
      { label: 'Website', url: gh('jaiyen-site') },
    ],
  },
  {
    name: 'Wangpah',
    category: 'iOS Apps',
    emoji: '🧭',
    summary: 'Mobile app published on the App Store.',
    tags: ['iOS', 'App Store'],
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/th/app/wangpah/id6847138316' },
      { label: 'Source', url: gh('wangpah') },
    ],
  },
  {
    name: 'BKK Outbreak',
    category: 'iOS Apps',
    emoji: '🦠',
    summary: 'Mobile app published on the App Store.',
    tags: ['iOS', 'App Store'],
    links: [{ label: 'App Store', url: 'https://apps.apple.com/th/app/bkk-outbreak/id6846594496' }],
  },
  {
    name: 'STAYGO',
    category: 'Websites',
    emoji: '🎲',
    summary:
      'Official website of the STAYGO YouTube channel, with online board games and gameplay helper tools.',
    tags: ['Next.js', 'React', 'Tailwind'],
    links: [
      { label: 'staygoch.com', url: 'https://staygoch.com' },
      { label: 'Source', url: gh('staygo-web') },
    ],
    featured: true,
  },
];
