
export interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  icon: string;
  details?: string[];
}

export interface Value {
  id: string;
  title: string;
  description: string;
  icon: string;
}
