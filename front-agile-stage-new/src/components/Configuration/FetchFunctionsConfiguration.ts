import { User } from "next-auth";
import {
  admin_sites,
  certification_type,
  certifiers,
  clients,
  funders,
  mails,
  sites,
  subdomain,
} from "./ConfigType";
import checkErrorAfterFetch from "@/utils/errorHandler/checkErrorAfterFetch";
import { toast } from "react-toastify";
import { getHeader } from "@/utils/fetch/getHeader";
import { ConfigData } from "./RenderConfigCard";

export const fetchElementsConfig = async (
  id: number,
  item:
    | sites
    | admin_sites
    | funders
    | clients
    | certifiers
    | subdomain
    | certification_type
    | ConfigData
    | mails,
  route: string,
  user: User
): Promise<any> => {
  try {
    const response = await fetch(
      `${process.env.NEXT_API_DOMAIN}api/${route}${id}`,
      {
        headers: getHeader(user),
        method: "POST",
        body: JSON.stringify(item),
      }
    );
    const data = await response.json();
    // Check for error
    const containAnyError = checkErrorAfterFetch(response, data);
    if (!containAnyError) {
      return;
    }
    return true;
  } catch (err) {
    toast.error("Une erreur est survenue");
    throw new Error("Une erreur est survenue");
  }
};

export const fetchDeleteElementsConfig = async (
  id: number,
  item:
    | sites
    | admin_sites
    | funders
    | clients
    | certifiers
    | subdomain
    | certification_type
    | ConfigData
    | mails,
  route: string,
  user: User
): Promise<any> => {
  try {
    const response = await fetch(
      `${process.env.NEXT_API_DOMAIN}api/${route}${id}`,
      {
        headers: getHeader(user),
        method: "delete",
      }
    );
    const data = await response.json();
    // Check for error
    const containAnyError = checkErrorAfterFetch(response, data);
    if (!containAnyError) {
      return false;
    }
    return true;
  } catch (err) {
    toast.error("Une erreur est survenue");
    throw new Error("Une erreur est survenue");
  }
};

export const fetchCreateElementsConfig = async (
  item: {
    [key: string]: {
      name: string;
      translated: string;
      type: string;
      selected?: (
        | { id: number; name: string }
        | { name: string; value: string }
      )[];
      value: string;
    };
  },
  route: string,
  user: User
): Promise<any> => {
  try {
    const response = await fetch(`${process.env.NEXT_API_DOMAIN}api/${route}`, {
      headers: getHeader(user),
      method: "POST",
      body: JSON.stringify(item),
    });
    const data = await response.json();
    const containAnyError = checkErrorAfterFetch(response, data);
    if (!containAnyError) {
      return false;
    }
    return data.content;
  } catch (err) {
    toast.error("Une erreur est survenue");
    throw new Error("Une erreur est survenue");
  }
};
