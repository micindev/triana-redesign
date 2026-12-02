export type Locale = 'sk' | 'en';

export type SegmentId = 'retail' | 'traditional' | 'processing' | 'organic';

export type MaturityId = 'very-early' | 'early' | 'mid-early' | 'late';

export type CookingType = 'A' | 'AB' | 'B' | 'BC' | 'C';

export type SkinColor = 'yellow' | 'red';

export type ProgramLineage = 'standard' | 'next-generation' | 'original';

export interface BilingualText {
  sk: string;
  en: string;
}

export interface ResistanceProfile {
  lateBlightFoliage: number; // 1-10
  lateBlightTuber: number;   // 1-10
  virusYn: number;           // 1-10
  commonScab: number;        // 1-10
  nematodeRo14: number | null; // 1-10 or null if not rated / N/A
  wartF1: number;            // 1-10
}

export interface PotatoVariety {
  id: string;
  name: string;
  image: string;
  program: ProgramLineage;
  segments: SegmentId[];
  maturityId: MaturityId;
  maturityScore: number; // Agrico 1-10 scale (higher = earlier)
  maturityLabel: BilingualText;
  vegetationDays?: string;
  cookingType: CookingType;
  cookingLabel: BilingualText;
  skinColor: SkinColor;
  skinNote: BilingualText;
  fleshColor: BilingualText;
  tuberShape: BilingualText;
  summary: BilingualText;
  highlights: {
    sk: string[];
    en: string[];
  };
  plantTraits: {
    propagationGrade: string;
    yieldPotential: BilingualText;
    tuberSize: BilingualText;
    eyeDepth: BilingualText;
    dormancyScore: number;
    storability: BilingualText;
  };
  qualitySpecs: {
    dryMatterPct: string;
    underwaterWeight: number;
    bruisingTolerance: number; // 1-10
    metribuzinNote: BilingualText;
    storageTemp: string;
    spacingNote: BilingualText;
  };
  resistances: ResistanceProfile;
}
