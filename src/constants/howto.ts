import tutorial1 from '@/assets/tutorials/tutorial1.png';
import tutorial2 from '@/assets/tutorials/tutorial2.png';
import tutorial3 from '@/assets/tutorials/tutorial3.png';
import tutorial4 from '@/assets/tutorials/tutorial4.png';
import tutorial5 from '@/assets/tutorials/tutorial5.png';

import skin1 from '@/assets/skins/skin1.png';
import skin2 from '@/assets/skins/skin2.png';
import skin3 from '@/assets/skins/skin3.png';
import skin4 from '@/assets/skins/skin4.png';

export interface ManualStep {
  title: string;
  content: string;
  image: string;
  width: number;
  height: number;
}

export const tutorialSections: ManualStep[] = [
  {
    title: 'The Goal',
    content:
      "Capture your opponent's cities (yellow dots) and capital (yellow star with a colored flag) by positioning your units directly on top of them. Matches support up to 4 players depending on the mode—to win, hold every enemy capital plus 80% of each opponent's cities.",
    image: tutorial4,
    width: 530,
    height: 587,
  },
  {
    title: 'Light Infantry vs. Heavy Tanks',
    content:
      'You command two ground unit classes: plain-colored Light Infantry (faster and cheaper) and Heavy Tanks marked with an oval tread ring (higher health and damage). Both track health and morale, which directly affect combat damage. Units low on health visibly fracture before breaking.',
    image: tutorial1,
    width: 879,
    height: 563,
  },
  {
    title: 'Amphibious Naval Crossings',
    content:
      'Move infantry or tanks into water to transform them into ships and launch sea invasions behind enemy lines. Transformation takes time, and once at sea, ships steadily lose health over time—plan the landing before your fleet erodes.',
    image: tutorial5,
    width: 1145,
    height: 515,
  },
  {
    title: 'Economy & Unit Upkeep',
    content:
      'Every city generates 5 funds per second. Spending funds deploys new units, and every active unit costs 1 fund per second in upkeep—except units standing directly on top of a friendly city. One city cleanly sustains five active field units.',
    image: tutorial3,
    width: 426,
    height: 359,
  },
  {
    title: 'Winning Battles',
    content:
      'Avoid head-on meatgrinders when outnumbered. Bait enemy squads into bad terrain, encircle isolated units, concentrate numbers on weak flanks, and protect your high-income cities so your frontline never stalls.',
    image: tutorial2,
    width: 633,
    height: 586,
  },
];

export const customizationSections: ManualStep[] = [
  {
    title: 'Open the Map Editor',
    content:
      'Create new battlegrounds from scratch or remix existing layouts to test specific scenarios. The map editor opens directly from the top-right corner of the game menu.',
    image: tutorial1,
    width: 879,
    height: 563,
  },
  {
    title: 'Sculpt Terrain',
    content:
      'Paint mountains, forests, rivers, and plains to control movement lanes and sightlines. Choke points and river bridges determine where armies stack and where amphibious raids matter.',
    image: tutorial3,
    width: 426,
    height: 359,
  },
  {
    title: 'Place Starting Units',
    content:
      'Populate frontlines with infantry and armored divisions to build custom puzzles, historical recreations, or asymmetric ambush scenarios.',
    image: tutorial5,
    width: 1145,
    height: 515,
  },
  {
    title: 'Position Cities & Capitals',
    content:
      'Place cities and capitals to anchor the map economy. Every city you add shifts the 5 funds/sec balance and decides which regions teams fight hardest to control.',
    image: tutorial4,
    width: 530,
    height: 587,
  },
];

export const skinCustomizationSections: ManualStep[] = [
  {
    title: 'Base Dot (100% Health)',
    content:
      'Start with a 256x256 canvas, crop your artwork into a circle, add a 16-18px outer ring, and save it. This full-health dot becomes the template for every damaged variant.',
    image: skin1,
    width: 1599,
    height: 814,
  },
  {
    title: 'Medium Health Orb (50% Health)',
    content:
      'Layer the broken-dot reference over your full-health orb to represent half HP. Clean up stray edge artifacts and export as inf2_nameofskin or tank2_nameofskin.',
    image: skin2,
    width: 1599,
    height: 815,
  },
  {
    title: 'Low Health Orb (25% Health)',
    content:
      'Apply the heavy-damage broken reference for quarter-health units, clean up artifacts, and save as inf1_nameofskin or tank1_nameofskin.',
    image: skin3,
    width: 1599,
    height: 811,
  },
  {
    title: 'Resize Full Health Orb for In-Game Use',
    content:
      'Resize the finished 100% health orb to 200x200 pixels so it matches the game sprite sheet, and save it as inf_nameofskin or tank_nameofskin.',
    image: skin4,
    width: 1599,
    height: 823,
  },
];
