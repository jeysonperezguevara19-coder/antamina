import { AlterationZone, LithologyUnit, OralCueCard, ProcessingStage } from '../types/geology';

export const ANTAMINA_GENERAL_DATA = {
  company: 'Compañía Minera Antamina S.A.',
  unitName: 'Unidad Minera Antamina',
  location: 'Distrito de San Marcos, Provincia de Huari, Región Áncash, Perú',
  altitude: '4,300 m s.n.m.',
  coordinates: '9°32′ S, 77°03′ O',
  miningMethod: 'Tajo Abierto (Open Pit) con bancos de 15 m',
  depositType: 'Skarn Polimetálico de Cu-Zn-(Ag-Mo-Bi) asociado a Pórfido Cu-Mo',
  primaryMetals: 'Cobre (Cu) y Zinc (Zn)',
  byproducts: 'Plata (Ag), Molibdeno (Mo) y Bismuto (Bi)',
  recoveryMethod: 'Chancado, Molienda SAG/Bolas y Flotación Diferencial Selectiva',
  concentrateTransport: 'Mineroducto de 302 km hasta el puerto Punta Lobitos (Huarmey)',
  heroImage: '/src/assets/images/hero_antamina_pit_1796836329365.jpg',
  skarnContactImage: '/src/assets/images/rock_skarn_contact_1796836329809.jpg',
  oreCuImage: '/src/assets/images/ore_chalcopyrite_bornite_1796836330002.jpg',
  oreZnImage: '/src/assets/images/ore_sphalerite_galena_1796836330226.jpg',
  xplSkarnImage: '/src/assets/images/microscope_xpl_skarn_1796836330261.jpg',
  pplSulfidesImage: '/src/assets/images/microscope_ppl_sulfides_1796836330704.jpg',
};

export const LITHOLOGY_UNITS: LithologyUnit[] = [
  {
    id: 'igneous-porphyry',
    rockCategory: 'Ígnea',
    name: 'Pórfido Cuarzomonzonítico',
    formationOrAge: 'Intrusivo Miocénico (~10 Ma)',
    mineralogy: 'Fenocristales de plagioclasa, feldespato potásico, cuarzo y biotita en matriz afanítica.',
    hardnessAndFracturing:
      'Roca competente de alta dureza (Mohs ~6–7). La sobrepresión magmática generó un denso fracturamiento hidráulico (stockwork) en su cúpula.',
    roleInMineralization:
      'Actuó como motor térmico y fuente directa de los fluidos hidrotermales ricos en Cu, Zn, Mo, S y sílice.',
  },
  {
    id: 'sedimentary-limestone',
    rockCategory: 'Sedimentaria',
    name: 'Calizas y Margas (Fm. Jumasha y Celendín)',
    formationOrAge: 'Cretácico Superior',
    mineralogy: 'Predominio de calcita micrítica (CaCO₃), intercalaciones margosas y niveles dolomíticos.',
    hardnessAndFracturing:
      'Dureza media-baja (Mohs 3), pero con estratificación marcada y plegamiento andino que facilita fallas y disolución ácida.',
    roleInMineralization:
      'Actuó como trampa química: el CaCO₃ neutralizó los fluidos ácidos del pórfido, precipitando sulfuros de Cu y Zn por reemplazamiento.',
  },
  {
    id: 'metamorphic-skarn',
    rockCategory: 'Metamórfica',
    name: 'Mármol, Hornfels y Skarn (Exoskarn / Endoskarn)',
    formationOrAge: 'Metamorfismo de contacto y metasomatismo',
    mineralogy: 'Calcita recristalizada en mármol; granate andradita, diópsido, wollastonita y epidota en el skarn.',
    hardnessAndFracturing:
      'El skarn de granate es extremadamente duro y abrasivo (Mohs 6.5–7.5), con fracturas frágiles posteriores que canalizaron los sulfuros.',
    roleInMineralization:
      'Aloja más del 80 % de la mena económica de calcopirita, bornita y esfalerita en cuerpos masivos y diseminados.',
  },
];

export const MINERALIZATION_MODES = [
  {
    title: 'Diseminado en Exoskarn',
    description:
      'Granos de calcopirita, bornita y esfalerita dispersos entre cristales de granate marrón y piroxeno verde. Es el estilo dominante de gran tonelaje en el halo cercano al contacto con el mármol.',
    keyMinerals: 'Calcopirita · Esfalerita · Bornita · Granate · Diópsido',
  },
  {
    title: 'Vetas y Stockwork',
    description:
      'Redes multidireccionales de vetillas de cuarzo-sulfuros cortando el pórfido cuarzomonzonítico y el endoskarn. Concentran molibdenita en los bordes y calcopirita con pirita en el relleno central.',
    keyMinerals: 'Cuarzo · Molibdenita · Calcopirita · Pirita',
  },
  {
    title: 'Cuerpos de Reemplazamiento Masivo',
    description:
      'Bolsadas y mantos de sulfuros casi masivos formados donde las calizas puras fueron disueltas y reemplazadas por esfalerita rica en hierro, galena argentífera y pirita en el borde externo del skarn.',
    keyMinerals: 'Esfalerita · Galena · Calcopirita · Calcita',
  },
];

export const ALTERATION_ZONES: AlterationZone[] = [
  {
    id: 'prograde-skarn',
    zoneName: 'Skarn Progrado (Exoskarn de Alta Temperatura)',
    temperatureRange: '450 °C – 600 °C',
    diagnosticMinerals: 'Granate Andradita-Grosularia, Piroxeno Diópsido-Hedenbergita, Wollastonita',
    visualAppearance:
      'Roca densa, bandeada o masiva de tonos marrón rojizo (granate) hacia el intrusivo y verde oliva (piroxeno) hacia el mármol blanco.',
    economicSignificance:
      'Prepara la roca porosa y reactiva; la transición de granate a piroxeno define los zonamientos de Cu (proximal) a Zn-Pb (distal).',
  },
  {
    id: 'potassic-phyllic',
    zoneName: 'Alteración Potásica y Sericitización (Fílica)',
    temperatureRange: '320 °C – 480 °C',
    diagnosticMinerals: 'Feldespato potásico, Biotita secundaria, Sericita, Cuarzo, Pirita',
    visualAppearance:
      'Blanqueamiento sedoso en los bordes de vetillas (sericita) y vetillas translúcidas de cuarzo en el núcleo del pórfido.',
    economicSignificance:
      'Aloja mineralización tipo pórfido de Cu-Mo en stockwork y libera sílice que sella y endurece la matriz ígnea.',
  },
  {
    id: 'retrograde-silicification',
    zoneName: 'Alteración Retrógrada y Silicificación',
    temperatureRange: '250 °C – 380 °C',
    diagnosticMinerals: 'Epidota, Clorita, Actinolita, Calcita, Cuarzo, Magnetita',
    visualAppearance:
      'Tonos verde pistacho (epidota) y verde oscuro (clorita) reemplazando parcialmente al granate fracturado, acompañados de sílice gris.',
    economicSignificance:
      'Etapa crítica de precipitación económica: los fluidos enfriados depositan la mayor carga de calcopirita, bornita y esfalerita.',
  },
  {
    id: 'propylitic-distal',
    zoneName: 'Alteración Propilítica y Halo de Mármol',
    temperatureRange: '180 °C – 280 °C',
    diagnosticMinerals: 'Clorita, Epidota dispersa, Calcita recristalizada, Pirita traza',
    visualAppearance:
      'Calizas recristalizadas a mármol blanco sacaroideo y zonas verdosas tenues alejadas del contacto mineralizado.',
    economicSignificance:
      'Marca el límite externo del sistema hidrotermal; útil en exploración geológica para vectorizar hacia el núcleo de mena.',
  },
];

export const PROCESSING_STAGES: ProcessingStage[] = [
  {
    stepNumber: '01',
    title: 'Perforación y Voladura Selectiva en Tajo Abierto',
    mineralogicalLink: 'Contraste de dureza y litología (Skarn vs. Mármol)',
    description:
      'El mapeo mineralógico en bancos de 15 m clasifica los frentes por tipo de mineral (Mena Cu-Bi, Mena Cu-Zn o estéril de mármol/caliza) antes de cargar explosivos.',
    keyParameter: 'Bancos de 15 m · Control de dilución caliza/skarn',
  },
  {
    stepNumber: '02',
    title: 'Chancado y Molienda (SAG + Molinos de Bolas)',
    mineralogicalLink: 'Dureza Mohs del Granate (7.0) y Cuarzo (7.0) vs. Sulfuros (3.5–4.0)',
    description:
      'La ganga silicatada del skarn es muy abrasiva y dura; la molienda reduce la roca hasta liberar físicamente los granos finos de calcopirita y esfalerita ("chalcopyrite disease").',
    keyParameter: 'Tamaño de liberación P80 ≈ 75–106 µm',
  },
  {
    stepNumber: '03',
    title: 'Flotación Diferencial Selectiva (Cu → Zn → Mo)',
    mineralogicalLink: 'Química superficial de sulfuros y depresión de Pirita (ganga)',
    description:
      'En celdas de flotación se usa pH alcalino (cal) para deprimir la pirita y xantatos para adherir burbujas a la calcopirita y bornita. Luego se activa la esfalerita con sulfato de cobre para flotar el zinc.',
    keyParameter: 'Concentrados separados de Cu (~28%) y Zn (~52%)',
  },
  {
    stepNumber: '04',
    title: 'Espesamiento, Mineroducto y Embarque',
    mineralogicalLink: 'Peso específico alto de sulfuros (4.1–7.5 g/cm³) facilita sedimentación',
    description:
      'La alta densidad de calcopirita, galena y esfalerita permite espesar los concentrados por gravedad y bombearlos en pulpa por un mineroducto de 302 km hasta Punta Lobitos.',
    keyParameter: '302 km de mineroducto · Filtrado final a ~9% humedad',
  },
];

export const ORAL_CUE_CARDS: OralCueCard[] = [
  {
    id: 'cue-1',
    timeWindow: '0:00 – 0:50',
    durationSec: 50,
    title: 'Apertura: Ubicación y Operación de Antamina',
    pillarLink: 'Pilar 1 · Datos de la Mina',
    talkingPoints: [
      'Presentar a Antamina (Compañía Minera Antamina S.A.) en San Marcos, Áncash, a 4,300 m s.n.m.',
      'Destacar que es una operación de tajo abierto líder en Cobre y Zinc, con subproductos de Ag, Mo y Bi.',
      'Mencionar el flujo básico: chancado, molienda y flotación diferencial selectiva.',
    ],
  },
  {
    id: 'cue-2',
    timeWindow: '0:50 – 1:50',
    durationSec: 60,
    title: 'Marco Litológico: Las 3 Familias de Rocas y Fluidos',
    pillarLink: 'Pilar 2 · Rocas Huésped',
    talkingPoints: [
      'Explicar la interacción de las 3 rocas: Pórfido cuarzomonzonítico (ígnea, fuente de calor/fluidos) + Calizas Jumasha/Celendín (sedimentaria, trampa química) → Mármol y Skarn (metamórfica).',
      'Resaltar cómo el fracturamiento en stockwork y las fallas crearon permeabilidad, mientras la calcita neutralizó los fluidos.',
    ],
  },
  {
    id: 'cue-3',
    timeWindow: '1:50 – 2:55',
    durationSec: 65,
    title: 'Mena vs. Ganga y Alteración Hidrotermal',
    pillarLink: 'Pilares 3 y 4 · Mineralogía y Alteración',
    talkingPoints: [
      'Diferenciar Mena (calcopirita, bornita, esfalerita, galena, molibdenita) de Ganga (granate andradita, diópsido, pirita, cuarzo, calcita, epidota).',
      'Explicar la alteración prograda (granate marrón + piroxeno verde a >450 °C) y retrógrada (epidota, clorita, sílice donde precipitan los sulfuros).',
    ],
  },
  {
    id: 'cue-4',
    timeWindow: '2:55 – 4:15',
    durationSec: 80,
    title: 'Demostración del Catálogo y Microscopía (PPL / XPL)',
    pillarLink: 'Sección B · Catálogo Interactivo',
    talkingPoints: [
      'Mostrar una mena opaca en sección pulida (Calcopirita amarilla vs. Esfalerita gris con exsoluciones, destacando su dureza Mohs 3.5–4.0).',
      'Mostrar una ganga transparente en sección delgada (Granate andradita isotrópico negro en XPL junto a Diópsido/Epidota con colores de interferencia de 2.º orden).',
      'Conectar la textura y dureza del granate (Mohs 7) con la necesidad de molienda fina antes de la flotación.',
    ],
  },
];
