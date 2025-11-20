export const getNameByTab = (rowName: string) => {
  switch (rowName) {
    case "kit":
      return "Fiche Commerciales";
    case "fiche-commerciale":
      return "Fiches Commerciales";
    case "produit":
      return "Produits";
    case "produit-search":
      return "Produits";
    case "certification":
      return "Certifications";
    case "bloc":
      return "Blocs";
    case "competence":
      return "Compétences";
    case "module":
      return "Modules";
    case "programme":
      return "Programmes";

    default:
      return "Nom";
  }
};
