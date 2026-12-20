export interface Recipe {
  id: string;
  name: string;
  category: 'Tools' | 'Weapons' | 'Redstone' | 'Utility' | 'Survival';
  outputCount: number;
  description: string;
  grid: (string | null)[];
}

export interface Technique {
  id: string;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  category: 'Movement' | 'Combat' | 'Mining' | 'Farming' | 'Endgame';
  summary: string;
  steps: string[];
}

export const RECIPES: Recipe[] = [
  {
    id: 'crafting-table',
    name: 'Crafting Table',
    category: 'Utility',
    outputCount: 1,
    description: 'Unlocks the 3x3 crafting grid required for advanced items.',
    grid: [
      'Planks', 'Planks', null,
      'Planks', 'Planks', null,
      null, null, null,
    ],
  },
  {
    id: 'diamond-pickaxe',
    name: 'Diamond Pickaxe',
    category: 'Tools',
    outputCount: 1,
    description: 'Mines Obsidian and Ancient Debris. Required to reach the Nether.',
    grid: [
      'Diamond', 'Diamond', 'Diamond',
      null, 'Stick', null,
      null, 'Stick', null,
    ],
  },
  {
    id: 'shield',
    name: 'Shield',
    category: 'Weapons',
    outputCount: 1,
    description: 'Blocks 100% of standard melee and projectile damage when crouching.',
    grid: [
      'Planks', 'Iron Ingot', 'Planks',
      'Planks', 'Planks', 'Planks',
      null, 'Planks', null,
    ],
  },
  {
    id: 'piston',
    name: 'Piston',
    category: 'Redstone',
    outputCount: 1,
    description: 'Pushes up to 12 blocks in a single direction when powered by Redstone.',
    grid: [
      'Planks', 'Planks', 'Planks',
      'Cobblestone', 'Iron Ingot', 'Cobblestone',
      'Cobblestone', 'Redstone', 'Cobblestone',
    ],
  },
  {
    id: 'enchanting-table',
    name: 'Enchanting Table',
    category: 'Utility',
    outputCount: 1,
    description: 'Spends experience levels and Lapis Lazuli to upgrade tools and armor.',
    grid: [
      null, 'Book', null,
      'Diamond', 'Obsidian', 'Diamond',
      'Obsidian', 'Obsidian', 'Obsidian',
    ],
  },
  {
    id: 'hopper',
    name: 'Hopper',
    category: 'Redstone',
    outputCount: 1,
    description: 'Collects dropped items above it and transfers them into adjacent containers.',
    grid: [
      'Iron Ingot', null, 'Iron Ingot',
      'Iron Ingot', 'Chest', 'Iron Ingot',
      null, 'Iron Ingot', null,
    ],
  },
];

export const TECHNIQUES: Technique[] = [
  {
    id: 'water-bucket-clutch',
    title: 'Water Bucket Clutch (MLG)',
    difficulty: 'Intermediate',
    category: 'Movement',
    summary: 'Negate 100% of fall damage from any height by placing water right before impact.',
    steps: [
      'Equip a full Water Bucket in your hotbar before climbing high terrain.',
      'Look straight down while falling toward a solid block.',
      'Right-click (use item) a split second before touching the ground to place water.',
      'Immediately right-click again after landing to scoop the water back up.',
    ],
  },
  {
    id: 'branch-mining-y11',
    title: 'Optimal Diamond & Ancient Debris Mining',
    difficulty: 'Beginner',
    category: 'Mining',
    summary: 'Maximize rare ore exposure per block broken using strict Y-level coordinates.',
    steps: [
      'Press F3 (Java) or enable coordinates (Bedrock) to check your Y-level.',
      'For Diamonds: Dig down to Y = -58 and carve a 1x2 main tunnel.',
      'Dig 1x2 side branches every 3 blocks to expose every hidden ore vein without wasted effort.',
      'For Ancient Debris: Go to Y = 15 in the Nether and use beds or TNT to clear large pockets.',
    ],
  },
  {
    id: 'crit-chaining',
    title: 'Sprint-Reset Critical Hit Combos',
    difficulty: 'Advanced',
    category: 'Combat',
    summary: 'Deal 150% melee damage while knocking enemies back out of their attack range.',
    steps: [
      'Sprint toward your target and jump just before entering melee range.',
      'Wait until you begin falling downward from the peak of your jump.',
      'Strike the target while falling to trigger critical hit particles.',
      'Briefly release and re-press your forward key (W-tap) after each hit to reset knockback.',
    ],
  },
  {
    id: 'villager-trading-hall',
    title: 'Zombification Discount Loop',
    difficulty: 'Advanced',
    category: 'Farming',
    summary: 'Lower villager trade prices down to 1 Emerald for Mending books and diamond gear.',
    steps: [
      'Switch game difficulty to Hard so villagers convert to Zombie Villagers 100% of the time.',
      'Lock in a villager trade first so their profession and inventory cannot change.',
      'Allow a zombie to infect the villager, then throw a Splash Potion of Weakness at them.',
      'Feed the Zombie Villager a Golden Apple and wait 3 to 5 minutes until cured.',
    ],
  },
];
