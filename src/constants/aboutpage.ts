import natoEncirclement from "@/assets/screenshots/nato-encirclement.jpg";
import stockExchange from "@/assets/screenshots/stock-exchange.jpg";
import mainMenu from "@/assets/screenshots/main-menu.jpg";

export interface WarSystem {
  id: string;
  title: string;
  summary: string;
  detail: string;
  image: string;
  alt: string;
  width: number;
  height: number;
}

export const warSystems: WarSystem[] = [
  {
    id: "frontlines",
    title: "Frontlines, encirclements, and upkeep",
    summary:
      "Draw orders across hills, forests, and river bridges. Each city produces 5 funds/sec while active units cost 1 fund/sec in upkeep unless garrisoned on a city.",
    detail:
      "Command plain infantry, heavy tanks, amphibious ships, or NATO corps counters. Cut off enemy pockets behind the black border line to break morale and capture opposing capitals.",
    image: natoEncirclement,
    alt: "War of Dots tactical battle showing NATO unit counters encircling an enemy pocket near a river",
    width: 1024,
    height: 576,
  },
  {
    id: "market",
    title: "Wartime stock exchange & nations ledger",
    summary:
      "Fund your offensive off the battlefield by trading wartime shares in companies like Dot Iron, Purple Capital, R&B Forge, and TAP Trust.",
    detail:
      "Track share charts in 1, 5, 10, or 50-share lots on the Market tab, then switch to Nations to compare Blue vs. Red territory, cities held, net worth, and treasury.",
    image: stockExchange,
    alt: "War of Dots Stock Exchange UI with Purple Capital price history and Buy/Sell trade size buttons",
    width: 1024,
    height: 576,
  },
  {
    id: "modes",
    title: "30-stage campaign, multiplayer, & custom maps",
    summary:
      "Play Solo Practice, ranked Quick Match, Play Friend lobbies with room codes, a 30-mission Campaign, World mode, or Experiment & Avalanche rulesets.",
    detail:
      "Browse Personal, Liked, Random, and Popular player maps right inside the game, or build your own battlefields and 200x200 unit skins.",
    image: mainMenu,
    alt: "War of Dots play menu showing Solo Practice, Quick Match, Play Friend, Campaign 30/30, World, Community Maps, and Experiment",
    width: 1024,
    height: 576,
  },
];
