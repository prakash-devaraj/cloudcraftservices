
export interface Service {
  id: string;
  title: string;
  icon: string;
  description: string;
  subServices: string[];
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  company: string;
  text: string;
}

export interface CoreValue {
  title: string;
  icon: string;
  color: string;
}
