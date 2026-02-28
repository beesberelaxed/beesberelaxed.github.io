export interface Project {
  id: number;
  title: string;
  category: 'Fencing' | 'Repair' | 'Fence Repair' | 'Decking Installation' | 'Gates';
  description: string;
  location: string;
  image: string;
  beforeImage?: string;
  materials: string[];
  isFeatured?: boolean;
  isVisible?: boolean;
}

export interface Review {
  id: number;
  name: string;
  location: string;
  text: string;
  stars: number;
}
