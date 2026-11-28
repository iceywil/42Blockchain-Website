import { Users, Rocket, Building2, Globe } from "lucide-react";
import {
  binance,
  bpi,
  ledger,
  ripple,
  scaleway,
  solana,
  starknet,
} from "@/public";
import { LinkedIn } from "@/components/svg/linkedin";
import { Twitter } from "@/components/svg/twitter";
import { Discord } from "@/components/svg/discord";
import { Email } from "@/components/svg/email";
import { YouTube } from "@/components/svg/youtube";
import { Zealy } from "@/components/svg/zealy";

export const stats = [
  { label: "Members", value: 2063, icon: Users },
  { label: "Countries", value: "30+", icon: Globe },
  { label: "Projects", value: "20+", icon: Rocket },
  { label: "Partners", value: "10+", icon: Building2 },
];

export const navLinks = [
  { label: "Home", href: "/#hero" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
  { label: "Events", href: "/events" },
];

export const partnerLogos = [
  { logo: binance, alt: "Binance" },
  { logo: bpi, alt: "BPI" },
  { logo: ledger, alt: "Ledger" },
  { logo: ripple, alt: "Ripple" },
  { logo: scaleway, alt: "Scaleway" },
  { logo: solana, alt: "Solana" },
  { logo: starknet, alt: "Starknet" },
];

export const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/42blockchain/",
    icon: <LinkedIn />,
  },
  {
    label: "Twitter",
    href: "https://twitter.com/42Blockchain_",
    icon: <Twitter />,
  },
  {
    label: "Discord",
    href: "https://discord.gg/2NKXT7X8pe",
    icon: <Discord />,
  },
  {
    label: "Email",
    href: "mailto:info@42blockchain.com",
    icon: <Email />,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@42blockchain",
    icon: <YouTube />,
  },
  {
    label: "Zealy",
    href: "https://zealy.io/c/42blockchain",
    icon: <Zealy />,
  },
];

export const eventsList = [
  {
    id: 41,
    title: "OKX in Paris at Station F",
    date: "11/2026",
    description:
      "An evening with the founders of Morpho, Kiln, Spiko, Bubblemaps and Merov, and a new partnership signed",
    image: "/event/okx_paris_2026.jpg",
    link: "https://luma.com/l27el96p",
  },
  {
    id: 40,
    title: "🏆 UBC 2026: Agentic Payments & AI Track Winner",
    date: "11/2026",
    description:
      "Our members won their track at the University Blockchain Conference with ArcHive, all the way to the finals at UT Austin",
    image: "/event/ubc_2026.jpg",
    link: "https://devpost.com/software/archive-tkvwhb",
  },
  {
    id: 39,
    title: "Path to Subnet Owner Announcement",
    date: "11/2026",
    description:
      "At the BDE afterwork, we unveiled our series of three Bittensor workshops, from a first miner to running a subnet",
    image: "/event/path_to_subnet_2026.jpg",
  },
  {
    id: 38,
    title: "Talk: How to Get Your Project Funded, with 50 Partners",
    date: "10/2026",
    description:
      "A talk, Q&A and cocktail with the Paris VC and accelerator 50 Partners, in the Damogran room at 42 Paris",
    image: "/event/talk_50partners_2026.jpg",
    link: "https://luma.com/so48y9da",
  },
  {
    id: 37,
    title: "Road to HackMeridian with Stellar",
    date: "10/2026",
    description:
      "An online Stellar workshop and hack week on our e-learning platform, then our builders headed to HackMeridian in Lisbon",
    image: "/event/hackmeridian_2026.jpg",
    link: "https://luma.com/ag4d8lf5",
  },
  {
    id: 36,
    title: "Students at Op3n by Ledger N3XT",
    date: "10/2026",
    description:
      "Two days at Ledger HQ with 13 university blockchain clubs: private hackathon, Ledger Donjon workshop and panels",
    image: "/event/ledger_op3n_2026.jpg",
  },
  {
    id: 35,
    title: "42Blockchain E-learning Launch",
    date: "06/2026",
    description:
      "Official launch of our e-learning platform in the Xavier Niel amphitheatre, sponsored by Ledger, with a live demo and a dev bounty",
    image: "/event/elearning_launch_2026.jpg",
    link: "https://elearning-42bc.xyz",
  },
  {
    id: 34,
    title: "Proof of Talk 2026",
    date: "06/2026",
    description: "Our members joined Proof of Talk as guests at the Louvre Palace",
    image: "/event/proof_of_talk_2026.jpg",
  },
  {
    id: 33,
    title: "Bittensor Ecosystem Meetup with taogalaxy",
    date: "06/2026",
    description:
      "Talks by the founders of Score (subnet 44), Bitstarter and taogalaxy at 42 Paris, followed by an afterwork",
    image: "/event/bittensor_taogalaxy_2026.jpg",
    link: "https://luma.com/9dxbko6d",
  },
  {
    id: 32,
    title: "Web3 & Blockchain Introduction Web-Conference",
    date: "05/2026",
    description:
      "An online introduction to blockchain, Ethereum and the missions of the association, open to everyone",
    image: "/event/webconf_web3_2026.jpg",
    link: "https://youtu.be/5FGJ8ZF5M24",
  },
  {
    id: 31,
    title: "42 Paris Associations Forum",
    date: "04/2026",
    description:
      "We presented 42Blockchain on stage and met the new students at our stand",
    image: "/event/forum_asso_2026.jpg",
  },
  {
    id: 30,
    title: "Paris Blockchain Week 2026",
    date: "04/2026",
    description:
      "Free tickets for our members, partnership meetings and side events around the Carrousel du Louvre",
    image: "/event/pbw_2026.jpg",
  },
  {
    id: 29,
    title: "Hack the Block: Paris Blockchain Week Hackathon",
    date: "04/2026",
    description:
      "Our team built CORLens, an XRPL payment corridor audit tool, later selected for the XRPL Commons Glow program",
    image: "/event/hack_the_block_2026.jpg",
    link: "https://hackathons.xrpl-commons.org/projects",
  },
  {
    id: 28,
    title: "Ledger x 42Blockchain @42Paris!",
    date: "06/2025",
    description:
      "🛡️ Ledger pulled up to 42 Paris! 100+ members joined for talks on crypto security, a rooftop BBQ, giveaways, and sunset vibes with the community",
    image: "/event/ledger_2025.png",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7339690373146898432",
  },
  {
    id: 27,
    title: "Solana Presentation + Coding Session",
    date: "05/2025",
    description:
      "A warm and beginner-friendly evening at 42 Paris — new faces got to explore Solana and Web3",
    image: "/event/solana_presentation_2025.jpg",
  },
  {
    id: 26,
    title: "💰 The 42Blockchain mafia just robbed the PBW Hackathon!",
    date: "04/2025",
    description:
      "7 out of 9 prizes were won by 42Blockchain members, earning more than $15,000 in just one weekend",
    image: "/event/pbw_2025.jpeg",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7316416575551537152",
  },
  {
    id: 25,
    title: "Solana Dev Series 5/5",
    date: "03/2025",
    description:
      "🏁 Final session of our Rust + Solana workshop series — members built real dApps and leveled up their dev skills",
    image: "/event/solana_dev_series_part_5.jpeg",
    link: "https://x.com/SuperteamFRANCE/status/1892997719591133574",
  },
  {
    id: 24,
    title: "Solana Dev Series 2/5",
    date: "02/2025",
    description:
      "Diving into Rust + Solana Workshop — smart contract, logic and tooling",
    image: "/event/solana_dev_series_part_2.jpeg",
    link: "https://x.com/SuperteamFRANCE/status/1883515101459665057",
  },
  {
    id: 23,
    title: "Kiln Hackathon",
    date: "02/2025",
    description:
      "🔥 5 prizes won, 50+ members competing — 42Blockchain made serious noise at Kiln Hackathon",
    image: "/event/kiln_hackathon.jpeg",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7297939020255248385",
  },
  {
    id: 22,
    title: "Starknet Winter Hackathon Build Station",
    date: "01/2025",
    description: "Intensive Starknet build station with top-tier mentorship",
    image: "/event/starknet_winter_hackathon.png",
  },
  {
    id: 21,
    title: "Starknet Berlin Hackathon at 42 Berlin",
    date: "12/2024",
    description:
      "42Blockchain hosted and led Starknet Berlin Hackathon — onboarding new German devs",
    image: "/event/starknet_berlin_hackathon.jpeg",
    link: "https://x.com/mihej_eth/status/1863979581906072042",
  },
  {
    id: 20,
    title: "AI Agents Night with Solana",
    date: "11/2024",
    description:
      "🤖 130+ participants, one wild night of AI x Solana demos, talks, and hacking in Paris",
    image: "/event/solana_ai_agent.jpeg",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7290652292029063170",
  },
  {
    id: 19,
    title: "ETH Global Hackathon Bangkok",
    date: "11/2024",
    description:
      "Our members repped hard at ETHGlobal Bangkok with over $20,000 in prizes",
    image: "/event/eth_global_bangkok.png",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7270068330902798337",
  },
  {
    id: 18,
    title: "Algorand Hackathon",
    date: "11/2024",
    description:
      "💰 $20,000 in prizes, full house at 42 Paris — we hosted the biggest Algorand event in France",
    image: "/event/algorand_hackathon.jpeg",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7259603572533727234",
  },
  {
    id: 17,
    title: "Kiln Conference",
    date: "11/2024",
    description:
      "Our members got the best of introduction into the future of staking at the Kiln Conference",
    image: "/event/kiln_conference.jpeg",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7264296882028351488",
  },
  {
    id: 16,
    title: "ICP Online Workshop",
    date: "11/2024",
    description:
      "Crash course into the Internet Computer Protocol — exploring ICP and its ecosystem",
    image: "/event/icp_workshop.jpeg",
  },
  {
    id: 15,
    title: "How to Win a Hackathon",
    date: "11/2024",
    description: "Masterclass from $50,000+ winners on hackathon",
    image: "/event/workshop_web3_hackathon.jpeg",
    link: "https://youtu.be/POULsJyOqqE?si=j4JRvegHkbc-unXw",
  },
  {
    id: 14,
    title: "Solana Pitch Deck Workshop",
    date: "11/2024",
    description:
      "Our members learned to craft pitch decks and deliver like pros",
    image: "/event/solana_pitch.jpeg",
  },
  {
    id: 13,
    title: "ETHGlobal Hackathon Singapore",
    date: "10/2024",
    description:
      "💰 $30,000+ in prizes — new all-time record for our community at ETHGlobal SG 🎯",
    image: "/event/eth_global_singapore.jpeg",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7245030753032450049",
  },
  {
    id: 12,
    title: "Singapore Token2049 & Solana Breakpoint",
    date: "10/2024",
    description:
      "✈️ We brought 20 members across the world to Singapore for TOKEN2049, Solana Breakpoint and ETHGlobal",
    image: "/event/singapore.jpeg",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7245357834886877185",
  },
  {
    id: 11,
    title: "Solana Rust Bootcamp",
    date: "09/2024",
    description:
      "From zero to Solana dev — our members learned so much about Rust and Solana",
    image: "/event/solana_rust_bootcamp.jpeg",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7239567512693059584",
  },
  {
    id: 10,
    title: "Solana Colosseum Opening at 42 Tokyo",
    date: "09/2024",
    description:
      "Solana’s biggest hackathon opening in Japan, hosted with pride at 42 Tokyo",
    image: "/event/solana_colosseum_opening_tokyo.jpeg",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7240360835150204928",
  },
  {
    id: 9,
    title: "Solana Colosseum Opening at 42 Paris",
    date: "09/2024",
    description:
      "Opening the biggest Solana Hackathon with Superteam FR — 100+ builders gathered in Paris",
    image: "/event/solana_colosseum_opening.jpeg",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7237397743537696768",
  },
  {
    id: 8,
    title: "ETHGlobal Hackathon Brussels",
    date: "07/2024",
    description:
      "💰 $15,000+ in prizes, multiple podiums — Huge demonstration of our members",
    image: "/event/eth_global_brussels.jpg",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7239567512693059584",
  },
  {
    id: 7,
    title: "EthCC Brussels",
    date: "07/2024",
    description: "First ETHCC together, 50+ members, pure fun in Brussels",
    image: "/event/ethcc_brussels.jpg",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7239567512693059584",
  },
  {
    id: 6,
    title: "Starknet Hackathon Build Station",
    date: "06/2024",
    description:
      "A Starknet build session to follow our members during the hackathon",
    image: "/event/starknet_build_station.jpeg",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7239567512693059584",
  },
  {
    id: 5,
    title: "Starknet Bootcamp",
    date: "05/2024",
    description: "Intensive Starknet bootcamp to onboard and upskill new devs",
    image: "/event/starknet_bootcamp.jpg",
  },
  {
    id: 4,
    title: "Station F Visit",
    date: "04/2024",
    description:
      "We visited Station F with our members — the heart of the French Startup",
    image: "/event/station_f.jpg",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7239567512693059584",
  },
  {
    id: 3,
    title: "Paris Blockchain Week Hackathon",
    date: "04/2024",
    description: "Both prizes taken by our members, crushing the PBW Hackathon",
    image: "/event/pbw_hackathon.jpg",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7239567512693059584",
  },
  {
    id: 2,
    title: "Solidity Bootcamp",
    date: "03/2024",
    description:
      "Our first Solidity Bootcamp was fire — Ethereum development fundamentals",
    image: "/event/solidity_workshop.jpg",
  },
  {
    id: 1,
    title: "42Blockchain Reborn",
    date: "03/2024",
    description:
      "The comeback of 42Blockchain — 80+ students, a new generation of builders",
    image: "/event/solidity_workshop_2.jpg",
  },
];
