export type MineralClassification = 'Mena' | 'Ganga';

export type OpticalSectionMode = 'thin-section' | 'polished-section';

export interface OpticalVisualProfile {
  sectionType: OpticalSectionMode;
  pplBaseColor: string;
  pplSecondaryColor: string;
  pplPleochroismColor?: string;
  pplRelief: 'Bajo' | 'Moderado' | 'Alto' | 'Muy Alto' | 'Opaco (Reflectivo)';
  xplColors: string[];
  isIsotropic: boolean;
  hasPolysyntheticTwinning?: boolean;
  hasZonedGrowth?: boolean;
  hasExsolutionBlebs?: boolean;
  hasCubicHabit?: boolean;
  hasFibrousHabit?: boolean;
  hasCleavageLines?: '1 dirección' | '2 direcciones (87°)' | '2 direcciones (60°/120°)' | '3 direcciones (cúbica)' | '3 direcciones (romboédrica)' | 'Ausente';
  internalReflectionsColor?: string;
  reflectancePercent?: string;
}

export interface MineralPlate {
  id: 'hand-specimen' | 'streak-cleavage' | 'ppl' | 'xpl' | 'paragenesis';
  shortLabel: string;
  title: string;
  sourceAttribution: string;
  caption: string;
  photoUrl?: string;
}

export interface MineralSpecies {
  id: string;
  catalogCode: string;
  name: string;
  formula: string;
  classification: MineralClassification;
  mainMetal: string;
  chemicalGroup: string;
  occurrenceInAntamina: string;
  physicalProperties: {
    crystalSystem: string;
    color: string;
    streak: string;
    streakHex: string;
    luster: string;
    mohsHardness: string;
    mohsNumeric: number;
    cleavageFracture: string;
    specificGravity: string;
    gravityNumeric: number;
  };
  microscopy: {
    sectionLabel: string;
    pplDescription: string;
    xplDescription: string;
    diagnosticKey: string;
    opticalProfile: OpticalVisualProfile;
  };
  paragenesisContext: {
    stage: 'Pórfido / Endoskarn' | 'Skarn Progrado' | 'Skarn Retrógrado' | 'Vetas Tardías';
    associatedMinerals: string[];
    textureDescription: string;
  };
  plates: MineralPlate[];
  references: {
    mindatUrl: string;
    virtualMicUrl: string;
    ncBioNetworkUrl: string;
    virtualMicroscopeEarthUrl: string;
  };
}

export interface LithologyUnit {
  id: string;
  rockCategory: 'Ígnea' | 'Sedimentaria' | 'Metamórfica';
  name: string;
  formationOrAge: string;
  mineralogy: string;
  hardnessAndFracturing: string;
  roleInMineralization: string;
}

export interface AlterationZone {
  id: string;
  zoneName: string;
  temperatureRange: string;
  diagnosticMinerals: string;
  visualAppearance: string;
  economicSignificance: string;
}

export interface ProcessingStage {
  stepNumber: string;
  title: string;
  mineralogicalLink: string;
  description: string;
  keyParameter: string;
}

export interface OralCueCard {
  id: string;
  timeWindow: string;
  durationSec: number;
  title: string;
  pillarLink: string;
  talkingPoints: string[];
}
