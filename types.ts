
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category: 'coffee' | 'food' | 'specials';
}

export interface GalleryImage {
  id: number;
  url: string;
  alt: string;
  category?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  message: string;
}
