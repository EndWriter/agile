export const findTypeOf = (
  type: string,
  towardDatabase: boolean,
  plurial: boolean
) => {
  if (type == undefined || type == null) {
    return "";
  }
  if (towardDatabase) {
    if (type.toLowerCase() === "module" || type.toLowerCase() === "modules") {
      return plurial ? "modules" : "module";
    }
    if (
      type.toLowerCase() === "competence" ||
      type.toLowerCase() === "competences" ||
      type.toLowerCase() === "compétences" ||
      type.toLowerCase() === "skill" ||
      type.toLowerCase() === "skills"
    ) {
      return plurial ? "skills" : "skill";
    }
    if (
      type.toLowerCase() === "bloc" ||
      type.toLowerCase() === "blocs" ||
      type.toLowerCase() === "block" ||
      type.toLowerCase() === "blocks"
    ) {
      return plurial ? "blocks" : "block";
    }
    if (
      type.toLowerCase() === "certification" ||
      type.toLowerCase() === "certifications"
    ) {
      return plurial ? "certifications" : "certification";
    }
    if (type.toLowerCase() === "produit" || type.toLowerCase() === "produits") {
      return plurial ? "products" : "product";
    }
    if (
      type.toLowerCase() === "formation" ||
      type.toLowerCase() === "formations"
    ) {
      return plurial ? "formations" : "formation";
    }
    if (
      type.toLowerCase() === "programme" ||
      type.toLowerCase() === "programmes"
    ) {
      return plurial ? "programs" : "program";
    }
  } else {
    if (type.toLowerCase() === "module" || type.toLowerCase() === "modules") {
      return plurial ? "modules" : "module";
    }
    if (type.toLowerCase() === "skill" || type.toLowerCase() === "skills") {
      return plurial ? "competences" : "competence";
    }
    if (type.toLowerCase() === "block" || type.toLowerCase() === "blocks") {
      return plurial ? "blocs" : "bloc";
    }
    if (
      type.toLowerCase() === "certification" ||
      type.toLowerCase() === "certifications"
    ) {
      return plurial ? "certifications" : "certification";
    }
    if (type.toLowerCase() === "product" || type.toLowerCase() === "products") {
      return plurial ? "produits" : "produit";
    }
    if (
      type.toLowerCase() === "formation" ||
      type.toLowerCase() === "formations"
    ) {
      return plurial ? "formations" : "formation";
    }
    if (type.toLowerCase() === "program" || type.toLowerCase() === "programs") {
      return plurial ? "programmes" : "programme";
    }
  }
  if (
    type.toLowerCase() == "produit-search" ||
    type.toLowerCase() == "similar"
  ) {
    return "products";
  }

  return type.toLowerCase();
};
