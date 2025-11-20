export const findTypeByChildren = (item: any, fromDataInterface?: boolean) => {
  if (item == undefined && item == null) return "";
  if (Object.keys(item).includes("modules")) return "competence";
  if (Object.keys(item).includes("skills")) return "bloc";
  if (Object.keys(item).includes("blocks")) return "certification";
  if (fromDataInterface !== undefined && fromDataInterface) {
    if (Object.keys(item).includes("modules")) return "competence";
    if (Object.keys(item).includes("competences")) return "bloc";
    if (Object.keys(item).includes("blocs")) return "certification";
  }

  return "module";
};
