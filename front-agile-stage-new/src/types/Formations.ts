import { ExtraFormations } from "./ExtraFormations";

/**
 * Cette interface définit la structure des objets "Formations",
 * qui représentent les formations avec leurs détails et caractéristiques spécifiques.
 */

export interface Formations {
  id: string;
  created_at: string;
  updated_at: string;
  type: string;
  title: string;
  auteur: string;
  client: string;
  etat_id?: number;
  formation_type: string;
  domain: string;
  domaine_id: number;
  internal_code: string | null;
  national_code: string;
  version: number;
  objectives: string;
  public: string;
  prerequisites: string;
  handicap: string;
  method: string;
  duration: number;
  delay: string;
  evaluation: string;
  validation: string;
  price: string;
  program: string;
  archived_at: string | null;
  status: number;
  is_active: boolean;
  comment: string | null;
  priority: number;
  relation_id: string | null;
  half_day_duration: string | null;
  is_long_formation: string;
  visibility: boolean;
  is_certification: boolean;
  long_program: string | null;
  long_objectives: string | null;
  long_public: string | null;
  long_prerequisites: string | null;
  extra_formations?: ExtraFormations | null;
  site_id: (string | number | number[])[];
  competenceType: string | undefined;
  sur_mesure?: boolean;
}
