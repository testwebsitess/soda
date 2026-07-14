export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number; // in PKR
  category: "sodas" | "slushes" | "mocktails" | "coffee" | "snacks";
  tags?: string[]; // e.g., "Best Seller", "Sour", "Sweet", "Creamy"
  popular?: boolean;
  image?: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  drinkOrdered: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  category: "drinks" | "vibe" | "snacks";
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
