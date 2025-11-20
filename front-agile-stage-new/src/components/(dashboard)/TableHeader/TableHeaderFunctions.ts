import {
  BlocDataInterface,
  CertificationDataInterface,
  CompetenceDataInterface,
  ModuleDataInterface,
} from "@/interfaces/dataInterface";
import { toastError } from "@/utils/errorHandler/toastError";
import { filterData } from "@/utils/filters/filterData";
import { findTypeOf } from "@/utils/typeHandler/findTypeOf";
import { User } from "next-auth";
import { Dispatch, SetStateAction } from "react";
import { toast } from "react-toastify";
import { sortFormations } from "../TableRow/sortFormations";
import checkErrorAfterFetch from "@/utils/errorHandler/checkErrorAfterFetch";
import { getHeader } from "@/utils/fetch/getHeader";

export const fetchDataTableHeader = async (
  route: string,
  paginationNumber: number,
  maxPaginationNumber: number,
  user: User,
  activeTab: string,
  setData: Dispatch<
    SetStateAction<
      | ModuleDataInterface[]
      | BlocDataInterface[]
      | CertificationDataInterface[]
      | CompetenceDataInterface[]
    >
  >,
  setIsLoading: Dispatch<SetStateAction<boolean>>,
  setMaxPaginationNumber: Dispatch<SetStateAction<number>>,
  filterConfig: { key: string; value: string[] | number[] | boolean[] }[],
  sortConfig: {
    key: string;
    direction: boolean;
  } | null,
  currentParams: URLSearchParams = new URLSearchParams(),
  router: any,
  activeUrlModification: boolean,
  activeSearch: string,
  setMaxElements: Dispatch<SetStateAction<number | null>>
) => {
  // Send back if pagination number is at max
  if (paginationNumber > maxPaginationNumber) {
    // setIsLoading(false);
    return;
  }
  // Apply filters
  let filters = "";

  if (filterConfig.length > 0 || currentParams.size > 0) {
    // Pour chaque filtre ajoute le string lié
    let search = "";
    if (activeUrlModification) {
      const keys = [...(currentParams.keys() as any)];
      keys.map((key) => {
        currentParams.delete(key);
      });
    }

    // Cherche dans la config de filtre
    filterConfig.forEach((filter, index) => {
      const joiner = index == 0 ? "?" : "&";
      filters += joiner + "filter[" + filter.key + "]=" + filter.value;
      if (activeUrlModification) {
        currentParams.set(filter.key, filter.value as any);
      }
    });

    if (activeUrlModification) {
      search = currentParams.toString();
      const query = search ? `${search}` : "";
      router.replace(`?${query}`, { scroll: false });
    }
  }
  // Find if sortconfig is enabled and add sort to filters string for the request
  if (sortConfig !== null && sortConfig.key !== null) {
    filters += filters.length == 0 ? "?sort=" : "&sort=";
    filters += sortConfig.direction
      ? "-" + sortConfig.key
      : "" + sortConfig.key;
  }

  // If activeSearch define add it to url
  if (activeSearch !== null && activeSearch.length > 0) {
    let search = "";

    currentParams.set("search", activeSearch);
    search = currentParams.toString();
    const query = search ? `${search}` : "";
    router.replace(`?${query}`, { scroll: false });

    route += "/search/" + activeSearch;
  }

  // Define response to use it after the try/catch
  let response;
  try {
    response = await fetch(route + `/${paginationNumber}/${filters}`, {
      headers: getHeader(user),
    });
    if (!checkErrorAfterFetch(response, [])) {
      setIsLoading(false);
      return;
    }
  } catch (e) {
    toast.error("Une erreur est survenue", { toastId: "error" });
    setIsLoading(false);
    return;
  }
  // Test if status is good
  // Get the json data
  const data = await response?.json();
  if (!checkErrorAfterFetch(response, data)) {
    setIsLoading(false);
    return;
  }
  // If max_pages is present, update max pagination number
  if (typeof data.max_pages === "number") {
    setMaxPaginationNumber(data.max_pages);
    setMaxElements(data.total_elements);
  }
  // If data is empty, set data to empty and stop loading
  if (
    data.content == undefined ||
    data.content == null ||
    (data.content.length == 0 && data.length == 0)
  ) {
    setData([]);
    setMaxElements(0);
    setIsLoading(false);
    return;
  }
  if (activeTab !== "all") {
    // Verify that the previous element isn't already show and set the the data
    setData((prev) => {
      // const newItems = data.content.filter(
      //   (newItem: any) => !prev.some((prevItem) => prevItem.id === newItem.id) // Vérifie les doublons par ID
      // );
      return [...prev, ...data.content];
    });
  } else {
    // Specific case one for all, data.content got a different format that we need to change and set the data
    // Format [[module], [competence], [bloc], [certif]] => [module, competence, bloc, certif]
    // const arrayData: any = [];
    // data.content.map((array: any) => {
    //   if (array.length > 0) {
    //     array.map((item: any) => {
    //       arrayData.push(item);
    //     });
    //   }
    // });
    setData((prev) => [...prev, ...data.content.data]);
  }
  setIsLoading(false);
};

export const fetchSearchDataTableHeader = async (
  filter: string,
  activeTab: string,
  request: string,
  user: User,
  setSearchData: Dispatch<SetStateAction<any>>
) => {
  const response = await fetch(
    `${process.env.NEXT_API_DOMAIN}api/search/${findTypeOf(
      activeTab,
      true,
      true
    )}/${request !== undefined && activeTab !== "similar" ? 1 : 0}`,
    {
      headers: getHeader(user),
      method: "PUT",
      body: JSON.stringify({ filter: filter }),
    }
  );
  // Get the json data
  const data = await response.json();
  // Check errors
  if (data.error !== undefined) {
    toast.error(data.message);
  }
  if (data.content == undefined) {
    toast.error(
      "Une erreur est survenue, si elle persiste contacter l'administrateur"
    );
  }
  if (activeTab === "all") {
    // specific case for all where we apply a transformation and return the content
    // Format [[module], [competence], [bloc], [certif]] => [module, competence, bloc, certif]
    // const arrayData: any = [];
    // data.content.map((array: any) => {
    //   if (array.length > 0) {
    //     array.map((item: any) => {
    //       arrayData.push(item);
    //     });
    //   }
    // });
    setSearchData(data.content.data);
  } else {
    // Return the content
    setSearchData(data.content);
  }
};

// Function to apply filtering
export const filterAndSortFormations = (
  data: any,
  isEditable: boolean,
  activeTab: string,
  sortConfig: { key: string; direction: string } | null,
  filterConfig: { key: string; value: string[] | number[] | boolean[] }[]
) => {
  // Apply status filter depends on page where we are
  const newFilterConfig = filterConfig;
  if (!isEditable && activeTab !== "similar") {
    const actualStatus =
      activeTab == "produit" || activeTab == "produit-search"
        ? ["publie"]
        : ["valide"];
    newFilterConfig.push({ key: "status", value: actualStatus });
  }
  // Apply filters via filterData function
  const filteredFormations = filterData(
    data as any,
    newFilterConfig !== undefined ? newFilterConfig : ([] as any)
  );
  // if user can see all the states, sort it by status
  let sortConfigCopy = sortConfig;
  if (isEditable) {
    sortConfigCopy =
      sortConfig === null
        ? { key: "status", direction: "ascending" }
        : sortConfig;
  } else {
    sortConfigCopy =
      sortConfig === null ? { key: "nom", direction: "ascending" } : sortConfig;
  }
  // Apply sorted status or if not editable sorted by name via sortFormations function
  const newSortedFormations = sortFormations(
    filteredFormations,
    sortConfigCopy
  );

  // Set sorted and filtered formations
  return newSortedFormations;
};
