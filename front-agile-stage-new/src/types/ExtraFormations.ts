/**
 * Cette interface définit la structure des objets "ExtraFormations",
 * qui contiennent des informations détaillées et supplémentaires sur les formations.
 */

export interface ExtraFormations {
    short_name: string | null;
    level: string;
    diplome_id: number;
    diploma_code: string;
    rncp_link: string;
    rncp_publication_date: string;
    rncp_end_date: string;
    certifier: string;
    qualification_level: string;
    job_description: string;
    practical_application: string;
    training_pace: string;
    access: string;
    carrer_opportunities: string;
    further_study: string;
    formation_id: string;
    training_benefits: string;
    nomenclature_level: string;
    long_job_description: string;
    long_practical_application: string;
    formation: string;
}