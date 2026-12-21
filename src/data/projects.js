// All apps & websites built by Mild. Edit this file to add / update the portfolio.
const gh = (name) => `https://github.com/mildminihi/${name}`;

export const categories = ['All', 'Mobile & Desktop Apps', 'Web Apps', 'Websites', 'Games'];

export const projects = [
  {
    name: 'CoupleWallet',
    category: 'Mobile & Desktop Apps',
    emoji: '💑',
    summary:
      'iOS app for couples to track shared expenses, see who owes what and settle up fairly. Bilingual (EN/TH) and privacy-first with on-device SwiftData.',
    tags: ['Swift', 'SwiftUI', 'SwiftData', 'iOS'],
    links: [{ label: 'Source', url: gh('CoupleWallet') }],
    featured: true,
  },
  {
    name: 'Jira Sprint Tracker',
    category: 'Mobile & Desktop Apps',
    emoji: '📋',
    summary:
      'Native macOS menu bar app that tracks your active Jira sprint tasks across up to three boards, with a live summary and priority widget. Installable via Homebrew.',
    tags: ['Swift', 'macOS', 'Jira API', 'Homebrew'],
    links: [
      { label: 'Source', url: gh('jira-tracker-widget') },
      { label: 'Homebrew tap', url: gh('homebrew-jira-sprint-tracker') },
    ],
    featured: true,
  },
  {
    name: 'Jaiyen',
    category: 'Mobile & Desktop Apps',
    emoji: '🌿',
    summary:
      'Mobile app taken through a full loop from MVP spec to App Store, with its own landing site.',
    tags: ['iOS', 'Product', 'App Store'],
    links: [{ label: 'Site', url: gh('jaiyen-site') }],
  },
  {
    name: 'Installment Tracker',
    category: 'Web Apps',
    emoji: '🗓️',
    summary:
      'Web app (Thai/English) for tracking monthly installment payments: a calendar of remaining months, per-month totals and an easy add form.',
    tags: ['Web App', 'JavaScript'],
    links: [{ label: 'Source', url: gh('installment-tracker') }],
  },
  {
    name: 'STAYGO Web',
    category: 'Websites',
    emoji: '🎲',
    summary:
      'Official website of the STAYGO YouTube channel, with online board games and gameplay helper tools.',
    tags: ['Next.js', 'React', 'Tailwind'],
    links: [
      { label: 'Live', url: 'https://staygoch.com' },
      { label: 'Source', url: gh('staygo-web') },
    ],
    featured: true,
  },
  {
    name: 'CoupleWallet Site',
    category: 'Websites',
    emoji: '🌐',
    summary: 'Marketing and landing website for the CoupleWallet iOS app.',
    tags: ['Web', 'Landing page'],
    links: [{ label: 'Source', url: gh('couplewallet-site') }],
  },
  {
    name: 'Tamrai Site',
    category: 'Websites',
    emoji: '🌐',
    summary: 'Website project built for the Tamrai product.',
    tags: ['Web'],
    links: [{ label: 'Source', url: gh('tamrai-site') }],
  },
  {
    name: 'Wangpah',
    category: 'Websites',
    emoji: '🌐',
    summary: 'Website project: Wangpah.',
    tags: ['Web'],
    links: [{ label: 'Source', url: gh('wangpah') }],
  },
  {
    name: 'Quest Cash RPG',
    category: 'Games',
    emoji: '⚔️',
    summary: 'A role-playing game side project mixing quests with a cash mechanic.',
    tags: ['Game', 'RPG'],
    links: [{ label: 'Source', url: gh('QuestCashRPG') }],
  },
  {
    name: 'Card Loop Challenge',
    category: 'Games',
    emoji: '🃏',
    summary: 'A card-based challenge game built around looping mechanics.',
    tags: ['Game', 'Cards'],
    links: [{ label: 'Source', url: gh('CardLoopChallengeGame') }],
  },
];
