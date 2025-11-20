import { KitDataInterface } from "../TableKitCommercial/interfaceKit";
import {
  BlocDataInterface,
  CertificationDataInterface,
  CompetenceDataInterface,
  FormationDataInterface,
  ModuleDataInterface,
  ProductDataInterface,
  ProgrammeDataInterface,
} from "@/interfaces/dataInterface";
import { toast } from "react-toastify";
import { User } from "next-auth";
import { toastError } from "@/utils/errorHandler/toastError";
import checkErrorAfterFetch from "@/utils/errorHandler/checkErrorAfterFetch";
import { getHeader } from "@/utils/fetch/getHeader";

export const fetchItem = async (
  id: number,
  type: string,
  user: User
): Promise<
  | ModuleDataInterface
  | CompetenceDataInterface
  | BlocDataInterface
  | CertificationDataInterface
  | ProductDataInterface
  | KitDataInterface
  | ProgrammeDataInterface
  | undefined
> => {
  try {
    switch (type) {
      case "module":
        return await fetchModule(id, user);
      case "competence":
        return await fetchCompetence(id, user);
      case "bloc":
        return await fetchBloc(id, user);
      case "certification":
        return await fetchCertification(id, user);
      case "produit":
        return await fetchProduct(id, user);
      case "programme":
        return await fetchProgram(id, user);
      case "fiche-commerciale":
        return await fetchKit(id, user);
      default:
        throw new Error(`Type inconnu : ${type}`);
    }
  } catch (error: any) {
    // Toast an error
    checkErrorAfterFetch(error, type);
    return undefined; // Ne bloque pas l'appelant, il reçoit juste "undefined"
  }
};

export const fetchModule = async (
  id: number,
  user: User
): Promise<ModuleDataInterface> => {
  try {
    const response = await fetch(
      `${process.env.NEXT_API_DOMAIN}api/modules/view/${id}`,
      {
        headers: getHeader(user),
      }
    );
    if (response.status === 404 || (response.status === 500 && !response.ok)) {
      toast.error("Erreur lors de la récupération du module");
    }
    const data = await response.json();
    return data.content;
  } catch (err) {
    throw new Error("Une erreur est survenue");
  }
};

export const fetchCompetence = async (
  id: number,
  user: User
): Promise<CompetenceDataInterface> => {
  try {
    const response = await fetch(
      `${process.env.NEXT_API_DOMAIN}api/skills/view/${id}`,
      {
        headers: getHeader(user),
      }
    );
    if (!response.ok) {
      const errorMessage =
        response.status === 404
          ? "Ressource non trouvée."
          : "Erreur serveur ou problème réseau.";
      toast.error("Erreur lors de la récupération de la compétence");
      throw new Error(errorMessage); // Stoppe le traitement ici
    }

    const data = await response.json();
    return data.content;
  } catch (err) {
    throw new Error("Une erreur est survenue");
  }
};

export const fetchBloc = async (
  id: number,
  user: User
): Promise<BlocDataInterface> => {
  try {
    const response = await fetch(
      `${process.env.NEXT_API_DOMAIN}api/blocks/view/${id}`,
      {
        headers: getHeader(user),
      }
    );
    if (!response.ok) {
      const errorMessage =
        response.status === 404
          ? "Ressource non trouvée."
          : "Erreur serveur ou problème réseau.";
      toast.error("Erreur lors de la récupération du bloc");
      throw new Error(errorMessage);
    }
    const data = await response.json();
    return data.content;
  } catch (err) {
    throw new Error("Une erreur est survenue");
  }
};

export const fetchCertification = async (
  id: number,
  user: User
): Promise<CertificationDataInterface> => {
  try {
    const response = await fetch(
      `${process.env.NEXT_API_DOMAIN}api/certifications/view/${id}`,
      {
        headers: getHeader(user),
      }
    );
    if (!response.ok) {
      const errorMessage =
        response.status === 404
          ? "Ressource non trouvée."
          : "Erreur serveur ou problème réseau.";
      toast.error("Erreur lors de la récupération de la certification");
      throw new Error(errorMessage);
    }
    const data = await response.json();
    return data.content;
  } catch (err) {
    throw new Error("Une erreur est survenue");
  }
};

export const fetchProduct = async (
  id: number,
  user: User
): Promise<ProductDataInterface> => {
  try {
    const response = await fetch(
      `${process.env.NEXT_API_DOMAIN}api/products/view/${id}`,
      {
        headers: getHeader(user),
      }
    );
    if (!response.ok) {
      const errorMessage =
        response.status === 404
          ? "Ressource non trouvée."
          : "Erreur serveur ou problème réseau.";
      toast.error(errorMessage);
      toast.error("Erreur lors de la récupération du produit");
    }
    const data = await response.json();
    return data.content;
  } catch (err) {
    throw new Error("Une erreur est survenue");
  }
};

export const fetchFormation = async (
  id: number,
  user: User
): Promise<FormationDataInterface> => {
  try {
    const response = await fetch(
      `${process.env.NEXT_API_DOMAIN}api/formations/view/${id}`,
      {
        headers: getHeader(user),
      }
    );
    if (!response.ok) {
      const errorMessage =
        response.status === 404
          ? "Ressource non trouvée."
          : "Erreur serveur ou problème réseau.";
      toast.error(errorMessage);
      toast.error("Erreur lors de la récupération de la formation");
    }
    const data = await response.json();
    return data.content;
  } catch (err) {
    throw new Error("Une erreur est survenue");
  }
};

export const fetchKit = async (
  id: number,
  user: User
): Promise<KitDataInterface> => {
  const response = await fetch(
    `${process.env.NEXT_API_DOMAIN}api/fiche-commerciale/view/${id}`,
    {
      headers: getHeader(user),
    }
  );
  if (!response.ok) {
    const errorMessage =
      response.status === 404
        ? "Ressource non trouvée."
        : "Erreur serveur ou problème réseau.";
    throw new Error(errorMessage);
  }
  const data = await response.json();
  return data.content;
};

export const fetchKitContractual = async (
  id: number,
  user: User
): Promise<KitDataInterface> => {
  const response = await fetch(
    `${process.env.NEXT_API_DOMAIN}api/fiche-contractuelle/view/${id}`,
    {
      headers: getHeader(user),
    }
  );
  if (!response.ok) {
    const errorMessage =
      response.status === 404
        ? "Ressource non trouvée."
        : "Erreur serveur ou problème réseau.";
    throw new Error(errorMessage);
  }
  const data = await response.json();
  return data.content;
};

export const fetchProgram = async (
  id: number,
  user: User
): Promise<ProgrammeDataInterface> => {
  const response = await fetch(
    `${process.env.NEXT_API_DOMAIN}api/programs/view/${id}`,
    {
      headers: getHeader(user),
    }
  );
  if (
    !response.ok ||
    response.status == 500 ||
    response.status == 400 ||
    response.status == 422
  ) {
    const errorMessage =
      response.status === 404
        ? "Ressource non trouvée."
        : "Erreur serveur ou problème réseau.";
    throw new Error(
      "Erreur lors de la récupération du programme : " + errorMessage
    );
  }
  const data = await response.json();

  return data.content;
};
