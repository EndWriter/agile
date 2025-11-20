import { User } from "next-auth";
import { useSession } from "next-auth/react";
import { toast } from "react-toastify";
import { getHeader } from "./getHeader";

export const fetchList = async (type: string, url: string, user: User) => {
  switch (type) {
    case "sites":
      return fetchSites(url, user);
    case "admin_site":
      return fetchAdminSites(url, user);
    case "funders":
      return fetchFunders(url, user);
    case "clients":
      return fetchClients(url, user);
    case "contacts":
      return [
        { id: 1, name: "alternance@formation-industries-ca.fr" },
        { id: 2, name: "fc@formation-industries-ca.fr" },
      ];
    case "certifier":
      return fetchCertifiers(url, user);
    case "certifiers":
      return fetchCertifiers(url, user);
    case "subdomain":
      return fetchSubDomain(url, user);
    case "domain":
      return fetchDomain(url, user);
    case "public_type":
      return fetchPublicType(url, user);
    case "domain_id":
      return fetchDomain(url, user);
    case "type":
      return fetchCertificationTypes(url, user);
    case "certif_type":
      return fetchCertificationTypes(url, user);
    case "price_type":
      return fetchPriceType(url, user);
    case "teaching_modalities":
      return fetchTeachingModalities(url, user);
    case "authors":
      return fetchAuthors(url, user);
    case "teaching_modality_type":
      return fetchTeachingModalitieTypes(url, user);
    case "exports":
      return fetchExports(url, user);
    case "hour_types":
      return fetchHourTypes(url, user);
    case "module_types":
      return fetchModuleTypes(url, user);
    case "emails":
      return fetchEmail(url, user);
    case "partners":
      return fetchPartners(url, user);
    case "access_level":
      return fetchAccessLevels(url, user);
    default:
      return fetchFunders(url, user);
  }
};

export const fetchSites = async (
  url: string,
  user: User
): Promise<{
  data: { id: number; name: string; adress: string }[];
}> => {
  try {
    const response = await fetch(`${url}api/config/sites`, {
      headers: getHeader(user),
    });
    if (response.status === 404 || response.status === 500) {
      toast.error("Erreur lors de la récupération des sites de formation");
    }
    const data = await response.json();
    const sites = data.content.filter((item: { id: number; name: string }) => {
      return (
        !item.name.includes("AFPI Charleville-Mézières (Ardennes)") &&
        !item.name.includes("CFAI Reims (Marne)")
      );
    });
    return sites;
  } catch (err) {
    toast.error("Erreur lors de la récupération des sites de formation");
    throw new Error("Une erreur est survenue");
  }
};

export const fetchAdminSites = async (
  url: string,
  user: User
): Promise<{
  data: { id: number; name: string; adress: string }[];
}> => {
  try {
    const response = await fetch(`${url}api/config/admin_sites`, {
      headers: getHeader(user),
    });
    if (response.status === 404 || response.status === 500) {
      toast.error("Erreur lors de la récupération des sites de formation");
    }
    const data = await response.json();

    return data.content;
  } catch (err) {
    toast.error("Erreur lors de la récupération des sites de formation");
    throw new Error("Une erreur est survenue");
  }
};

export const fetchFunders = async (
  url: string,
  user: User
): Promise<{
  data: { id: number; name: string }[];
}> => {
  try {
    const response = await fetch(`${url}api/config/funders`, {
      headers: getHeader(user),
    });
    if (response.status === 404 || response.status === 500) {
      toast.error("Erreur lors de la récupération des financeurs");
    }
    const data = await response.json();
    return data.content;
  } catch (err) {
    toast.error("Erreur lors de la récupération des financeurs");
    throw new Error("Une erreur est survenue");
  }
};

export const fetchClients = async (
  url: string,
  user: User
): Promise<string[]> => {
  try {
    const response = await fetch(`${url}api/config/clients`, {
      headers: getHeader(user),
    });
    if (!response.ok) {
      toast.error("Erreur lors de la récupération des clients");
    }
    const data = await response.json();
    return data.content;
  } catch (err) {
    toast.error("Erreur lors de la récupération des clients");
    throw new Error("Une erreur est survenue");
  }
};

export const fetchAuthors = async (
  url: string,
  user: User
): Promise<string[]> => {
  try {
    const response = await fetch(`${url}api/config/authors`, {
      headers: getHeader(user),
    });
    if (!response.ok) {
      toast.error("Erreur lors de la récupération des auteurs");
    }
    const data = await response.json();
    return data.content;
  } catch (err) {
    toast.error("Erreur lors de la récupération des auteurs");
    throw new Error("Une erreur est survenue");
  }
};

const fetchCertifiers = async (url: string, user: User) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_API_DOMAIN}api/config/certifiers`,
      {
        headers: getHeader(user),
      }
    );
    if (response.status === 404 || response.status === 500) {
      toast.error("Erreur lors de la récupération des certificateurs");
    }
    const data = await response.json();
    return data.content;
  } catch (err) {
    toast.error("Erreur lors de la récupération des certificateurs");
    throw new Error("Une erreur est survenue");
  }
};

const fetchSubDomain = async (url: string, user: User) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_API_DOMAIN}api/config/sub_domains`,
      {
        headers: getHeader(user),
      }
    );
    if (response.status === 404 || response.status === 500) {
      toast.error("Erreur lors de la récupération des sous domaines");
    }
    const data = await response.json();
    return data.content;
  } catch (err) {
    toast.error("Erreur lors de la récupération des sous domaines");
    throw new Error("Une erreur est survenue");
  }
};

const fetchDomain = async (url: string, user: User) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_API_DOMAIN}api/config/domains`,
      {
        headers: getHeader(user),
      }
    );
    if (response.status === 404 || response.status === 500) {
      toast.error("Erreur lors de la récupération des domaines");
    }
    const data = await response.json();
    return data.content;
  } catch (err) {
    toast.error("Erreur lors de la récupération des domaines");
    throw new Error("Une erreur est survenue");
  }
};

const fetchHourTypes = async (url: string, user: User) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_API_DOMAIN}api/config/hour_types`,
      {
        headers: getHeader(user),
      }
    );
    if (response.status === 404 || response.status === 500) {
      toast.error("Erreur lors de la récupération des types d'heures");
    }
    const data = await response.json();
    return data.content;
  } catch (err) {
    toast.error("Erreur lors de la récupération des types d'heures");
    throw new Error("Une erreur est survenue");
  }
};

const fetchModuleTypes = async (url: string, user: User) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_API_DOMAIN}api/config/module_types`,
      {
        headers: getHeader(user),
      }
    );
    if (response.status === 404 || response.status === 500) {
      toast.error("Erreur lors de la récupération des types de matière");
    }
    const data = await response.json();
    return data.content;
  } catch (err) {
    toast.error("Erreur lors de la récupération des types de matière");
    throw new Error("Une erreur est survenue");
  }
};

const fetchCertificationTypes = async (url: string, user: User) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_API_DOMAIN}api/config/certification_types`,
      {
        headers: getHeader(user),
      }
    );
    if (response.status === 404 || response.status === 500) {
      toast.error("Erreur lors de la récupération des types de certifications");
    }
    const data = await response.json();
    return data.content;
  } catch (err) {
    toast.error("Erreur lors de la récupération des types de certifications");
    throw new Error("Une erreur est survenue");
  }
};

const fetchPublicType = async (url: string, user: User) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_API_DOMAIN}api/config/public`,
      {
        headers: getHeader(user),
      }
    );
    if (response.status === 404 || response.status === 500) {
      toast.error("Erreur lors de la récupération des types de publics");
    }
    const data = await response.json();
    return data.content;
  } catch (err) {
    toast.error("Erreur lors de la récupération des types de publics");
    throw new Error("Une erreur est survenue");
  }
};

const fetchPriceType = async (url: string, user: User) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_API_DOMAIN}api/config/price_type`,
      {
        headers: getHeader(user),
      }
    );
    if (response.status === 404 || response.status === 500) {
      toast.error("Erreur lors de la récupération des types de prix");
    }
    const data = await response.json();
    return data.content;
  } catch (err) {
    toast.error("Erreur lors de la récupération des types de prix");
    throw new Error("Une erreur est survenue");
  }
};

const fetchTeachingModalities = async (url: string, user: User) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_API_DOMAIN}api/config/teaching_modality`,
      {
        headers: getHeader(user),
      }
    );
    if (response.status === 404 || response.status === 500) {
      toast.error(
        "Erreur lors de la récupération des modalités d'enseignement"
      );
    }
    const data = await response.json();
    return data.content;
  } catch (err) {
    toast.error("Erreur lors de la récupération des modalités d'enseignement ");
    throw new Error("Une erreur est survenue");
  }
};

const fetchTeachingModalitieTypes = async (url: string, user: User) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_API_DOMAIN}api/config/teaching_modality_type`,
      {
        headers: getHeader(user),
      }
    );
    if (response.status === 404 || response.status === 500) {
      toast.error(
        "Erreur lors de la récupération des modalités d'enseignement"
      );
    }
    const data = await response.json();
    return data.content;
  } catch (err) {
    toast.error("Erreur lors de la récupération des modalités d'enseignement ");
    throw new Error("Une erreur est survenue");
  }
};

const fetchExports = async (url: string, user: User) => {
  try {
    const response = await fetch(`${process.env.NEXT_API_DOMAIN}api/exports`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${user ? user.token : ""}`,
      },
    });
    if (response.status === 404 || response.status === 500) {
      toast.error("Erreur lors de la récupération des exports");
    }
    const data = await response.json();

    const exports = data.content.map((export_name: string, index: number) => {
      return { id: index, name: export_name };
    });

    return exports;
  } catch (err) {
    toast.error("Erreur lors de la récupération des exports");
    throw new Error("Une erreur est survenue");
  }
};

const fetchEmail = async (url: string, user: User) => {
  try {
    const response = await fetch(`${process.env.NEXT_API_DOMAIN}api/users/view/mail`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${user ? user.token : ""}`,
      },
    });
    if (response.status === 404 || response.status === 500) {
      toast.error("Erreur lors de la récupération des exports");
    }
    const data = await response.json();

    const emails = data.content.map((email: string, index: number) => {
      return { email };
    });

    return emails;
  } catch (err) {
    toast.error("Erreur lors de la récupération des emails");
    throw new Error("Une erreur est survenue");
  }
};

export const fetchPartners = async (
  url: string,
  user: User
): Promise<{
  data: { id: number; name: string }[];
}> => {
  try {
    const response = await fetch(`${url}api/config/partners`, {
      headers: getHeader(user),
    });
    if (response.status === 404 || response.status === 500) {
      toast.error("Erreur lors de la récupération des financeurs");
    }
    const data = await response.json();
    return data.content;
  } catch (err) {
    toast.error("Erreur lors de la récupération des financeurs");
    throw new Error("Une erreur est survenue");
  }
};

const fetchAccessLevels = async (url: string, user: User) => {
  try {
    const response = await fetch(`${process.env.NEXT_API_DOMAIN}api/config/access_levels`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${user ? user.token : ""}`,
      },
    });
    if (response.status === 404 || response.status === 500) {
      toast.error("Erreur lors de la récupération des niveaux d'accès");
    }
    const data = await response.json();

    const access_levels = data.content.map((access_levels: { name: string }, index: number) => {
      return { id: index, name: access_levels.name };
    });

    return access_levels;
  } catch (err) {
    toast.error("Erreur lors de la récupération des niveaux d'accès");
    throw new Error("Une erreur est survenue");
  }
};