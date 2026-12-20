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
  {
    id: 'torch',
    name: 'Torch',
    category: 'Survival',
    outputCount: 4,
    description: 'Emits light level 14 to illuminate caves and prevent hostile mob spawns.',
    grid: [
      null, 'Coal', null,
      null, 'Stick', null,
      null, null, null,
    ],
  },
  {
    id: 'furnace',
    name: 'Furnace',
    category: 'Utility',
    outputCount: 1,
    description: 'Smelts raw ores into ingots, cooks food, and turns sand into glass.',
    grid: [
      'Cobblestone', 'Cobblestone', 'Cobblestone',
      'Cobblestone', null, 'Cobblestone',
      'Cobblestone', 'Cobblestone', 'Cobblestone',
    ],
  },
  {
    id: 'bed',
    name: 'Bed',
    category: 'Survival',
    outputCount: 1,
    description: 'Lets players skip the night and sets their respawn point.',
    grid: [
      null, null, null,
      'Wool', 'Wool', 'Wool',
      'Planks', 'Planks', 'Planks',
    ],
  },
  {
    id: 'bow',
    name: 'Bow',
    category: 'Weapons',
    outputCount: 1,
    description: 'Fires arrows over long distances to eliminate Creepers and Skeletons safely.',
    grid: [
      null, 'Stick', 'String',
      'Stick', null, 'String',
      null, 'Stick', 'String',
    ],
  },
  {
    id: 'bucket',
    name: 'Bucket',
    category: 'Tools',
    outputCount: 1,
    description: 'Carries Water, Lava, Milk, or Powder Snow. Essential for MLG water clutches.',
    grid: [
      null, null, null,
      'Iron Ingot', null, 'Iron Ingot',
      null, 'Iron Ingot', null,
    ],
  },
  {
    id: 'compass',
    name: 'Compass',
    category: 'Tools',
    outputCount: 1,
    description: 'Points directly toward the world spawn point or a bound Lodestone.',
    grid: [
      null, 'Iron Ingot', null,
      'Iron Ingot', 'Redstone', 'Iron Ingot',
      null, 'Iron Ingot', null,
    ],
  },
  {
    id: 'golden-apple',
    name: 'Golden Apple',
    category: 'Survival',
    outputCount: 1,
    description: 'Grants Regeneration II and Absorption hearts. Used to cure Zombie Villagers.',
    grid: [
      'Gold Ingot', 'Gold Ingot', 'Gold Ingot',
      'Gold Ingot', 'Apple', 'Gold Ingot',
      'Gold Ingot', 'Gold Ingot', 'Gold Ingot',
    ],
  },
  {
    id: 'anvil',
    name: 'Anvil',
    category: 'Utility',
    outputCount: 1,
    description: 'Repairs damaged gear, renames items, and combines Enchanted Books.',
    grid: [
      'Iron Block', 'Iron Block', 'Iron Block',
      null, 'Iron Ingot', null,
      'Iron Ingot', 'Iron Ingot', 'Iron Ingot',
    ],
  },
  {
    id: 'redstone-repeater',
    name: 'Redstone Repeater',
    category: 'Redstone',
    outputCount: 1,
    description: 'Refreshes Redstone signal strength back to 15 and adds 1 to 4 ticks of delay.',
    grid: [
      null, null, null,
      'Redstone Torch', 'Redstone', 'Redstone Torch',
      'Stone', 'Stone', 'Stone',
    ],
  },
  {
    id: 'observer',
    name: 'Observer',
    category: 'Redstone',
    outputCount: 1,
    description: 'Emits a brief Redstone pulse whenever the block in front of its face updates.',
    grid: [
      'Cobblestone', 'Cobblestone', 'Cobblestone',
      'Redstone', 'Redstone', 'Nether Quartz',
      'Cobblestone', 'Cobblestone', 'Cobblestone',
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
  {
    id: 'elytra-firework-boosting',
    title: 'Elytra Firework Boosting & Glide Control',
    difficulty: 'Intermediate',
    category: 'Movement',
    summary: 'Travel thousands of blocks across the Overworld or End at high speed using Firework Rockets.',
    steps: [
      'Craft Firework Rockets using only 1 Paper and 1 Gunpowder (never add Firework Stars, or they will explode and damage you mid-air).',
      'Jump from an elevated ledge or double-tap Space while falling to deploy your Elytra wings.',
      'Right-click with a Firework Rocket in hand while aiming slightly above the horizon to gain thrust.',
      'Pitch downward to build momentum, then pull up gently to glide without wasting extra rockets.',
    ],
  },
  {
    id: 'enderman-xp-farm',
    title: 'Enderman XP Farm (Level 30 in 60 Seconds)',
    difficulty: 'Intermediate',
    category: 'Farming',
    summary: 'Build a simple void platform in The End that funnels Endermen into a 1-hit kill chamber.',
    steps: [
      'Bridge at least 128 blocks away from the main End island out over the void using leaves or bottom slabs so Endermen cannot spawn on your bridge.',
      'Build a 25x25 spawning platform at the end of the bridge with a 3x3 drop chute in the center (at least 43 blocks deep).',
      'Spawn an Endermite by throwing Ender Pearls, rename it with a Name Tag, and trap it inside a Minecart 3 blocks above the center drop chute.',
      'Stand at the bottom of the chute with a Sweeping Edge III sword to collect massive XP orbs and Ender Pearls.',
    ],
  },
  {
    id: 'nether-portal-linking',
    title: 'Exact Nether Portal Coordinate Linking',
    difficulty: 'Beginner',
    category: 'Movement',
    summary: 'Connect distant Overworld bases through a Nether highway without portals cross-linking.',
    steps: [
      'Record your Overworld base X and Z coordinates using F3 (Java) or your coordinate overlay (Bedrock).',
      'Divide both your Overworld X and Z numbers by 8 (ignore the Y height unless stacking portals vertically).',
      'Enter the Nether, travel to those exact divided X and Z coordinates, and build your second portal frame there.',
      'Light the new Nether-side portal—both portals will now link cleanly 1-to-1.',
    ],
  },
  {
    id: 'bastion-remnant-raiding',
    title: 'Safe Bastion Remnant & Netherite Upgrade Looting',
    difficulty: 'Advanced',
    category: 'Endgame',
    summary: 'Secure Netherite Upgrade Smithing Templates and Piglin bartering loot without getting swarmed.',
    steps: [
      'Wear at least one piece of Gold Armor before entering so regular Piglins stay neutral.',
      'Eliminate Piglin Brutes from range using a bow or lava bucket first—they ignore Gold Armor and hit extremely hard.',
      'Place a Hopper directly beneath any chest you want to loot, because opening a chest manually angers all nearby Piglins.',
      'Check Treasure Bastion bridge chests for the Netherite Upgrade Smithing Template and duplicate it with 7 Diamonds + 1 Netherrack.',
    ],
  },
  {
    id: 'beacon-pyramid-setup',
    title: 'Full-Power 4-Tier Beacon Pyramid',
    difficulty: 'Intermediate',
    category: 'Endgame',
    summary: 'Unlock Haste II for instant stone mining, plus Speed II, Strength II, and Regeneration.',
    steps: [
      'Gather 164 resource blocks (Iron, Gold, Emerald, or Diamond—any mix works) to build a 4-layer pyramid.',
      'Build the base layer as a 9x9 solid square, followed by 7x7, 5x5, and 3x3 layers centered on top.',
      'Place the Beacon on the single center block of the 3x3 top layer and ensure it has an unobstructed view of the sky.',
      'Feed 1 Iron Ingot into the Beacon UI, select Haste as your primary power, and choose Haste II as your secondary power.',
    ],
  },
  {
    id: 'warden-ancient-city-stealth',
    title: 'Ancient City & Deep Dark Stealth Navigation',
    difficulty: 'Advanced',
    category: 'Mining',
    summary: 'Loot Swift Sneak enchanted books and Echo Shards without triggering a Warden.',
    steps: [
      'Bring at least 2 stacks of Wool blocks and a Hoe (for instant Sculk clearing) before entering the Deep Dark.',
      'Hold Crouch (Sneak) at all times—walking, jumping, or opening chests un-crouched alerts Sculk Sensors.',
      'Surround any chest with Wool blocks before opening it so the lid sound cannot reach nearby Sculk Shriekers.',
      'If a Shrieker triggers 3 times, pillar up or sprint silently away behind Wool walls for 60 seconds until the Warden despawns.',
    ],
  },
  {
    id: 'totem-raid-survival',
    title: 'Pillager Outpost & Raid Totem Farming',
    difficulty: 'Intermediate',
    category: 'Combat',
    summary: 'Trigger controlled Village Raids to farm Totems of Undying and Emeralds.',
    steps: [
      'Defeat a Pillager Captain (carrying an Ominous Banner) at an Outpost to obtain an Ominous Bottle.',
      'Build a 3-block-high wall around a single villager locked safely inside a covered hut with a bed.',
      'Drink the Ominous Bottle near the village to start a Raid and funnel waves through a narrow choke point.',
      'Prioritize Evokers during later waves—each Evoker drops 1 Totem of Undying that saves you from lethal damage when held in your off-hand.',
    ],
  },
  {
    id: 'automatic-composter-bonemeal',
    title: 'Zero-Maintenance Automatic Bone Meal Farm',
    difficulty: 'Beginner',
    category: 'Farming',
    summary: 'Convert excess seeds, kelp, or moss into endless Bone Meal for instant crop and tree growth.',
    steps: [
      'Place a Chest on the ground and attach a Hopper pointing into the back of the Chest.',
      'Place a Composter directly on top of that Hopper, then place a second Hopper on top of the Composter.',
      'Put a Double Chest on top of the upper Hopper and dump all extra seeds, saplings, or kelp inside.',
      'Items feed automatically into the Composter and output finished Bone Meal straight into the bottom Chest.',
    ],
  },

];
