import { Event, Meetup, Feature, Statistic } from "@/types";

export const events: Event[] = [
  {
    id: "1",
    title: "Tech Conference 2024",
    description: "Join industry leaders for the latest in technology trends and innovations.",
    link: "/events/tech-conference-2024",
    image: "https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg?auto=compress&cs=tinysrgb&w=800",
    date: "Dec 25, 2024",
    location: "San Francisco, CA"
  },
  {
    id: "2",
    title: "Design Workshop",
    description: "Hands-on workshop covering modern UI/UX design principles and tools.",
    link: "/events/design-workshop",
    image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800",
    date: "Jan 15, 2025",
    location: "New York, NY"
  },
  {
    id: "3",
    title: "Startup Pitch Night",
    description: "Watch innovative startups pitch their ideas to top venture capitalists.",
    link: "/events/startup-pitch-night",
    image: "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=800",
    date: "Jan 20, 2025",
    location: "Austin, TX"
  }
];

export const meetups: Meetup[] = [
  {
    id: "1",
    title: "React Developers Meetup",
    description: "Connect with fellow React developers and share knowledge about the latest features.",
    link: "/meetups/react-developers",
    image: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800",
    date: "Every Tuesday",
    location: "Seattle, WA"
  },
  {
    id: "2",
    title: "Blockchain Enthusiasts",
    description: "Explore the future of decentralized technology and Web3 innovations.",
    link: "/meetups/blockchain-enthusiasts",
    image: "https://images.pexels.com/photos/5980567/pexels-photo-5980567.jpeg?auto=compress&cs=tinysrgb&w=800",
    date: "Every Friday",
    location: "Miami, FL"
  },
  {
    id: "3",
    title: "AI & Machine Learning",
    description: "Dive deep into artificial intelligence and machine learning concepts.",
    link: "/meetups/ai-machine-learning",
    image: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800",
    date: "Every Sunday",
    location: "Boston, MA"
  }
];

export const features: Feature[] = [
  {
    id: "1",
    icon: "Users",
    title: "Connect",
    description: "Meet like-minded individuals and build lasting relationships through shared interests and experiences."
  },
  {
    id: "2",
    icon: "Calendar",
    title: "Create",
    description: "Organize your own events and meetups with our intuitive tools and reach thousands of potential attendees."
  },
  {
    id: "3",
    icon: "Heart",
    title: "Experience",
    description: "Discover unique experiences and activities that match your passions and help you grow personally."
  }
];

export const statistics: Statistic[] = [
  {
    id: "1",
    value: "10K+",
    label: "Active Users"
  },
  {
    id: "2",
    value: "500+",
    label: "Events Monthly"
  },
  {
    id: "3",
    value: "50+",
    label: "Cities"
  },
  {
    id: "4",
    value: "95%",
    label: "Satisfaction Rate"
  }
];

export const placeholders = [
  "Search for events near you...",
  "Find amazing communities...",
  "Discover new experiences...",
  "Connect with like-minded people...",
  "What interests you today?"
];