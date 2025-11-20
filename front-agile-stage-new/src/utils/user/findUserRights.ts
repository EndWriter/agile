import { User } from "next-auth";

export default function findUserRights(
  user: User,
  actualTab: string,
  id?: number
): boolean {
  if (
    (actualTab === "module" ||
      actualTab === "competence" ||
      actualTab === "bloc" ||
      actualTab === "certification" ||
      actualTab === "formation") &&
    user.role.CONTENT === "EDIT"
  ) {
    return true;
  }
  if (actualTab === "produit" && user.role.PRODUCT === "EDIT") {
    return true;
  }
  if (actualTab === "fiche-commerciale" && user.role.COMMERCIAL === "EDIT") {
    return true;
  }
  if (actualTab === "fiche-contractuelle" && user.role.COMMERCIAL === "EDIT") {
    return true;
  }
  if (actualTab === "export" && user.role.EXPORT === "EDIT") {
    return true;
  }
  if (
    (actualTab === "users" || actualTab == "config") &&
    user.role.ADMIN === "EDIT"
  ) {
    return true;
  }
  if (actualTab === "programme" && user.role.OFFER === "EDIT") {
    if (id !== undefined) {
      if (Number.parseInt(user.id) == id) {
        return true;
      } else {
        return false;
      }
    }
    return true;
  }
  if (actualTab == "publication" && user.role.OFFER === "EDIT") {
    return true;
  }
  if (actualTab == "configuration" && user.role.ADMIN == "EDIT") {
    return true;
  }
  if (actualTab == "configuration-commerciale" && user.role.ADMIN == "EDIT") {
    return true;
  }
  return false;
}
