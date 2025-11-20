export const changeNameStatus = (name: any, isProgram?:boolean) => {
  if (isProgram) {
    switch (name) {
      case "publie":
        return "Publié";
      case "valide":
        return "Validé";
      case "en_cours":
        return "En cours";
      case "archive":
        return "Archivé";
      case "brouillon":
        return "Brouillon";
      case "pret":
        return "Validé";
      default:
        return "Brouillon";
    }
  }
  switch (name) {
    case "publie":
      return "Publié";
    case "valide":
      return "Validé";
    case "en_cours":
      return "En cours";
    case "archive":
      return "Archivé";
    case "read":
      return "À relire";
    case "pret":
      return "Prêt";
    default:
      return "À relire";
  }
};