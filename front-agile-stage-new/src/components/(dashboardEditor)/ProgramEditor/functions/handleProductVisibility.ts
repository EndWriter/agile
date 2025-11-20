import {
  BlocFormData,
  CertificationFormData,
  CompetenceFormData,
  ModuleFormData,
  ProduitFormData,
} from "@/components/(dashboard)/Modal/formsModal";

export const handleProductVisibility = (
  type: string,
  product: ProduitFormData,
  index: string[]
): ProduitFormData => {
  const elementToHandle = product.link_object?.link_object as any;
  if (
    elementToHandle === undefined ||
    elementToHandle === null ||
    product.link_object?.link_object === null ||
    product.link_object?.link_object === undefined
  ) {
    return product;
  }
  // Vérifie dynamiquement la profondeur pour trouver la cible
  if (type === "module") {
    if (index.length === 2) {
      // Cacher un module directement dans le produit
      (elementToHandle as ModuleFormData).is_visible = !(
        elementToHandle as ModuleFormData
      ).is_visible;
    } else if (index.length === 4) {
      // Cacher un module dans une compétence
      (
        (elementToHandle as CompetenceFormData).modules[
          Number.parseInt(index[3])
        ] as ModuleFormData
      ).is_visible = !(
        (elementToHandle as CompetenceFormData).modules[
          Number.parseInt(index[3])
        ] as ModuleFormData
      ).is_visible;
    } else if (index.length === 6) {
      // Cacher un module dans un bloc -> compétence
      (
        (
          (elementToHandle as BlocFormData).competences[
            Number.parseInt(index[3])
          ] as CompetenceFormData
        ).modules[Number.parseInt(index[5])] as ModuleFormData
      ).is_visible = !(
        (
          (elementToHandle as BlocFormData).competences[
            Number.parseInt(index[3])
          ] as CompetenceFormData
        ).modules[Number.parseInt(index[5])] as ModuleFormData
      ).is_visible;
    } else if (index.length === 8) {
      // Cacher un module dans une certification -> bloc -> compétence
      (
        (
          (
            (elementToHandle as CertificationFormData).blocs[
              Number.parseInt(index[3])
            ] as BlocFormData
          ).competences[Number.parseInt(index[5])] as CompetenceFormData
        ).modules[Number.parseInt(index[7])] as ModuleFormData
      ).is_visible = !(
        (
          (
            (elementToHandle as CertificationFormData).blocs[
              Number.parseInt(index[3])
            ] as BlocFormData
          ).competences[Number.parseInt(index[5])] as CompetenceFormData
        ).modules[Number.parseInt(index[7])] as ModuleFormData
      ).is_visible;
    }
  } else if (type === "competence") {
    if (index.length == 2) {
      (elementToHandle as CompetenceFormData).is_visible = !(
        elementToHandle as CompetenceFormData
      ).is_visible;
    }
    if (index.length === 4) {
      // Cacher une compétence directement dans un bloc
      (
        (elementToHandle as BlocFormData).competences[
          Number.parseInt(index[3])
        ] as CompetenceFormData
      ).is_visible = !(
        (elementToHandle as BlocFormData).competences[
          Number.parseInt(index[3])
        ] as CompetenceFormData
      ).is_visible;
    } else if (index.length === 6) {
      // Cacher une compétence dans une certification -> bloc
      (
        (
          (elementToHandle as CertificationFormData).blocs[
            Number.parseInt(index[3])
          ] as BlocFormData
        ).competences[Number.parseInt(index[5])] as CompetenceFormData
      ).is_visible = !(
        (
          (elementToHandle as CertificationFormData).blocs[
            Number.parseInt(index[3])
          ] as BlocFormData
        ).competences[Number.parseInt(index[5])] as CompetenceFormData
      ).is_visible;
    }
  } else if (type === "bloc") {
    if (index.length === 2) {
      (elementToHandle as BlocFormData).is_visible = !(
        elementToHandle as BlocFormData
      ).is_visible;
    } else if (index.length === 4) {
      // Cacher un bloc directement dans un certification
      (
        (elementToHandle as CertificationFormData).blocs[
          Number.parseInt(index[3])
        ] as BlocFormData
      ).is_visible = !(
        (elementToHandle as CertificationFormData).blocs[
          Number.parseInt(index[3])
        ] as BlocFormData
      ).is_visible;
    }
  } else if (type === "certification") {
    (elementToHandle as CertificationFormData).is_visible = !(
      elementToHandle as CertificationFormData
    ).is_visible;
  }
  // Met à jour le produit avec la nouvelle visibilité
  product.link_object.link_object = elementToHandle as any;
  return product;
};
