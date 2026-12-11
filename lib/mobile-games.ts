export type MobileGame = {
  slug: string;
  title: string;
  /** Store links stay empty until a game goes live; the badge renders without a link. */
  appStore?: string;
  googlePlay?: string;
};

// Video and poster live in public/mobile/<slug>.mp4 and <slug>.jpg.
export const mobileGames: MobileGame[] = [
  {
    slug: 'shroom-swarm',
    title: 'Shroom Swarm',
    googlePlay: 'https://play.google.com/store/apps/details?id=games.shroomswarm.app',
  },
  {
    slug: 'thornvale',
    title: 'Thornvale',
    googlePlay: 'https://play.google.com/store/apps/details?id=games.thornvale.app',
  },
  { slug: 'gummy-siege', title: 'Gummy Siege' },
  {
    slug: 'capy-slide',
    title: 'Capy Slide',
    googlePlay: 'https://play.google.com/store/apps/details?id=games.capyslide.app',
  },
  {
    slug: 'paw-cafe-loop',
    title: 'Paw Cafe Loop',
    googlePlay: 'https://play.google.com/store/apps/details?id=games.pawcafeloop.app',
  },
  { slug: 'bonbon-belt', title: 'Bonbon Belt' },
  { slug: 'asteroid-inc', title: 'Asteroid Inc.' },
  { slug: 'wildwood-camp', title: 'Wildwood Camp' },
  { slug: 'keg-forts', title: 'Keg Forts' },
  { slug: 'hunter-strike', title: 'Hunter Strike' },
  { slug: 'skyhaven-dice', title: 'Skyhaven Dice' },
  { slug: 'gnome-guard', title: 'Gnome Guard' },
  {
    slug: 'burrow-crowns',
    title: 'Burrow Crowns',
    googlePlay: 'https://play.google.com/store/apps/details?id=games.burrowcrowns.app',
  },
  { slug: 'smoothie-snip', title: 'Smoothie Snip' },
  { slug: 'beep-escape', title: 'Beep Beep Escape' },
  { slug: 'loop-line-express', title: 'Loop Line Express' },
  { slug: 'crab-treasure-dig', title: 'Crab Treasure Dig' },
  { slug: 'mole-mine', title: 'Gem Moles' },
  { slug: 'savanna-io', title: 'Savanna.io' },
  { slug: 'jungle-swing', title: 'Jungle Swing' },
  { slug: 'rubble-buds', title: 'Rubble Buds' },
  { slug: 'blob-jar', title: 'Blob Jar' },
  { slug: 'putt-isles', title: 'Putt Isles' },
  { slug: 'tumble-trucks', title: 'Tumble Trucks' },
  { slug: 'flop-stunts', title: 'Flop Stunts' },
  { slug: 'flip-hop', title: 'Flip Hop' },
  { slug: 'dust-haven', title: 'Dust Haven' },
  { slug: 'frost-haven', title: 'Frost Haven' },
  { slug: 'snow-sweepers', title: 'Snow Sweepers' },
  { slug: 'leaf-sweepers', title: 'Leaf Sweepers' },
  { slug: 'mud-scrubbers', title: 'Mud Scrubbers' },
  { slug: 'smash-toys', title: 'Smash Toys' },
  { slug: 'toy-kingdom-smash', title: 'Toy Kingdom Smash' },
  { slug: 'picnic-smash', title: 'Picnic Smash' },
  { slug: 'carnival-smash', title: 'Carnival Smash' },
  { slug: 'bakery-smash', title: 'Bakery Smash' },
  { slug: 'button-and-bindery', title: 'Button & Bindery' },
  {
    slug: 'cardboard-culvert',
    title: 'Cardboard Culvert',
    googlePlay: 'https://play.google.com/store/apps/details?id=games.cardboardculvert.app',
  },
  { slug: 'crankwheel-convoy', title: 'Crankwheel Convoy' },
  {
    slug: 'parcel-propellers',
    title: 'Parcel Propellers',
    googlePlay: 'https://play.google.com/store/apps/details?id=games.parcelpropellers.app',
  },
  { slug: 'flute-shift', title: 'Flute Shift' },
];

/**
 * Per-publisher views of the page: /mobile?for=<key>. A view lists its picks first and hides the games whose
 * source game that publisher owns, so nobody gets pitched a take on their own hit.
 */
export const publisherViews: Record<string, { featured: string[]; hidden?: string[] }> = {
  rollic: { featured: ['paw-cafe-loop', 'bonbon-belt', 'beep-escape', 'loop-line-express', 'smoothie-snip', 'blob-jar'] },
  saygames: {
    featured: ['beep-escape', 'bonbon-belt', 'gummy-siege', 'keg-forts', 'shroom-swarm'],
    hidden: ['dust-haven', 'frost-haven', 'wildwood-camp'],
  },
  tapnation: { featured: ['beep-escape', 'bonbon-belt', 'tumble-trucks', 'hunter-strike', 'flop-stunts'] },
  cas: {
    featured: ['shroom-swarm', 'thornvale', 'paw-cafe-loop', 'burrow-crowns', 'cardboard-culvert', 'parcel-propellers'],
  },
  voodoo: {
    featured: ['shroom-swarm', 'paw-cafe-loop', 'cardboard-culvert', 'parcel-propellers'],
    hidden: ['gummy-siege', 'keg-forts', 'bonbon-belt'],
  },
  azur: { featured: ['shroom-swarm', 'hunter-strike', 'keg-forts', 'tumble-trucks'], hidden: ['smoothie-snip'] },
  crazylabs: { featured: ['flop-stunts', 'tumble-trucks', 'smoothie-snip', 'gummy-siege'], hidden: ['capy-slide'] },
  matchingham: { featured: ['bonbon-belt', 'paw-cafe-loop', 'beep-escape', 'blob-jar'] },
  boombit: { featured: ['thornvale', 'burrow-crowns', 'keg-forts', 'savanna-io'] },
  lion: { featured: ['bonbon-belt', 'paw-cafe-loop', 'blob-jar'] },
  supersonic: { featured: ['tumble-trucks', 'flop-stunts', 'parcel-propellers'] },
  homa: { featured: ['rubble-buds', 'flip-hop'] },
};

export function gamesForView(key: string | null): MobileGame[] {
  const view = key ? publisherViews[key.toLowerCase()] : undefined;
  if (!view) return mobileGames;
  const hidden = new Set(view.hidden ?? []);
  const bySlug = new Map(mobileGames.map((g) => [g.slug, g]));
  const picks = view.featured.flatMap((slug) => bySlug.get(slug) ?? []);
  const rest = mobileGames.filter((g) => !hidden.has(g.slug) && !view.featured.includes(g.slug));
  return [...picks, ...rest];
}
