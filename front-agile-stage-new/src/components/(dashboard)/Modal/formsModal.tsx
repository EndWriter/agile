import {
  KitExamples,
  kitPage,
} from "@/components/(dashboardEditor)/DisplayerType.tsx/DisplayerInterfaces";
import {
  BlocDataInterface,
  CertificationDataInterface,
  CompetenceDataInterface,
  ModuleDataInterface,
  UserInterface,
} from "@/interfaces/dataInterface";
import {
  KitDataInterface,
  PageChapterType,
} from "../TableKitCommercial/interfaceKit";

export type DurationChapter<T extends string> = T extends "module"
  ? {
      type: "module";
      name: string;
      value: number;
      hasChange: boolean;
      is_visible: boolean;
      default_value: number;
      custom_offer: boolean;
    }
  : T extends "skill"
  ? {
      type: "skill";
      name: string;
      value: number;
      hasChange: boolean;
      is_visible: boolean;
      default_value: number;
      modules: DurationChapter<"module">[];
    }
  : T extends "block"
  ? {
      type: "block";
      name: string;
      value: number;
      hasChange: boolean;
      is_visible: boolean;
      default_value: number;
      skills: DurationChapter<"skill">[];
    }
  : T extends "certification"
  ? {
      type: "certification";
      name: string;
      value: number;
      hasChange: boolean;
      is_visible: boolean;
      default_value: number;
      blocks: DurationChapter<"block">[];
    }
  : T extends "stage"
  ? {
      type: "stage";
      name: string;
      value: number;
      hasChange: boolean;
      is_visible: boolean;
      default_value: number;
    }
  : never;

export type DurationFormData = {
  name: string;
  value: number;
  sections: {
    name: string;
    value: number;
    chapters: (
      | DurationChapter<"module">
      | DurationChapter<"skill">
      | DurationChapter<"block">
      | DurationChapter<"certification">
      | DurationChapter<"stage">
    )[];
  }[];
};

/* MODULE FORM */
export interface ModuleFormData {
  id: number;
  title: string;
  domain: string;
  is_custom: boolean;
  teaching_modality_type?: string;
  short_title?: string;
  internal_code?: string;
  duration?: number;
  quarter_day_duration?: number;
  hours_duration?: number;
  is_visible?: boolean;
  order: number;
  status: string;
  last_modif: string;
  fields: {
    id: number;
    title: string;
    content: string | number;
    name: string;
    default_content: string;
    max_length: number;
    tooltip: string;
  }[];
  idUser: number;
  hour_types?: string;
  module_types?: string;
  created_by?: UserInterface;
}

export const ModuleFormData: ModuleFormData = {
  id: 0,
  title: "",
  short_title: "",
  is_custom: false,
  teaching_modality_type: "",
  domain: "",
  internal_code: "",
  is_visible: true,
  duration: 0,
  quarter_day_duration: 0,
  hours_duration: 0,
  order: 0,
  status: "brouillon",
  last_modif: "",
  fields: [],
  idUser: 0,
  hour_types: "",
  module_types: "",
};

/* COMPETENCE FORM */
export interface CompetenceFormData {
  id: number;

  title: string;
  origin: string;
  internal_code?: string | undefined;
  external_code?: string | undefined;
  hours_duration?: number | undefined;
  duration?: number | undefined;
  certifier?: string | undefined;
  external_url?: string | undefined;
  external_end_date?: string | undefined;
  external_creation_date?: string | undefined;
  order: number;
  status: string;
  last_modif: string;
  is_visible: boolean;
  modules: ModuleFormData[];
  idUser: number;
  created_by?: UserInterface;
}

export const CompetenceFormData: CompetenceFormData = {
  id: 0,
  title: "",
  internal_code: "",
  origin: "",
  duration: undefined,
  hours_duration: undefined,
  external_code: undefined,
  external_url: undefined,
  external_end_date: undefined,
  external_creation_date: undefined,
  certifier: undefined,
  status: "brouillon",
  last_modif: "",
  is_visible: true,
  order: 0,
  modules: [],
  idUser: 0,
};

/* BLOC FORM */
export interface BlocFormData {
  id: number;

  title: string;
  internal_code?: string | undefined;
  external_url?: string | undefined;
  external_creation_date?: string | undefined;
  external_end_date?: string | undefined;
  external_code?: string | undefined;
  certifier?: string | undefined;
  hours_duration?: number | undefined;
  order: number;
  status: string;
  last_modif: string;

  is_visible: boolean;
  competences: CompetenceFormData[];
  idUser: number;
  created_by?: UserInterface;
}

export const BlocFormData: BlocFormData = {
  id: 0,
  title: "",
  internal_code: undefined,
  external_url: undefined,
  external_creation_date: undefined,
  external_end_date: undefined,
  external_code: undefined,
  hours_duration: undefined,
  certifier: undefined,
  order: 0,
  status: "brouillon",
  last_modif: "",
  is_visible: true,
  competences: [],
  idUser: 0,
};

/* CERTIFICATION FORM */
export interface CertificationFormData {
  id: number;
  type: string;
  title: string;
  qualification_level?: number;
  // public_type: string;
  hours_duration?: number | undefined;
  internal_code?: string | undefined;
  external_url?: string | undefined;
  external_creation_date?: string | undefined;
  external_end_date?: string | undefined;
  external_code?: string | undefined;
  certifier?: string | undefined;
  status: string;
  is_visible: boolean;
  last_modif: string;
  blocs: BlocFormData[];
  idUser: number;
  level: number;
  order: number;
  created_by?: UserInterface;
}

export const CertificationFormData: CertificationFormData = {
  id: 0,
  title: "",
  type: "",
  qualification_level: undefined,
  // public_type: "",
  internal_code: undefined,
  hours_duration: undefined,
  external_url: undefined,
  external_creation_date: undefined,
  external_end_date: undefined,
  external_code: undefined,
  certifier: undefined,
  status: "brouillon",
  is_visible: true,
  last_modif: "",
  blocs: [],
  level: 0,
  order: 0,
  idUser: 0,
};

export interface KitFormData {
  id: number;
  title: string;
  pages: (
    | PageChapterType<"Free page 1">
    | PageChapterType<"Free page 2">
    | PageChapterType<"Free page 3">
    | PageChapterType<"Free page 4">
  )[];
  public_type: string | null;
  type: string | null;
  status: string;
  last_modif: Date;
}

export interface ProgrammeFormData {
  id: number; // Utilisé pour correspondre au type de la base de données
  title: string; // Titre du programme
  pdf_title: string; // Titre du pdf du programme
  client: string;
  public_type: string; // Type de visibilité du programme (par exemple : "FC")
  domain: string;
  internal_code: string;
  linked_products: ProduitFormData[];
  idUser: 0;
  offer?: string;
  status: string;
  clientwise_status: string;
  created_by?: string;
}

export const ProgrammeFormData: ProgrammeFormData = {
  id: 0, // Exemple d'ID, à remplacer par un ID valide
  title: "", // Titre du programme
  pdf_title: "", // Titre du pdf du programme
  client: "", // Client du programme
  public_type: "", // Type de visibilité du programme (par exemple : "FC")
  domain: "", // ID du domaine associé au programme
  internal_code: "", // Code interne du programme
  linked_products: [], // Liste des produits liés au programme
  idUser: 0,
  offer: "",
  status: "",
  clientwise_status: "",
  created_by: "",
};

export interface FormationFormData {
  id: number; // Utilisez number pour correspondre au type de la base de données
  title: string; // Titre de la formation
  short_title: string; // Titre court pour la formation
  internal_code: string; // Code interne de la formation
  last_modif: string; // État de la formation (par exemple : "brouillon", "publié", etc.)
  is_custom: boolean; // Indique si la formation est personnalisée
  accreditation_month_duration: number; // Durée de l'accréditation en mois
  public_type: string[]; // Type de visibilité de la formation (par exemple : "FC")
  is_long_formation: boolean; // Boolean indiquant la longueur de la formation
  domain: string; // ID du domaine associé à la formation
  subdomain: string; // ID du sous-domaine associé (peut être null)
  level: number | null;
  level_description: string | null;
  type: string;
  sites: string[];
  hours_duration: number;
  multisites_constraints: string;
  created_by: string;
  status: string;
  link_object:
    | ModuleDataInterface
    | CompetenceDataInterface
    | BlocDataInterface
    | CertificationDataInterface
    | null;
  fields: {
    id: number;
    title: string;
    content: string | number;
    name: string;
    default_content: string;
    max_length: number;
  }[];
}

export const FormationFormData: FormationFormData = {
  id: 0, // Exemple d'ID, à remplacer par un ID valide
  title: "", // Titre de la formation
  short_title: "", // Titre court pour la formation
  internal_code: "", // Code interne de la formation
  last_modif: "", // État de la formation (par exemple : "brouillon", "publié", etc.)
  is_custom: false, // Indique si la formation est personnalisée
  accreditation_month_duration: 0, // Durée de l'accréditation en mois
  public_type: [], // Type de visibilité de la formation (par exemple : "FC")
  is_long_formation: false, // Boolean indiquant la longueur de la formation
  domain: "", // ID du domaine associé à la formation
  subdomain: "", // ID du sous-domaine associé (peut être null)
  level: 0,
  level_description: "",
  type: "",
  sites: [],
  hours_duration: 0,
  multisites_constraints: "",
  status: "",
  created_by: "",
  link_object: null, // Objet associé à la formation (par exemple : Module, Compétence, Bloc, Certification)
  fields: [], // Liste des champs de la formation
};

/* PRODUCT FORM */
export interface ProduitFormData {
  id: number;
  title: string;
  short_title: string;
  internal_code: string;
  public_type: string;
  price_type: string;
  selling_price: number;
  margin: number;
  tva: number;
  funders: string[] | null;
  custom_offer: boolean;
  admin_site: string;
  teaching_modalities: string[] | null;
  similar_products_relation: ProduitFormData[] | null;
  commercial_chapters: KitDataInterface[] | null;
  publication_type: string[];
  type: string;
  domain: string;
  hours_duration: number | null;
  fields: {
    id: number;
    title: string;
    content: string | number;
    name: string;
    default_content: string;
    max_length: number;
  }[];
  link_object: FormationFormData | null;
  status: string;
  idUser: number;
  exports: string[];
  created_by?: UserInterface;
  last_modif: string;
  partners: {
    name:string;
    is_secondary: boolean;
  }[];
  access_level: string;
}

export const ProduitFormData: ProduitFormData = {
  id: 0,
  title: "",
  short_title: "",
  internal_code: "",
  public_type: "",
  price_type: "",
  selling_price: 0,
  margin: 0,
  tva: 0,
  type: "",
  domain: "",
  funders: null,
  custom_offer: false,
  admin_site: "",
  teaching_modalities: null,
  similar_products_relation: null,
  commercial_chapters: null,
  publication_type: [],
  hours_duration: null,
  fields: [],
  link_object: null,
  status: "",
  idUser: 0,
  created_by: undefined,
  exports: [],
  last_modif: "",
  partners: [],
  access_level: "",
};
