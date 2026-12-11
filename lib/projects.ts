export type Project = {
  slug: string;
  title: string;
  platform: 'PC' | 'Mobile';
  genre: string;
  description: string;
  steam?: string;
  comingSoon?: boolean;
  credit?: {
    role: string;
    studio?: string;
    responsibilities?: string;
  };
};

const roomGamesCredit = {
  role: 'Team Lead',
  studio: 'Room Games',
  responsibilities: 'Development · Project management · Production',
};

export const projects: Project[] = [
  {
    slug: 'klondike-solitaire',
    title: 'Klondike Solitaire',
    platform: 'Mobile',
    genre: 'Cards / Solitaire',
    description: 'A classic solitaire card game.',
  },
  {
    slug: 'roll-to-match',
    title: 'Roll to Match',
    platform: 'Mobile',
    genre: 'Puzzle / Matching',
    description: 'A color-matching puzzle game.',
  },
  {
    slug: 'recharge',
    title: 'Recharge',
    platform: 'PC',
    genre: 'RC racing / Simulation',
    description: 'A sim-cade RC racing game.',
    steam: 'https://store.steampowered.com/app/3225420/Recharge_Room_Games/',
    credit: roomGamesCredit,
  },
  {
    slug: 'floor-9',
    title: 'Floor 9',
    platform: 'PC',
    genre: 'Observation / Horror',
    description: 'A first-person anomaly detection horror game.',
    steam: 'https://store.steampowered.com/app/3106510/Floor_9/',
    credit: roomGamesCredit,
  },
  {
    slug: 'frameout',
    title: 'FRAMEOUT',
    platform: 'PC',
    genre: 'Deckbuilder / Tower defense',
    description: 'A roguelike deckbuilder and tower defense game.',
    comingSoon: true,
    steam: 'https://store.steampowered.com/app/5086360/FRAMEOUT/',
    credit: { role: 'Team Lead, Designer & Producer' },
  },
  {
    slug: 'dinerdeck',
    title: 'DinerDeck',
    platform: 'PC',
    genre: 'Roguelike / Cooking / Deckbuilder',
    description: 'A roguelike cooking deckbuilder game.',
    comingSoon: true,
    steam: 'https://store.steampowered.com/app/3080550/DinerDeck/',
    credit: { role: 'Team Lead, Designer & Producer' },
  },
  {
    slug: 'deckline',
    title: 'Deckline',
    platform: 'PC',
    genre: 'Cards / Psychological horror',
    description: 'A psychological horror card game.',
    steam: 'https://store.steampowered.com/app/3481320/Deckline/',
    credit: roomGamesCredit,
  },
  {
    slug: 'fine-dying',
    title: 'Fine Dying',
    platform: 'PC',
    genre: 'Cooking / Time management',
    description: 'A dark cooking and time management game.',
    steam: 'https://store.steampowered.com/app/3352910/Fine_Dying/',
    credit: roomGamesCredit,
  },
  {
    slug: 'motorcycle-night-ride',
    title: 'Motorcycle Night Ride',
    platform: 'PC',
    genre: 'Driving / Atmosphere',
    description: 'An atmospheric motorcycle riding game.',
    steam: 'https://store.steampowered.com/app/3358360/Motorcycle_Night_Ride/',
    credit: roomGamesCredit,
  },
  {
    slug: 'glix',
    title: 'glix',
    platform: 'PC',
    genre: 'Puzzle / Platformer',
    description: 'A cinematic puzzle platformer game.',
    steam: 'https://store.steampowered.com/app/2569590/glix/',
    credit: roomGamesCredit,
  },
  {
    slug: 'exit-protocol-emergency',
    title: 'Exit Protocol: Emergency',
    platform: 'PC',
    genre: 'Puzzle / Escape / Horror',
    description: 'A puzzle & escape horror game.',
    steam: 'https://store.steampowered.com/app/4610890/Exit_Protocol_Emergency/',
  },
  {
    slug: 'heaven-maybe-later',
    title: 'Heaven, Maybe Later',
    platform: 'PC',
    genre: 'Narrative / Paperwork',
    description: 'A narrative simulation game.',
  },
  {
    slug: 'jumping-jack',
    title: 'Jumping Jack',
    platform: 'PC',
    genre: 'First-person / Platformer',
    description: 'A first-person platformer game.',
  },
  {
    slug: 'kansei-drift-racing',
    title: 'Kansei Drift Racing',
    platform: 'PC',
    genre: 'Driving / Drift',
    description: 'An arcade drift racing game.',
    steam: 'https://store.steampowered.com/app/4987840/Kansei_Drift_Racing/',
  },
  {
    slug: 'stickerbook',
    title: 'Stickerbook',
    platform: 'PC',
    genre: 'Puzzle / Cozy',
    description: 'A cozy sticker puzzle game.',
  },
];
