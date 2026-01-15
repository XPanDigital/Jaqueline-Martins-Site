export interface Service {
  id: string;
  title: string;
  description: string;
  price?: string;
  icon: 'nail' | 'wax' | 'spa';
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
}

export interface LeadForm {
  name: string;
  phone: string;
  interest: string;
}

export enum ChatRole {
  USER = 'user',
  MODEL = 'model'
}

export interface ChatMessage {
  role: ChatRole;
  text: string;
}