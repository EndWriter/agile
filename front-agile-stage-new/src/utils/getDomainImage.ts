/**
 * Fonction pour obtenir l'image du domaine
 * @param domain
 * @returns
 */
export const getDomainImage = (domain: string) => {
  switch (domain) {
    case "Digital":
      return "/img/digital.svg";
    case "Management":
      return "/img/management.svg";
    case "Technologie":
      return "/img/technologie.svg";
    default:
      return "";
  }
};
