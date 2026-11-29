import {
  BellRing,
  FileArchive,
  Globe,
  History,
  Infinity as InfinityIcon,
  MonitorPlay,
  ScrollText,
  SlidersHorizontal,
} from "lucide-react";

// Text of the home page. Every statement here must match docs/00-product.md and docs/01-decisions.md.

export const HOME_TITLE = "Premium WordPress Themes, Lifetime Updates | Bochke";
export const HOME_DESCRIPTION =
  "Premium WordPress themes from an independent seller. Pay once per theme, get lifetime updates by download, no subscription. Browse live demos.";

export const STATS = [
  { value: "1×", label: "One payment", note: "Pay once per theme. No subscription, no renewal." },
  { value: "Lifetime", label: "Updates", note: "Every future version is yours to download, free." },
  { value: "Unlimited", label: "Sites", note: "Use a theme on every site you own or build for clients." },
  { value: "0", label: "License keys", note: "Download the .zip and upload it in WordPress. Nothing to activate." },
];

export const FEATURES = [
  {
    icon: InfinityIcon,
    title: "Lifetime updates",
    text: "Buy a WordPress theme once and download every future version of it. There is no renewal fee and no expiry date.",
  },
  {
    icon: FileArchive,
    title: "A plain .zip download",
    text: "Your theme arrives as a standard .zip you upload in WordPress. Download it again whenever you need it.",
  },
  {
    icon: MonitorPlay,
    title: "Try it before you buy",
    text: "Open a theme's live demo in a new tab and click through a real site before you pay anything.",
  },
  {
    icon: ScrollText,
    title: "A changelog for every version",
    text: "Each release lists exactly what changed, on the theme page and in the update email.",
  },
  {
    icon: BellRing,
    title: "Update emails",
    text: "Get an email when a theme you own or favorited has a new version. Switch it off any time in your settings.",
  },
  {
    icon: SlidersHorizontal,
    title: "Clear requirements",
    text: "Every theme page states the minimum WordPress and PHP versions and the latest version it was tested on.",
  },
  {
    icon: Globe,
    title: "Unlimited sites",
    text: "One license covers every site you own or build for a client. No per-site fees.",
  },
  {
    icon: History,
    title: "Old versions stay available",
    text: "Every version you have access to stays in My Themes, so you can roll back if you need to.",
  },
];

export const BUYING_STEPS = [
  {
    title: "Pick a theme",
    text: "Browse by category, check the requirements and open the live demo to see the theme running.",
  },
  {
    title: "Check out in one step",
    text: "One theme, one checkout page. Add a coupon if you have one, then pay by card at a secure checkout.",
  },
  {
    title: "Download your .zip",
    text: "Your theme appears in My Themes as soon as the payment is confirmed. Upload the .zip in WordPress and activate it.",
  },
  {
    title: "Stay up to date",
    text: "When a new version ships you get an email with the changelog. Download it from My Themes, free.",
  },
];

export const INCLUDED = [
  "The theme as a ready-to-upload .zip",
  "Every future version, free, by download",
  "A changelog for each release",
  "An email when a new version is out",
  "Use on unlimited sites you own or build for clients",
  "Minimum WordPress and PHP versions listed up front",
];

export const LIFETIME_MEANS = [
  { title: "What lifetime covers", text: "Every future version of a theme you own, as a free download from My Themes." },
  { title: "How updates arrive", text: "By email and by download. They do not install themselves inside WordPress." },
  { title: "What it does not mean", text: "There are no license keys, and a full refund ends access to that theme." },
];

export const COMPARISON_COLUMNS = ["Bochke", "Subscription theme shops", "Theme marketplaces"];

export const COMPARISON_ROWS = [
  {
    label: "How you pay",
    values: ["One payment per theme", "A recurring monthly or yearly fee", "One payment per item"],
  },
  {
    label: "Updates",
    values: ["Every future version, free, no expiry", "Often only while you stay subscribed", "Depends on each seller"],
  },
  {
    label: "Sites you can use it on",
    values: ["Unlimited sites you own or build for clients", "Depends on the plan", "Depends on the license tier"],
  },
  {
    label: "License keys",
    values: ["None, just a .zip download", "Often required", "Depends on the seller"],
  },
  {
    label: "How updates reach you",
    values: ["Email with changelog, then download", "Often inside WordPress", "Depends on the seller"],
  },
];

export const FAQ_ITEMS = [
  {
    question: "Do I pay once or monthly for a WordPress theme?",
    answer:
      "You pay once per theme. There is no subscription and no renewal fee, and the price on the theme page is the price you pay.",
  },
  {
    question: "What does lifetime updates mean?",
    answer:
      "It means you can download every current and future version of a theme you bought, for free, with no expiry date. A full refund ends access to that theme.",
  },
  {
    question: "How are updates delivered?",
    answer:
      "By email and by download. When a theme you own has a new version, we email you the changelog and you download the new .zip from My Themes. Updates do not install themselves inside WordPress, and there are no license keys to activate.",
  },
  {
    question: "What exactly do I get when I buy a theme?",
    answer:
      "You get the theme as a .zip file that you upload in WordPress, plus every future version of it. The files stay in your account under My Themes, so you can download them again at any time.",
  },
  {
    question: "Can I use a theme on client sites or on more than one site?",
    answer:
      "Yes. Each theme comes with one license that covers unlimited sites that you own or build for clients. Read the full License page for the exact terms.",
  },
  {
    question: "Can I see a theme before I buy it?",
    answer:
      "Yes. Theme pages show screenshots, features and requirements, and the Live demo button opens the theme's demo site in a new tab.",
  },
  {
    question: "Which WordPress version does a theme need?",
    answer:
      "Every theme page lists the minimum WordPress and PHP versions and the latest WordPress version the theme was tested on.",
  },
  {
    question: "What if I need something custom?",
    answer:
      "Bochke also builds custom themes and changes to existing ones. Send a request from the Contact page and we will reply by email.",
  },
  {
    question: "Where do I read about refunds?",
    answer:
      "The Refund policy page explains how refunds work. If a refund is issued in full, access to that theme ends.",
  },
];
