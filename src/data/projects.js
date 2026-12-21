// Published apps & websites. Edit this file to add / update the portfolio.
// To link an app to its App Store page, add { label: 'App Store', url: '...' } to its links.
const gh = (name) => `https://github.com/mildminihi/${name}`;

export const categories = ['All', 'iOS Apps', 'Websites'];

export const projects = [
  {
    name: 'CoupleWallet',
    category: 'iOS Apps',
    image: 'projects/couplewallet.png',
    summary:
      'Cute buddy finance app for easy use. Track shared expenses as a couple, see who owes what and settle up fairly. Bilingual (EN/TH) and privacy-first with on-device SwiftData.',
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
    image: 'projects/jaiyen.png',
    summary: 'Wait for sale, spend less. Buy mindfully.',
    tags: ['iOS', 'App Store'],
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/th/app/jaiyen-buy-mindfully/id6841325051' },
      { label: 'Website', url: gh('jaiyen-site') },
    ],
  },
  {
    name: 'Wangpah',
    category: 'iOS Apps',
    image: 'projects/wangpah.png',
    summary: 'Status app for close friends.',
    tags: ['iOS', 'App Store'],
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/th/app/wangpah/id6847138316' },
      { label: 'Source', url: gh('wangpah') },
    ],
  },
  {
    name: 'BKK Outbreak',
    category: 'iOS Apps',
    image: 'projects/bkk-outbreak.png',
    summary: 'Survive Bangkok\'s zombie night.',
    tags: ['iOS', 'App Store'],
    links: [{ label: 'App Store', url: 'https://apps.apple.com/th/app/bkk-outbreak/id6846594496' }],
  },
  {
    name: 'STAYGO',
    category: 'Websites',
    image: 'projects/staygo.png',
    logo: true,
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
