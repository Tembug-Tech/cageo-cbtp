// --- COMPANY BRANDING ---
import companyBanner from './01_company_banner.jpeg'
import companyLogo   from './02_company_logo.png'

// --- EQUIPMENT: SOIL RECONNAISSANCE ---
import pressiometreMenard        from './12_pressiometre_menard.jpeg'
import coreDrill                 from './13_core_drill.jpeg'
import heavyDynamicPenetrometer  from './14_heavy_dynamic_penetrometer.jpeg'
import geophysicsMachine         from './21_geophysics_machine.jpeg'
import penetrometerVicat1        from './18_penetrometer_vicat_1.jpeg'
import penetrometerVicat2        from './19_penetrometer_vicat_2.jpeg'

// --- EQUIPMENT: LABORATORY TESTING ---
import sieveColumn               from './03_sieve_column.png'
import casagrandeMachine         from './04_casagrande_machine.jpeg'
import laboratoryLabel           from './05_laboratory_label.jpeg'
import cbrProctorMould           from './06_cbr_proctor_mould.jpeg'
import dameProctor               from './07_dame_proctor.jpeg'
import scale30kg                 from './08_scale_30kg.jpeg'
import scale10kg                 from './09_scale_10kg.jpeg'
import punchingMachine           from './10_punching_machine.jpeg'
import electricOven              from './11_electric_oven.jpeg'
import sandEquivalent            from './15_sand_equivalent_apparatus.png'
import sclerometer               from './22_sclerometer.jpeg'
import cylindricalMould          from './20_cylindrical_mould_16x32.png'

// --- EQUIPMENT: SITE CONTROL ---
import riceGrainDensitometer     from './16_rice_grain_densitometer.jpeg'
import membraneDensitometer      from './17_membrane_densitometer.jpeg'

// --- EQUIPMENT: VEHICLES & OFFICE ---
import desktopComputer           from './23_desktop_computer.jpeg'
import laptop                    from './24_laptop.jpeg'

// --- FIELD WORK / PROJECTS ---
import fieldwork1 from './25_fieldwork_project_1.png'
import fieldwork2 from './26_fieldwork_project_2.png'
import fieldwork3 from './27_fieldwork_project_3.jpeg'
import fieldwork4 from './28_fieldwork_project_4.png'
import fieldwork5 from './29_fieldwork_project_5.png'
import fieldwork6 from './30_fieldwork_project_6.png'
import fieldwork7 from './31_fieldwork_project_7.png'

// ============================================================
// EQUIPMENT DATA — each item has image + FR + EN description
// ============================================================

export const soilReconEquipment = [
  {
    id: 1,
    image: heavyDynamicPenetrometer,
    fr: "Pénétromètre dynamique lourd",
    en: "Heavy dynamic penetrometer",
  },
  {
    id: 2,
    image: penetrometerVicat1,
    fr: "Pénétromètre + machine VICAT (vue 1)",
    en: "Penetrometer + VICAT machine (view 1)",
  },
  {
    id: 3,
    image: penetrometerVicat2,
    fr: "Pénétromètre + machine VICAT (vue 2)",
    en: "Penetrometer + VICAT machine (view 2)",
  },
  {
    id: 4,
    image: pressiometreMenard,
    fr: "Pressiomètre Ménard",
    en: "Ménard pressuremeter",
  },
  {
    id: 5,
    image: coreDrill,
    fr: "Machine sondage carotté (Mobil Drill)",
    en: "Core drill machine (Mobil Drill)",
  },
  {
    id: 6,
    image: geophysicsMachine,
    fr: "Machine géophysique",
    en: "Geophysics machine",
  },
]

export const labEquipment = [
  {
    id: 1,
    image: sieveColumn,
    fr: "Colonne de tamis",
    en: "Sieve column",
  },
  {
    id: 2,
    image: casagrandeMachine,
    fr: "Appareil de Casagrande",
    en: "Casagrande machine",
  },
  {
    id: 3,
    image: laboratoryLabel,
    fr: "Étiquette de laboratoire",
    en: "Laboratory label",
  },
  {
    id: 4,
    image: cbrProctorMould,
    fr: "Moules CBR et Proctor",
    en: "CBR and Proctor mould",
  },
  {
    id: 5,
    image: dameProctor,
    fr: "Dame Proctor modifié",
    en: "Modified Proctor hammer",
  },
  {
    id: 6,
    image: scale30kg,
    fr: "Balance 30 kg",
    en: "30 kg scale",
  },
  {
    id: 7,
    image: scale10kg,
    fr: "Balance 10 kg",
    en: "10 kg scale",
  },
  {
    id: 8,
    image: punchingMachine,
    fr: "Presse de 60 KN",
    en: "60 KN press machine",
  },
  {
    id: 9,
    image: electricOven,
    fr: "Étuve électrique 300L",
    en: "Electric oven 300L",
  },
  {
    id: 10,
    image: sandEquivalent,
    fr: "Appareil d'équivalent de sable",
    en: "Sand equivalent apparatus",
  },
  {
    id: 11,
    image: cylindricalMould,
    fr: "Moule cylindrique 16x32",
    en: "Cylindrical mould 16x32",
  },
  {
    id: 12,
    image: sclerometer,
    fr: "Scléromètre",
    en: "Sclerometer",
  },
]

export const siteControlEquipment = [
  {
    id: 1,
    image: riceGrainDensitometer,
    fr: "Densitomètre à grains de riz avec accessoires",
    en: "Rice-grain densitometer with accessories",
  },
  {
    id: 2,
    image: membraneDensitometer,
    fr: "Densitomètre à membranes et accessoires",
    en: "Membrane densitometer with accessories",
  },
]

export const officeEquipment = [
  {
    id: 1,
    image: desktopComputer,
    fr: "Ordinateur de bureau avec imprimante",
    en: "Desktop computer with printer",
  },
  {
    id: 2,
    image: laptop,
    fr: "Ordinateur portable",
    en: "Laptop computer",
  },
]

// ============================================================
// PROJECT / FIELD WORK PHOTOS — each with FR + EN description
// ============================================================

export const projectPhotos = [
  {
    id: 1,
    image: fieldwork1,
    category: "Routier",
    fr: "Travaux géotechniques routiers — Yaoundé",
    en: "Road geotechnical works — Yaoundé",
  },
  {
    id: 2,
    image: fieldwork2,
    category: "Fondations",
    fr: "Études de fondations sur chantier",
    en: "Foundation studies on site",
  },
  {
    id: 3,
    image: fieldwork3,
    category: "Routier",
    fr: "Contrôle qualité chaussée routière",
    en: "Road pavement quality control",
  },
  {
    id: 4,
    image: fieldwork4,
    category: "Géophysique",
    fr: "Investigations géophysiques de terrain",
    en: "Field geophysical investigations",
  },
  {
    id: 5,
    image: fieldwork5,
    category: "Hydrogéologie",
    fr: "Études hydrogéologiques — reconnaissance terrain",
    en: "Hydrogeological studies — field survey",
  },
  {
    id: 6,
    image: fieldwork6,
    category: "Fondations",
    fr: "Sondages et forages pour études de fondations",
    en: "Borings and drillings for foundation studies",
  },
  {
    id: 7,
    image: fieldwork7,
    category: "Routier",
    fr: "Essais de compactage et contrôle de chantier",
    en: "Compaction tests and site control",
  },
]

// ============================================================
// BRANDING EXPORTS
// ============================================================
export { companyBanner, companyLogo, fieldwork1, fieldwork7 }
