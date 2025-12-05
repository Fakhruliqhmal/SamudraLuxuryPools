export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface PoolConcept {
  conceptName: string;
  description: string;
  estimatedCostRange: string;
  recommendedMaterials: string[];
  maintenanceLevel: 'Low' | 'Medium' | 'High';
  vibe: string;
}

export interface Project {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
}
