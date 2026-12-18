export type ProjectCategory =
  | 'Tümü'
  | 'Karakter'
  | 'Yaratık & Prop'
  | '3D Sahne'
  | '2D & Sinematik';

export type ProjectGalleryItem = {
  src: string;
  label: string;
  caption?: string;
};

export type PlaceholderVariant = 'krita-concept' | 'short-film-wip' | 'glb-scene';

export interface ProductionMilestone {
  phase: string;
  days: string;
  detail: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'Tümü'>;
  shortDesc: string;
  fullDesc: string;
  status: 'Tamamlandı' | 'WIP' | 'İnteraktif 3D' | 'Konsept';
  year: string;
  sourceFile: string;
  tools: string[];
  highlights: string[];
  /** Primary image shown on card & modal if available */
  image?: string;
  /** Additional render views (e.g., Enma + Inverted Spear, High vs Low Poly) */
  gallery?: ProjectGalleryItem[];
  /** Path to .glb asset for interactive Three.js viewer inside modal */
  glbUrl?: string;
  /** Viewer camera/lighting mode for 3D GLB assets */
  glbMode?: 'room' | 'character';
  /** Approximate byte size for loading bar fallback */
  glbSizeBytes?: number;
  /** Stylized visual card variant when using placeholder or pre-preview cover */
  placeholderVariant?: PlaceholderVariant;
  /** Optional 26-day production timeline for short film WIP */
  milestones?: ProductionMilestone[];
  /** Krita layer summary for 2D concept card */
  layerNotes?: string[];
  aspectHint?: 'portrait' | 'landscape' | 'square';
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  accent: 'purple' | 'cyan';
  items: string[];
  tools: string[];
}
