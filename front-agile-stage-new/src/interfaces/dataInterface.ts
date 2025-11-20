import {
  BlocFormData,
  CertificationFormData,
  CompetenceFormData,
  FormationFormData,
  ModuleFormData,
  ProduitFormData,
} from "@/components/(dashboard)/Modal/formsModal";
import { KitDataInterface } from "@/components/(dashboard)/TableKitCommercial/interfaceKit";
import {
  DurationSummary,
  FreePage1,
  FreePage2,
  FreePage3,
  FrontCover,
  ProductDescription,
  Stage,
  Summary,
} from "@/components/(dashboardEditor)/ProgramEditor/ProgramTypes";

export interface UserInterface {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
}

export interface ModuleDataInterface {
  id: number;
  title: string;
  short_title: string;
  internal_code: string;
  quarter_day_duration: number;
  hours_duration: number;
  teaching_modality_type: string;
  is_custom: boolean;
  status: string;
  last_modif: string;
  goals_resume: string;
  domain_id: string;
  domain: string;
  order: number;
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
  hour_types: string;
  module_types: string;
  created_by: UserInterface;
}

export interface CompetenceDataInterface {
  id: number;
  title: string;
  origin: string;
  internal_code: string;
  certifier: string;
  status: string;
  last_modif: string;
  external_url: string;
  external_creation_date: string;
  external_end_date: string;
  external_code: string;
  public_type: string;
  type: string;
  hours_duration: number;
  order: number;

  modules: ModuleDataInterface[];
  idUser: number;
  created_by: UserInterface;
}

export interface BlocDataInterface {
  id: number;
  title: string;
  origin: string;
  internal_code: string;
  certifier: string;
  status: string;
  last_modif: string;
  external_url: string;
  external_creation_date: string;
  external_end_date: string;
  external_code: string;
  order: number;
  skills: CompetenceDataInterface[];
  idUser: number;
  created_by: UserInterface;
}

export interface CertificationDataInterface {
  id: number;
  title: string;
  public_type: string;
  internal_code: string;
  certifier: string;
  status: string;
  last_modif: string;
  external_url: string;
  external_creation_date: string;
  external_end_date: string;
  external_code: string;
  type: string;
  qualification_level: number;
  blocks: BlocDataInterface[];
  idUser: number;
  created_by: UserInterface;
  level: number;
}

export interface ProductDataInterface {
  id: number; // Utilisé pour correspondre au type de la base de données
  title: string; // Titre du produit
  short_title: string; // Titre court pour le produit
  internal_code: string; // Code interne du produit
  public_type: string; // Type de visibilité du produit (par exemple : "FC")
  price_type: string; // Type de prix du produit
  selling_price: number; // Prix de vente du produit
  custom_offer: boolean;
  margin: number; // Marge du produit
  tva: number; // TVA appliqué au produit
  funders: string[] | null;
  admin_site: string;
  domain: string; // ID du domaine associé au produit
  teaching_modalities: string[] | null;
  similar_products_relation: ProduitFormData[] | null;
  commercial_chapters: KitDataInterface[] | null;
  publication_type: string[];
  hours_duration: number | null;
  type: string;
  exports: string[];
  fields: {
    id: number;
    title: string;
    content: string | number;
    name: string;
    default_content: string;
    tooltip: string;
    max_length: number;
  }[];
  partners: {
    name:string;
    is_secondary: boolean;
  }[];
  link_object: FormationFormData | null;
  status: string;
  access_level: string;
  idUser: number;
  created_by?: UserInterface;
  last_modif: string; // État du produit (par exemple : "brouillon", "publié", etc.)
}

export interface FormationDataInterface {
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
    | CertificationDataInterface;
  fields: {
    id: number;
    title: string;
    content: string | number;
    name: string;
    default_content: string;
    tooltip: string;
    max_length: number;
  }[];
}

export interface ProgrammeDataInterface {
  id: number;
  title: string;
  pdf_title?: string;
  owner: UserInterface;
  status: string;
  public_type: string;
  domain: string | null;
  offer: string | null;
  clientwise_status: string;
  sections: {
    section: { id: number; name: string; order: number; is_visible: boolean };
    chapters: (
      | FrontCover
      | Summary
      | DurationSummary
      | FreePage1
      | FreePage2
      | FreePage3
      | ProductDescription
      | Stage
    )[];
  }[];

  internal_code: string;
  last_modif: string;
  idUser: number;
  created_by: UserInterface;
}

export interface ProductExportDataInterface {
  id: number; // Utilisé pour correspondre au type de la base de données
  title: string; // Titre du produit
  short_title: string; // Titre court pour le produit
  internal_code: string; // Code interne du produit
  public_type: string; // Type de visibilité du produit (par exemple : "FC")
  domain: string; // ID du domaine associé au produit
  type: string;
  status: string; // État du produit (par exemple : "brouillon", "publié", etc.)

  exports: string[];
  created_by?: UserInterface;
  last_modif: string;
}

export interface UserData {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  deleted_at: string | null;
  rights: [];
}

export function isType(
  obj: any
): obj is
  | ModuleFormData
  | BlocFormData
  | CompetenceFormData
  | CertificationFormData {
  if (!obj) return false;

  if (obj === "module") {
    return true;
  }
  if (obj === "bloc") {
    return true;
  }
  if (obj === "competence") {
    return true;
  }
  if (obj === "certification") {
    return true;
  }
  return false;
}
