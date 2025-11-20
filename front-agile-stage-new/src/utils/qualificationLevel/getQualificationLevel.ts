export function getQualificationLevel(name: string) {
  switch (name) {
    case "Bac Pro : Baccalauréat Professionnel":
      return 4;
    case "Titre Pro : Titre Professionnel":
      return 4;
    case "Licence Pro : Licence Professionnelle":
      return 6;
    case "Bachelor":
      return 6;
    case "Ingénieur":
      return 7;
    case "MS : Master of Science":
      return 7;
    case "Master : Master reconnu par les universités":
      return 7;
    case "Mastère : Titre de niveau 7":
      return 7;
    case "CCPM : Certificat de Compétences Professionnelles de la Métallurgie":
      return 5;
    case "CQP : Certificat de Qualification Professionnelle":
      return 5;
    case "CQPM : Certificat de Qualification Paritaire de la Métallurgie":
      return 5;
    case "CQPI : CQP Interbranches":
      return 5;
    case "CS : Certification de Spécialisation":
      return 3;
    case "Ecoles UIMM : Ecole du Management ou école PSSE":
      return 5;
    case "BTS : Brevet de Technicien Supérieur":
      return 5;
    case "DCG : Diplôme de Comptabilité de de Gestion":
      return 6;
    case "DSCG : Diplôme Supérieur de Comptabilité de de Gestion":
      return 7;
    default:
      return 0;
  }
}
