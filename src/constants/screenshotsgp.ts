import natoFrontline from "@/assets/screenshots/nato-frontline.jpg";
import natoEncirclement from "@/assets/screenshots/nato-encirclement.jpg";
import coastalRoads from "@/assets/screenshots/coastal-roads.jpg";
import stockExchange from "@/assets/screenshots/stock-exchange.jpg";
import nationsLedger from "@/assets/screenshots/nations-ledger.jpg";
import communityMaps from "@/assets/screenshots/community-maps.jpg";
import offlineLobby from "@/assets/screenshots/offline-lobby.jpg";
import mainMenu from "@/assets/screenshots/main-menu.jpg";

export interface GameplayScreenshot {
  id: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

export const screenshots: GameplayScreenshot[] = [
  {
    id: "nato-frontline",
    title: "NATO Frontlines",
    caption: "Custom NATO unit skins fighting across canyon ridges and river bridges.",
    src: natoFrontline,
    alt: "War of Dots desert canyon frontline with NATO corps unit counters and attack arrows",
    width: 1024,
    height: 576,
  },
  {
    id: "nato-encirclement",
    title: "Encirclements",
    caption: "Cut off enemy pockets behind the black border line to collapse their supply.",
    src: natoEncirclement,
    alt: "War of Dots encirclement pocket cutting off opposing divisions",
    width: 1024,
    height: 576,
  },
  {
    id: "coastal-roads",
    title: "Road Networks & Coasts",
    caption: "Towns, rail bridges, highways, and amphibious flanks across large coastal maps.",
    src: coastalRoads,
    alt: "War of Dots coastal road network map with islands and multiple fronts",
    width: 1024,
    height: 576,
  },
  {
    id: "stock-exchange",
    title: "War Stock Exchange",
    caption: "Buy and sell shares in Dot Iron, Purple Capital, and R&B Forge while the war unfolds.",
    src: stockExchange,
    alt: "War of Dots in-game Stock Exchange screen showing Purple Capital share price chart and Buy/Sell controls",
    width: 1024,
    height: 576,
  },
  {
    id: "nations-ledger",
    title: "Nations Ledger",
    caption: "Compare Blue vs. Red territory, cities held, treasury, net worth, and player totals.",
    src: nationsLedger,
    alt: "War of Dots Nations comparison ledger showing Blue 72.4% vs Red 27.6% territory and treasury stats",
    width: 1024,
    height: 576,
  },
  {
    id: "community-maps",
    title: "Community Maps",
    caption: "Browse Personal, Liked, Random, and Popular player-built maps or search by ID.",
    src: communityMaps,
    alt: "War of Dots Community Maps browser showing map2 by volka on a US map",
    width: 1024,
    height: 576,
  },
  {
    id: "offline-lobby",
    title: "Skirmish Lobby",
    caption: "Pick 1-vs-1, 3-player, 4-player, Experiment, or Avalanche modes and reorder spawns.",
    src: offlineLobby,
    alt: "War of Dots Offline skirmish lobby with game modes and map selector",
    width: 1024,
    height: 576,
  },
  {
    id: "main-menu",
    title: "Play Menu & Campaign",
    caption: "Jump into Solo Practice, Quick Match, Play Friend rooms, or the 30-stage Campaign.",
    src: mainMenu,
    alt: "War of Dots main menu with Solo Practice, Quick Match, Play Friend, Campaign, World, Community Maps, and Experiment",
    width: 1024,
    height: 576,
  },
];
