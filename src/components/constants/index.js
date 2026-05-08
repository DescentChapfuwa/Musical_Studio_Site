import {
  Lightbulb,
  Mic2,
  SlidersHorizontal,
  Disc3,
  Rocket,
} from "lucide-react";


const navLinks = [
  {
    id: "/",
    title: "Home",
  },
  {
    id: "/services",
    title: "Services",
  },
  {
    id: "/portfolio",
    title: "Portfolio",
  }
];

const audiences = [
  {
    id: 1,
    image: "/images/music_artist.png",
    subheading : "Are you an artist",
    cta: "Start Recording"
  },
  {
    id: 2,
    image: "/images/business.png",
    subheading : "Are you a business",
    cta: "Get a commercial"
  },
  {
    id: 3,
    image: "/images/creator.png",
    subheading : "Are you a creator",
    cta: "Create a video"
  }
]

const services = [
  {
    id: 1,
    title: "Music Production",
    image: "/images/music_prod.png",
    benefit : "Proffessional quality music production",
  },
  {
    id: 2,
    title: "Creative Development",
    image: "/images/business.png",
    benefit: "Industry level production guidance",
  },
  {
    id: 3,
    title: "Commercial Audio",
    image: "/images/creator.png",
    benefit: "For all your jingles,voiceovers e.t.c",
  },
  {
    id: 4,
    title: "Visual Production",
    image: "/images/creator.png",
    benefit: "Quality video content",
  }
]

const steps = [
  {
    title: "IDEA",
    icon: Lightbulb,
  },
  {
    title: "RECORDING",
    icon: Mic2,
  },
  {
    title: "MIXING",
    icon: SlidersHorizontal,
  },
  {
    title: "MASTERING",
    icon: Disc3,
  },
  {
    title: "RELEASE",
    icon: Rocket,
  },
];

const beatmakingLists = [
  {
    name: "Amapiano",
    country: "South African",
    detail: "Drums and beats",
    price: "$15",
  },
  {
    name: "Hip Hop",
    country: "USA",
    detail: "Western sound",
    price: "$15",
  },
  {
    name: "Dancehall",
    country: "Jamaica",
    detail: "Carribean sound",
    price: "$15",
  },
  {
    name: "Afro Pop",
    country: "Nigeria",
    detail: "African Sound",
    price: "$20",
  },
];

const recordingLists = [
   {
    name: "Amapiano",
    country: "South African",
    detail: "Drums and beats",
    price: "$10",
  },
  {
    name: "Hip Hop",
    country: "USA",
    detail: "Western sound",
    price: "$10",
  },
  {
    name: "Dancehall",
    country: "Jamaica",
    detail: "Carribean sound",
    price: "$10",
  },
  {
    name: "Afro Pop",
    country: "Nigeria",
    detail: "African Sound",
    price: "$15",
  },
];



const graphicLists = [
  "Artist Photoshoot",
  "Weddings,Birthday Posters",
  "Fully customised to your liking",
  "Expertly crfated",
];

const secondGraphicLists = [
  "High Quality Posters",
  "Album Cover Arts",
  "Videography",
  "Lyrical Videos ",
];

const storeInfo = {
  heading: "Where to Find Us",
  address: "456, Raq Blvd. #404, Los Angeles, CA 90210",
  contact: {
    phone: "(555) 987-6543",
    email: "hello@jsmcocktail.com",
  },
};

const openingHours = [
  { day: "Mon–Thu", time: "11:00am – 12am" },
  { day: "Fri", time: "11:00am – 2am" },
  { day: "Sat", time: "9:00am – 2am" },
  { day: "Sun", time: "9:00am – 1am" },
];

const socials = [
  {
    name: "Instagram",
    icon: "/images/insta.png",
    url: "#",
  },
  {
    name: "X (Twitter)",
    icon: "/images/x.png",
    url: "#",
  },
  {
    name: "Facebook",
    icon: "/images/fb.png",
    url: "#",
  },
];

const eventsLists = [
  {
    id: 1,
    name: "Weddings",
    image: "/images/wedding.png",
    title: "Traditional and white weddings",
    description:
      "Make your wedding day memorable with various sounds to light up the mood and keep the energy alive ",
  },
  {
    id: 2,
    name: "Birthday Parties",
    image: "/images/birthday.png",
    title: "Suprise ,Kids,and Welcome  parties",
    description:
      "Make the birthday memorable by selecting the best DJ who has a playlist for every party .",
  },
  {
    id: 3,
    name: "Funerals",
    image: "/images/funeral.png",
    title: "Private or Public Funerals",
    description:
      "Send off your loved ones for the last time with melodiuos angelic playlists that escort them to a better place",
  },
  {
    id: 4,
    name: "Private Parties",
    image: "/images/private_party.png",
    title: "Completely exclusive event",
    description:
      "Have your VIP afterparties or a extremely private event in style with the hottest Dj in Town",
  },
];

export {
  navLinks,
  steps,
  audiences,
  services,
  beatmakingLists,
  recordingLists,
  graphicLists,
  secondGraphicLists,
  openingHours,
  storeInfo,
  socials,
  eventsLists,
};
