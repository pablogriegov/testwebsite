
export interface PortfolioItem {
  id: string;
  title: string;
  category: 'interior' | 'exterior' | 'drone' | 'video';
  imageUrl: string;
  description: string;
  videoUrl?: string;
}

export interface ServicePackage {
  id: string;
  name: string;
  price: string;
  features: string[];
  recommended?: boolean;
}

export enum NavItem {
  HOME = 'home',
  PORTFOLIO = 'portfolio',
  SERVICES = 'services',
  ABOUT = 'about',
  AI_TOOLS = 'ai-tools',
  CONTACT = 'contact'
}
