import { LucideIcon } from 'lucide-react';

export type Language = 'en' | 'pt' | 'fr' | 'it' | 'es';
export type View = 'home' | 'about' | 'services' | 'portfolio' | 'contact' | 'login' | 'profile' | 'careers';

export interface User {
  name: string;
  email: string;
  avatar?: string;
  provider?: 'google' | 'apple' | 'microsoft' | 'email';
}

export interface Service {
  id: string;
  icon: LucideIcon;
}

export interface Project {
  id: string;
  image: string;
}

export interface NavItem {
  id: View;
  label: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}