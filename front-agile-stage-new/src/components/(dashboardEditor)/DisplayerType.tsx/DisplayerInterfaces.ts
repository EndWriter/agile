export interface Module {
  id: number;
  title: string;
  domaine: string;
  internal_code: string;
  // duration: number;
  half_day_duration: number;
  fields: {
    content: string | number;
    field_type: string;
  };
  goals: string;
  // goals_resume: string;
  program: string;
  // program_resume: string;
  method: string;
}
export interface Competence {
  id: number;
  title: string;
  competence_type: string;
  internal_code?: number;
  fr_competence_code?: number;
  duration?: number;
  half_day_duration?: number;
  modules: Module[];
}

export interface Bloc {
  id: number;
  title: string;
  fr_competence_code?: number;
  internal_code?: number;
  register_specifique_code?: number;
  url_france_competence?: string;
  creation_date_france_competence?: string;
  ended_date_france_competence?: string;
  organisme_certificate?: string;
  duration?: number;
  half_day_duration?: number;
  competences: Competence[];
}
export interface Certification {
  id: number;
  title: string;
  internal_code?: number;
  register_specifique_code?: number;
  url_france_competence?: string;
  creation_date_france_competence?: string;
  ended_date_france_competence?: string;
  fr_competence_code?: number;
  organisme_certificate?: string;
  duration?: number;
  half_day_duration?: number;
  blocs: Bloc[];
}

export interface Product {
  title: number;
  abrege: string;
  internal_code: string;
  dedicated_products: string[];
  habilitation_month_duration: string;
  public: string[];
  is_long_formation: string[];
  domaine: string[];
  similar_formations: string[];
  admin_sites: string[];
  sites: string[];
  contacts: string[];
  long_objectives: string;
  objectives: string;
  long_program: string;
  program: string;
  long_public: string;
  public_description: string;
  handicap: string;
  long_method: string;
  method: string;
  delay: string;
  long_evaluation: string;
  evaluation: string;
  validation: string;
  price: string;
  specific: string;
  access: string;
  long_job_description: string;
  job_description: string;
  long_practical_applications: string;
  practical_applications: string;
  training_pace: string;
  career_opportunities: string;
  further_study: string;
  comment: string;
  duration: string;
  half_day_duration: number;
  isAvailable: boolean;
  type: "module" | "competence" | "bloc" | "certification"; // Propriété discriminante
  content: Module | Competence | Bloc | Certification; // Union des types
}

export interface KitExamples {
  title: string;
  pages: kitPage[];
}

export interface kitPage {
  type: number;
  page_title_1: string;
  cadre_title_1: string;
  cadre_texte_1: string;
  cadre_title_2: string;
  cadre_texte_2: string;
  cadre_title_3: string;
  cadre_texte_3: string;
  legende_cadre_3?: string;
  credit_cadre_3?: string;
  cadre_title_4?: string;
  cadre_texte_4?: string;
  legende_cadre_4?: string;
  credit_cadre_4?: string;
  legende_image_1: string;
  credit_image_1: string;
  imageSrc: string[];
}
