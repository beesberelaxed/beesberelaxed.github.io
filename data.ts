import { Project, Review } from './types';

export const projects: Project[] = [
  {
    id: 1,
    title: "Stockade Perimeter Security",
    category: "Fencing",
    location: "Fairoaks Lane, Oxshott",
    description: "Extra-high 2.1m closeboard installation for a private estate boundary. Features reinforced concrete godfather posts for maximum stability.",
    image: "https://oxshottfencing.co.uk/wp-content/uploads/2023/04/IMG_4221-scaled.jpg",
    materials: ["Concrete Godfather Posts", "High-Spec Larch Boards", "Steel Reinforced Joists"],
    isVisible: true
  },
  {
    id: 2,
    title: "Bespoke Tongue & Groove Gate",
    category: "Gates",
    location: "Oxshott",
    description: "Hand-crafted tongue and groove gate with premium ironmongery. Designed for security and aesthetic appeal.",
    image: "https://oxshottfencing.co.uk/wp-content/uploads/2023/04/LB-TG-Gate-rotated.jpg",
    materials: ["Tongue & Groove Timber", "Galvanized Hinges", "Security Lock"],
    isVisible: true
  },
  {
    id: 3,
    title: "Traditional Picket Gate",
    category: "Gates",
    location: "Cobham",
    description: "Charming picket gate to match existing fencing. Finished with a high-quality weather-resistant treatment.",
    image: "https://oxshottfencing.co.uk/wp-content/uploads/2023/04/Picket-Gate-1-2.jpg",
    materials: ["Planed Timber", "Rounded Tops", "Heavy Duty Latch"],
    isVisible: true
  },
  {
    id: 4,
    title: "Grand Entrance Gate",
    category: "Gates",
    location: "Esher",
    description: "Imposing solid timber entrance gate providing maximum privacy and security for the driveway.",
    image: "https://oxshottfencing.co.uk/wp-content/uploads/2023/04/Gate-1-scaled.jpg",
    materials: ["Solid Oak", "Automated Opening Compatible", "Steel Frame"],
    isVisible: true
  },
  {
    id: 5,
    title: "Composite Fencing Solution",
    category: "Fencing",
    location: "Leatherhead",
    description: "Low maintenance composite fencing in a modern grey finish. Rot-proof and fade-resistant for long-lasting beauty.",
    image: "https://oxshottfencing.co.uk/wp-content/uploads/2023/04/Composite-4.jpg",
    materials: ["Composite Boards", "Aluminium Posts", "Grey Finish"],
    isVisible: true
  },
  {
    id: 6,
    title: "Double Slatted Screen",
    category: "Fencing",
    location: "Fetcham",
    description: "Double-sided slatted fencing for privacy from both sides. Contemporary design allowing wind to pass through.",
    image: "https://oxshottfencing.co.uk/wp-content/uploads/2023/04/Double-slatted-Fetcham-1-rotated.jpg",
    materials: ["Red Cedar", "Double Sided", "Hidden Fixings"],
    isVisible: true
  },
  {
    id: 7,
    title: "Decorative Panel Fencing",
    category: "Fencing",
    location: "Oxshott",
    description: "High-quality decorative panels adding a touch of elegance to the garden boundary.",
    image: "https://oxshottfencing.co.uk/wp-content/uploads/2023/04/JJ-6-rotated.jpg",
    materials: ["Decorative Panels", "Slotted Posts", "Gravel Boards"],
    isVisible: true
  }
];

export const initialReviews: Review[] = [
  {
    id: 1,
    name: "Sarah Jenkins",
    location: "Oxshott",
    text: "Absolutely delighted with our new closeboard fence. Mark & Kate were professional, tidy, and the quality is outstanding. Highly recommend their family team.",
    stars: 5
  },
  {
    id: 2,
    name: "David Thompson",
    location: "Cobham",
    text: "Needed a storm-damaged fence replaced urgently. Trustworthy and quick. Good to find a trade that sticks to what they know best.",
    stars: 5
  },
  {
    id: 3,
    name: "Mr. & Mrs. Clarke",
    location: "Esher",
    text: "Great advice on bespoke gates. Installation was seamless. Highly valued craftsmanship by a local family team.",
    stars: 5
  }
];
