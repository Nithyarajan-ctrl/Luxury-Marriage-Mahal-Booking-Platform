export interface Venue {
  id: number
  name: string
  location: string
  city: string
  capacity: number
  price: number
  rating: number
  reviews: number
  image: string
  images: string[]
  tags: string[]
  available: boolean
  description: string
  amenities: string[]
  highlights: string[]
}

export interface Package {
  id: string
  name: string
  price: number
  color: string
  gradient: string
  icon: string
  description: string
  features: string[]
  popular?: boolean
}

export interface Testimonial {
  id: number
  name: string
  location: string
  venue: string
  rating: number
  text: string
  avatar: string
  date: string
}

export interface GalleryImage {
  id: number
  url: string
  alt: string
  height: 'tall' | 'short' | 'medium'
}

export const venues: Venue[] = [
  {
    id: 1,
    name: "The Grand Maharaja Palace",
    location: "Juhu, Mumbai, Maharashtra",
    city: "Mumbai",
    capacity: 1500,
    price: 250000,
    rating: 4.9,
    reviews: 284,
    image: "https://images.unsplash.com/photo-1747041807225-722af454c719?w=800&h=560&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1747041807225-722af454c719?w=1400&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1605374180794-204296e6df5b?w=1400&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1525441273400-056e9c7517b3?w=1400&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1531762948975-73032b7b61f4?w=1400&h=800&fit=crop&auto=format",
    ],
    tags: ["Indoor", "AC Hall", "Luxury"],
    available: true,
    description: "Experience royal grandeur at The Grand Maharaja Palace — a breathtaking 20,000 sq ft venue adorned with Italian marble floors, hand-painted vaulted ceilings, and fifteen crystal chandeliers. Nestled in the heart of Juhu, this palatial venue blends timeless heritage with world-class modern amenities, creating an unparalleled backdrop for your most cherished celebration.",
    amenities: ["Air Conditioning", "Parking (500 cars)", "Bridal Suite", "Catering Kitchen", "LED Wall Stage", "Generator Backup", "Valet Parking", "CCTV Security", "Changing Rooms", "Outdoor Lawn"],
    highlights: ["15 Crystal Chandeliers", "Italian Marble Flooring", "Panoramic City Views", "Celebrity Chef Kitchen"],
  },
  {
    id: 2,
    name: "Shagun Gardens & Lawns",
    location: "Vasant Kunj, New Delhi",
    city: "Delhi",
    capacity: 800,
    price: 180000,
    rating: 4.7,
    reviews: 196,
    image: "https://images.unsplash.com/photo-1761472606347-bfebc5a3e546?w=800&h=560&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1761472606347-bfebc5a3e546?w=1400&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1737682599438-319b61711b5f?w=1400&h=800&fit=crop&auto=format",
    ],
    tags: ["Outdoor", "Garden", "Lawn"],
    available: true,
    description: "Nestled amidst lush green gardens spanning 5 acres, Shagun Gardens offers a fairytale outdoor setting with ornate archways, rose-covered pergolas, fairy-light canopies, and a pristine indoor hall for backup. A magical venue for couples who dream of an alfresco celebration under the stars.",
    amenities: ["Open Lawn (5 acres)", "Ornate Gazebo", "Indoor Backup Hall", "Full Catering", "Parking (300 cars)", "Floral Decoration", "Professional Sound", "Accommodation (20 rooms)"],
    highlights: ["5-Acre Manicured Gardens", "Ornate Archway Entrance", "Fairy Light Canopy", "Star-gazing Lawn"],
  },
  {
    id: 3,
    name: "Royal Heritage Haveli",
    location: "C-Scheme, Jaipur, Rajasthan",
    city: "Jaipur",
    capacity: 600,
    price: 200000,
    rating: 4.8,
    reviews: 142,
    image: "https://images.unsplash.com/photo-1601482441062-b9f13131f33a?w=800&h=560&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1601482441062-b9f13131f33a?w=1400&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1572955034096-233ea61a78d8?w=1400&h=800&fit=crop&auto=format",
    ],
    tags: ["Heritage", "Indoor", "Rooftop"],
    available: true,
    description: "A 200-year-old heritage haveli with authentic Rajasthani architecture featuring hand-carved sandstone pillars, intricate mirror-work jharokhas, and a breathtaking rooftop terrace with panoramic Jaipur skyline views. Steeped in history and unmatched cultural richness.",
    amenities: ["Heritage Architecture", "Rooftop Terrace", "Folk Performances", "Elephant Welcome", "Rajasthani Thali", "AC Rooms (40)", "Museum Tour", "Traditional Mehendi"],
    highlights: ["200-Year Heritage Property", "Hand-Carved Sandstone", "Rooftop City Views", "Cultural Performances"],
  },
  {
    id: 4,
    name: "The Golden Orchid Banquet",
    location: "Banjara Hills, Hyderabad",
    city: "Hyderabad",
    capacity: 1200,
    price: 150000,
    rating: 4.6,
    reviews: 321,
    image: "https://images.unsplash.com/photo-1692964808433-a7f9554c3f24?w=800&h=560&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1692964808433-a7f9554c3f24?w=1400&h=800&fit=crop&auto=format",
    ],
    tags: ["Indoor", "AC Hall", "Value"],
    available: true,
    description: "Hyderabad's most beloved banquet hall — a stunning blend of contemporary design and traditional Nizami grandeur. With its iconic gold-and-marble interiors, award-winning biryani catering, and state-of-the-art AV equipment, The Golden Orchid hosts 200+ weddings every year.",
    amenities: ["2 Banquet Halls", "Outdoor Lawn", "Nizami Catering", "Parking (400 cars)", "DJ Console", "LED Lighting", "Security", "Valet"],
    highlights: ["Iconic Gold Interior", "Nizami Cuisine", "2 Banquet Halls", "3D Sound System"],
  },
  {
    id: 5,
    name: "Celestial Terrace Resort",
    location: "Candolim, North Goa",
    city: "Goa",
    capacity: 400,
    price: 300000,
    rating: 4.9,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1747041807198-b5f7172bd0ee?w=800&h=560&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1747041807198-b5f7172bd0ee?w=1400&h=800&fit=crop&auto=format",
    ],
    tags: ["Beach", "Resort", "Intimate"],
    available: false,
    description: "An exclusive beachfront resort with panoramic Arabian Sea vistas, infinity pools, and bespoke wedding experiences crafted around your vision. Celestial Terrace offers the most intimate luxury weddings in India — where the sound of waves becomes the backdrop to forever.",
    amenities: ["Beachfront Ceremony Area", "Infinity Pool", "Luxury Villas (20)", "International Chef", "Spa & Wellness", "Helicopter Pad", "Private Yacht", "Sunset Bar"],
    highlights: ["Private Beachfront", "Infinity Pool Wedding", "20 Luxury Villas", "Arabian Sea Sunset"],
  },
  {
    id: 6,
    name: "Palace de Noor",
    location: "Lake Pichola, Udaipur, Rajasthan",
    city: "Udaipur",
    capacity: 2000,
    price: 500000,
    rating: 5.0,
    reviews: 67,
    image: "https://images.unsplash.com/photo-1630587148265-761cbd139043?w=800&h=560&fit=crop&auto=format",
    images: [
      "https://images.unsplash.com/photo-1630587148265-761cbd139043?w=1400&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1545989828-65a1092f6e2d?w=1400&h=800&fit=crop&auto=format",
    ],
    tags: ["Palace", "Lakeside", "Ultra Luxury"],
    available: true,
    description: "The crown jewel of Indian wedding destinations — a Rajput-era lakeside palace with gilded ballrooms capable of hosting 2,000 guests, private boat jetties, 360° views of the Aravalli hills, and a legacy of hosting some of India's most celebrated royal weddings.",
    amenities: ["Lakeside Lawns", "Palace Ballroom", "Royal Bridal Suite", "Boat Transfers", "5-Star Catering", "Elephant Procession", "Fireworks License", "Butler Service", "Helicopter", "Royal Suite"],
    highlights: ["UNESCO Heritage Setting", "Lakeside Ceremony", "Royal Butler Service", "Fireworks Display"],
  },
]

export const packages: Package[] = [
  {
    id: "silver",
    name: "Silver",
    price: 50000,
    color: "#C0C0C0",
    gradient: "linear-gradient(135deg, #9E9E9E, #E8E8E8, #9E9E9E)",
    icon: "✦",
    description: "Elegant decoration for your special day",
    features: [
      "Floral Stage Decoration",
      "Welcome Gate Design",
      "Mandap Setup",
      "Basic LED Lighting",
      "2 Decoration Artists",
      "Flower Petals Pathway",
    ],
  },
  {
    id: "gold",
    name: "Gold",
    price: 120000,
    color: "#D4AF37",
    gradient: "linear-gradient(135deg, #B8952E, #D4AF37, #F5E18A, #D4AF37)",
    icon: "◈",
    description: "Decoration plus full photography coverage",
    features: [
      "Everything in Silver",
      "Photography (12 hrs)",
      "Drone Videography",
      "Premium Floral Decor",
      "LED Uplighting",
      "Bridal Entry Car",
      "3 Photo Albums",
      "Highlight Reel Video",
    ],
    popular: true,
  },
  {
    id: "diamond",
    name: "Diamond",
    price: 250000,
    color: "#7DD3FC",
    gradient: "linear-gradient(135deg, #4A90D9, #B9F2FF, #7DD3FC, #4A90D9)",
    icon: "◆",
    description: "All-inclusive luxury wedding experience",
    features: [
      "Everything in Gold",
      "Full Catering (500 pax)",
      "DJ & Live Band",
      "Mehendi Artist",
      "Bridal Makeup & Hair",
      "Accommodation (10 rooms)",
      "Wedding Coordinator",
      "Honeymoon Suite",
    ],
  },
  {
    id: "platinum",
    name: "Platinum",
    price: 400000,
    color: "#E5E4E2",
    gradient: "linear-gradient(135deg, #7A7A7A, #E5E4E2, #B0AFAD, #E5E4E2)",
    icon: "★",
    description: "The ultimate royal wedding extravaganza",
    features: [
      "Everything in Diamond",
      "Celebrity Chef Catering",
      "International Décor Team",
      "Baraat with Band & Dhol",
      "Horse/Elephant Procession",
      "Grand Fireworks Display",
      "Royal Butler Service",
      "Destination Planning",
    ],
  },
]

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Priya & Arjun Sharma",
    location: "New Delhi",
    venue: "The Grand Maharaja Palace",
    rating: 5,
    text: "Our wedding at Grand Maharaja Palace was nothing short of a fairy tale. The team at Vivah Mahal handled every detail flawlessly — from the intricate floral arrangements to the seamless coordination of 1,200 guests. Worth every rupee.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&auto=format",
    date: "March 2025",
  },
  {
    id: 2,
    name: "Meera & Vikram Patel",
    location: "Mumbai",
    venue: "Celestial Terrace Resort, Goa",
    rating: 5,
    text: "We booked Celestial Terrace for our destination wedding and the platform made it incredibly easy. The virtual tour convinced us before we even visited. The actual experience surpassed every expectation — truly magical.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&auto=format",
    date: "January 2025",
  },
  {
    id: 3,
    name: "Ananya & Rohan Gupta",
    location: "Bangalore",
    venue: "Palace de Noor, Udaipur",
    rating: 5,
    text: "Palace de Noor was our dream venue but we thought it was out of reach. Vivah Mahal helped us find the perfect Platinum package that fit our budget. The lakeside ceremony at sunset was absolutely breathtaking.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&auto=format",
    date: "November 2024",
  },
  {
    id: 4,
    name: "Kavya & Siddharth Nair",
    location: "Kochi",
    venue: "Royal Heritage Haveli, Jaipur",
    rating: 5,
    text: "The heritage experience was unlike anything we imagined. Our guests are still talking about the elephant welcome, the Rajasthani folk performances, and the most authentic thali they have ever tasted. Vivah Mahal made it happen.",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&h=80&fit=crop&auto=format",
    date: "February 2025",
  },
]

export const galleryImages: GalleryImage[] = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1605374180794-204296e6df5b?w=600&h=800&fit=crop&auto=format",
    alt: "Gold chandelier wedding hall",
    height: "tall",
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1525441273400-056e9c7517b3?w=600&h=400&fit=crop&auto=format",
    alt: "Elegant wedding table setup",
    height: "short",
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1747041807225-722af454c719?w=600&h=500&fit=crop&auto=format",
    alt: "Decorated banquet hall",
    height: "medium",
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1531762948975-73032b7b61f4?w=600&h=700&fit=crop&auto=format",
    alt: "Crystal chandelier",
    height: "tall",
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1737682599438-319b61711b5f?w=600&h=450&fit=crop&auto=format",
    alt: "Long wedding table chandelier",
    height: "medium",
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1572955034096-233ea61a78d8?w=600&h=600&fit=crop&auto=format",
    alt: "White gold chandelier",
    height: "medium",
  },
  {
    id: 7,
    url: "https://images.unsplash.com/photo-1761472606347-bfebc5a3e546?w=600&h=800&fit=crop&auto=format",
    alt: "Ornate archway entrance",
    height: "tall",
  },
  {
    id: 8,
    url: "https://images.unsplash.com/photo-1588436199489-ac376a0b3884?w=600&h=400&fit=crop&auto=format",
    alt: "Clear glass chandelier",
    height: "short",
  },
  {
    id: 9,
    url: "https://images.unsplash.com/photo-1545989828-65a1092f6e2d?w=600&h=500&fit=crop&auto=format",
    alt: "Chandelier lit banquet",
    height: "medium",
  },
]
