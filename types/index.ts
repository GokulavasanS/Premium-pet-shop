export interface Pet {
  id: string;
  name: string;
  breed: string;
  age: string;
  gender: "Male" | "Female";
  vaccinated: boolean;
  price: number;
  image: string;
  category: "puppy" | "kitten" | "bird" | "fish";
  badge?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  review: string;
  rating: number;
  petAdopted: string;
  image: string;
  initials: string;
  avatarColor: string;
}

export interface Category {
  id: string;
  title: string;
  count: string;
  image: string;
  description: string;
  emoji: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
