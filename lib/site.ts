export const agent = {
  name: "Abdullah Mumtaz",
  title: "REALTOR®",
  team: "Team ROVI at REAL Broker, LLC",
  tagline: "Beyond Real Estate with Service and Expertise!",
  phone: "(813) 326-3409",
  phoneHref: "tel:+18133263409",
  email: "amumtaz@rovihomes.com",
  office: "8433 Enterprise Cir, Ste 1000",
  city: "Bradenton, FL 34202",
  market: "Tampa Bay",
  marketLine: "Tampa, Bradenton & the Gulf Coast",
  languages: ["English", "Hindi", "Punjabi", "Urdu"],
  specialties: ["Buyer's Agent", "Listing Agent", "Relocation"],
  licensed: "Florida",
  license: "Florida",
  years: "3",
  sales: "28",
  rating: "5.0",
  reviewCount: "14",
  brokerage:
    "Team ROVI is a team of independent licensed real estate agents at REAL Broker, LLC, 39899 Balentine Drive, Newark, CA 94560. All real estate services are provided through REAL Broker, LLC. Team ROVI is not itself a licensed brokerage.",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/listings", label: "Listings" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const unsplash = (id: string, width = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;

export const blurDataURL =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAASABIAAD/4QBMRXhpZgAATU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAEKADAAQAAAABAAAAEAAAAAD/7QA4UGhvdG9zaG9wIDMuMAA4QklNBAQAAAAAAAA4QklNBCUAAAAAABDUHYzZjwCyBOmACZjs+EJ+/8AAEQgAEAAQAwEiAAIRAQMRAf/EAB8AAAEFAQEBAQEBAAAAAAAAAAABAgMEBQYHCAkKC//EALUQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkoNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+v/EAB8BAAMBAQEBAQEBAQEAAAAAAAABAgMEBQYHCAkKC//EALURAAIBAgQEAwQHBQQEAAECdwABAgMRBAUhMQYSQVEHYXETIjKBCBRCkaGxwQkjM1LwFWJy0QoWJDThJfEXGBkaJicoKSo1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoKDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6ery8/T19vf4+fr/2wBDAAICAgICAwICAwUDAwMFBgUFBQUGCAYGBgYGCAoICAgICAgKCgoKCgoKCgwMDAwMDA4ODg4ODw8PDw8PDw8PD//bAEMBAgICBAQEBwQEBxALCQsQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEP/dAAQAAf/aAAwDAQACEQMRAD8A/bCiiigD/9k=";

export const images = {
  hero: unsplash("photo-1613490493576-7fde63acd811", 2400),
  lifestyle: unsplash("photo-1600210492486-724fe5c67fb0", 1600),
  interior: unsplash("photo-1600607687939-ce8a6c25118c", 1600),
};

// Cinematic home tour video for scroll-scrub section
export const storyVideo = {
  src: "/story-video.mp4",
  poster: unsplash("photo-1600585154340-be6161a56a0c", 1920),
};

export const storyChapters = [
  {
    progress: [0.0, 0.22] as [number, number],
    headline: "Every home has a story",
    subline: "A place where memories are made, mornings begin, and life unfolds.",
  },
  {
    progress: [0.26, 0.46] as [number, number],
    headline: "Find the one that's yours",
    subline: "Not just the right price or the right rooms — the right fit for your life.",
  },
  {
    progress: [0.50, 0.70] as [number, number],
    headline: "With guidance you can trust",
    subline: "Honest advice, no pressure, and a process that stays calm from start to close.",
  },
  {
    progress: [0.74, 0.96] as [number, number],
    headline: "Let's write the next chapter",
    subline: "Ready when you are.",
    cta: true,
  },
];

export const heroSlides = [
  {
    src: unsplash("photo-1613490493576-7fde63acd811", 2400),
    alt: "A modern Tampa Bay home with a pool",
  },
  {
    src: unsplash("photo-1613977257363-707ba9348227", 2400),
    alt: "A white villa with a courtyard and palms",
  },
  {
    src: unsplash("photo-1600607687939-ce8a6c25118c", 2400),
    alt: "A sunlit living room with tall windows",
  },
  {
    src: unsplash("photo-1605276374104-dee2a0ed3cd6", 2400),
    alt: "A contemporary home at dusk",
  },
];

export type Listing = {
  id: string;
  address: string;
  city: string;
  price: string;
  beds: number;
  baths: number;
  sqft: string;
  type: string;
  image: string;
  featured: boolean;
};

export const listings: Listing[] = [
  {
    id: "south-tampa",
    address: "4212 W Bay Vista Avenue",
    city: "Tampa, FL",
    price: "$689,000",
    beds: 4,
    baths: 3,
    sqft: "2,180",
    type: "Single family",
    image: unsplash("photo-1600596542815-ffad4c1539a9"),
    featured: true,
  },
  {
    id: "st-pete",
    address: "1845 16th Street N",
    city: "St. Petersburg, FL",
    price: "$525,000",
    beds: 3,
    baths: 2,
    sqft: "1,640",
    type: "Single family",
    image: unsplash("photo-1564013799919-ab600027ffc6"),
    featured: true,
  },
  {
    id: "lakewood-ranch",
    address: "11724 Twilight Drive",
    city: "Lakewood Ranch, FL",
    price: "$749,000",
    beds: 4,
    baths: 3,
    sqft: "2,460",
    type: "Single family",
    image: unsplash("photo-1600585154340-be6161a56a0c"),
    featured: true,
  },
  {
    id: "bradenton",
    address: "6808 9th Avenue NW",
    city: "Bradenton, FL",
    price: "$429,000",
    beds: 3,
    baths: 2,
    sqft: "1,520",
    type: "Single family",
    image: unsplash("photo-1570129477492-45c003edd2be"),
    featured: true,
  },
  {
    id: "clearwater",
    address: "312 Palm Island Drive",
    city: "Clearwater, FL",
    price: "$815,000",
    beds: 4,
    baths: 3,
    sqft: "2,090",
    type: "Single family",
    image: unsplash("photo-1512917774080-9991f1c4c750"),
    featured: true,
  },
  {
    id: "sarasota",
    address: "2240 Siesta Drive",
    city: "Sarasota, FL",
    price: "$595,000",
    beds: 3,
    baths: 2,
    sqft: "1,780",
    type: "Single family",
    image: unsplash("photo-1582268611958-ebfd161ef9cf"),
    featured: true,
  },
];

export const communities = [
  {
    name: "Tampa",
    note: "City energy, river walks, and neighborhoods that live differently block by block",
    image: unsplash("photo-1477959858617-67f85cf4f1df"),
  },
  {
    name: "St. Petersburg",
    note: "Waterfront parks, downtown, and a slower Gulf pace",
    image: unsplash("photo-1507525428034-b723cf961d3e"),
  },
  {
    name: "Bradenton",
    note: "Hometown base, river and Gulf access",
    image: unsplash("photo-1499793983690-e29da59ef1c2"),
  },
  {
    name: "Lakewood Ranch",
    note: "Master-planned living, clubs, and trails",
    image: unsplash("photo-1600585154526-990dced4db0d"),
  },
  {
    name: "Clearwater",
    note: "Beach days, causeways, and year-round light",
    image: unsplash("photo-1559827260-dc66d52bef19"),
  },
  {
    name: "Sarasota",
    note: "Arts, bayfront, and a quieter Gulf Coast rhythm",
    image: unsplash("photo-1512917774080-9991f1c4c750"),
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Listen before listing",
    body: "Where you are headed and when shapes everything else. We start with your next move, not a search alert.",
  },
  {
    number: "02",
    title: "Study the house, not just the comps",
    body: "Condition, neighborhood rhythm, and how the home actually lives matter as much as the number on the sheet.",
  },
  {
    number: "03",
    title: "Show what fits",
    body: "I will tell you when to move forward, and I will tell you when to wait. The goal is a decision you can keep.",
  },
  {
    number: "04",
    title: "Coordinate through closing",
    body: "Lenders, inspections, deadlines, and the quiet details in between. You get a clear plan and a calm process.",
  },
];

export const reviews = [
  {
    quote:
      "Abdullah is a fantastic person. We were randomly placed together by Zillow so there were zero expectations. After meeting him we knew we wanted to stick with him. He’s professional, energetic, kind, and a pleasure to spend time with. He showed us many houses in a short period of time and kept a keen eye toward the market and what we needed as a family.",
    name: "Peter Shaw",
    place: "Zillow",
  },
  {
    quote:
      "During the whole experience, Abdullah felt more like a friend than someone who was trying to sell a home. He understood my needs and would share his opinion based on what he thought would benefit me. Even on days when he was busy, that wouldn’t stop him from responding. I would recommend him to everyone.",
    name: "Phaneth Son",
    place: "Zillow",
  },
  {
    quote:
      "Abdullah did an excellent job guiding and walking me through the rental process. His quick responsiveness and friendly demeanor made it easy to approach and consult him. Abdullah and I remained connected and he is always first on my list when I refer agents.",
    name: "Adam",
    place: "Zillow",
  },
  {
    quote:
      "My experience with Abdullah was nothing short of excellent. Their professionalism, expertise, and dedication made my home buying journey a very smooth and successful process. For anyone looking for a responsive, smart, and reliable agent, I would highly recommend Abdullah.",
    name: "Adil Shahzad",
    place: "Zillow",
  },
];
