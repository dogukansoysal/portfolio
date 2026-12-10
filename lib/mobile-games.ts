export type MobileGame = {
  slug: string;
  title: string;
  /** Store links stay empty until a game goes live; the badge renders without a link. */
  appStore?: string;
  googlePlay?: string;
};

// Video and poster live in public/mobile/<slug>.mp4 and <slug>.jpg.
export const mobileGames: MobileGame[] = [
  { slug: 'shroom-swarm', title: 'Shroom Swarm' },
  { slug: 'thornvale', title: 'Thornvale' },
  { slug: 'gummy-siege', title: 'Gummy Siege' },
  { slug: 'capy-slide', title: 'Capy Slide' },
  { slug: 'paw-cafe-loop', title: 'Paw Cafe Loop' },
  { slug: 'bonbon-belt', title: 'Bonbon Belt' },
  { slug: 'asteroid-inc', title: 'Asteroid Inc.' },
  { slug: 'wildwood-camp', title: 'Wildwood Camp' },
  { slug: 'keg-forts', title: 'Keg Forts' },
  { slug: 'hunter-strike', title: 'Hunter Strike' },
  { slug: 'skyhaven-dice', title: 'Skyhaven Dice' },
  { slug: 'gnome-guard', title: 'Gnome Guard' },
  { slug: 'burrow-crowns', title: 'Burrow Crowns' },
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
  { slug: 'cardboard-culvert', title: 'Cardboard Culvert' },
  { slug: 'crankwheel-convoy', title: 'Crankwheel Convoy' },
  { slug: 'parcel-propellers', title: 'Parcel Propellers' },
  { slug: 'flute-shift', title: 'Flute Shift' },
];
