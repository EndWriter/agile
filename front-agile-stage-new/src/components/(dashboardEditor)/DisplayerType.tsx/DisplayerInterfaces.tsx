export interface Module {
  id: string;
  title: string;
  domaine: string;
  internal_code: string;
  duration: number;
  half_day_duration: number;
  goals: string;
  // goals_resume: string;
  program: string;
  // program_resume: string;
  method: string;
}
export interface Competence {
  id: string;
  title: string;
  competence_type: string;
  internal_code?: number;
  fr_competence_code?: number;
  duration?: number;
  half_day_duration?: number;
  modules: Module[];
}

export interface Bloc {
  id: string;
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
  id: string;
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
