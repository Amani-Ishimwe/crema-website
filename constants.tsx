
import { MenuItem, GalleryImage } from './types';

export const COLORS = {
  primary: '#8B4513', // Warm Brown
  secondary: '#F5F5F5', // Light Gray
  white: '#FFFFFF',
  text: '#333333',
};

export const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Menu', href: '/menu' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Visit Us', href: '/contact' },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'c1',
    name: 'Iced Latte Bliss',
    description: 'A silken harmony of freshly ground Rwandan espresso and chilled milk, glistening with sunlight.',
    price: 'RWF 4,000',
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?q=80&w=800&auto=format&fit=crop',
    category: 'coffee'
  },
  {
    id: 'c2',
    name: 'Spiced Mocha',
    description: 'Signature rich cocoa whisked with a hint of Rwandan chili for a warming, creative soul.',
    price: 'RWF 5,000',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=800&auto=format&fit=crop',
    category: 'coffee'
  },
  {
    id: 'c3',
    name: 'Handcrafted Pour-Over',
    description: 'The pure essence of Musanze highlands beans, brewed slow for clarity and deep fruit notes.',
    price: 'RWF 4,500',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800&auto=format&fit=crop',
    category: 'coffee'
  },
  {
    id: 'f1',
    name: 'Signature Chicken Burrito',
    description: 'Juicy, flame-grilled chicken wrapped in a warm tortilla with zesty local greens and signature salsa.',
    price: 'RWF 8,000',
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=800&auto=format&fit=crop',
    category: 'food'
  },
  {
    id: 'f2',
    name: 'Rainbow Quesadilla',
    description: 'A colorful celebration of garden vegetables and melted local cheese, crisped to perfection.',
    price: 'RWF 7,000',
    image: 'https://images.unsplash.com/photo-1618040996337-56904b7850b9?q=80&w=800&auto=format&fit=crop',
    category: 'food'
  },
  {
    id: 's1',
    name: 'Garden Smoothie',
    description: 'Vibrant blend of sun-ripened mango, passion fruit, and spirulina from local cooperatives.',
    price: 'RWF 4,500',
    image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?q=80&w=800&auto=format&fit=crop',
    category: 'specials'
  },
  {
    id: 's2',
    name: 'Gooey Dark Brownie',
    description: 'Indulgent, melt-in-your-mouth chocolate bliss. The perfect post-trek companion.',
    price: 'RWF 3,500',
    image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=1000',
    category: 'specials'
  }
];

export const GALLERY_IMAGES: GalleryImage[] = [
  { id: 1, url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200&auto=format&fit=crop', alt: 'Morning light in the garden' },
  { id: 2, url: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1200&auto=format&fit=crop', alt: 'Fresh coffee pour' },
  { id: 3, url: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=1200&auto=format&fit=crop', alt: 'Garden at twilight' },
  { id: 4, url: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=1200&auto=format&fit=crop', alt: 'Crema community' },
  { id: 5, url: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=1200&auto=format&fit=crop', alt: 'Fresh Avocado Toast' },
  { id: 6, url: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=1200&auto=format&fit=crop', alt: 'Virunga Volcano views' },
  { id: 7, url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200&auto=format&fit=crop', alt: 'Interior nooks' },
  { id: 8, url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1200&auto=format&fit=crop', alt: 'Latte art craftsmanship' },
  { id: 9, url: 'https://images.unsplash.com/photo-1524351199678-941a58a3df50?q=80&w=1200&auto=format&fit=crop', alt: 'Golden bean roasting' },
  { id: 10, url: 'https://images.unsplash.com/photo-1461023058943-48dbfbbc0730?q=80&w=1200&auto=format&fit=crop', alt: 'Iced coffee' },
  { id: 11, url: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1200&auto=format&fit=crop', alt: 'Digital nomads' },
  { id: 12, url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1200&auto=format&fit=crop', alt: 'Fresh pastries' },
  { id: 13, url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1200&auto=format&fit=crop', alt: 'Sizzling pizza' },
  { id: 14, url: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?q=80&w=1200&auto=format&fit=crop', alt: 'Tropical smoothie' },
  { id: 15, url: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?q=80&w=1200&auto=format&fit=crop', alt: 'Sweet finish' },
];
