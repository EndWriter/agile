import { getHeader } from "@/utils/fetch/getHeader";
import { findTypeOf } from "@/utils/typeHandler/findTypeOf";
import { User } from "next-auth";
import { Dispatch, SetStateAction } from "react";
import { toast } from "react-toastify";

export const handleChangeStatusFetch = async (
  abrege: string,
  id: number,
  activeTab: string,
  user: User,
  sortedFormations: any,
  setStatusLoading: Dispatch<SetStateAction<number | null>>,
  setSortedFormations: Dispatch<SetStateAction<any>>,
  setShowEtatDropdown: Dispatch<SetStateAction<number | null>>,
  isUnique?: boolean // Determine if we call the function from editor page or global page
) => {
  if (abrege === "pret") {
    abrege = "valide";
  }
  const activeObject = findTypeOf(activeTab, true, true);
  const statusURL = `${activeObject}/status/${id}/${abrege}`;

  setStatusLoading(id);
  const response = await fetch(
    process.env.NEXT_API_DOMAIN + "api/" + statusURL,
    {
      method: "GET",
      headers: getHeader(user),
    }
  );
  if (!response.ok) {
    toast.error("Une erreur est survenue lors du changement de statut");
  }
  if (!isUnique) {
    let updatedFormations = sortedFormations;
    updatedFormations.map((formation: any) => {
      if (formation.id == id) {
        formation.status = abrege;
      }
      return formation;
    });
    setSortedFormations([...updatedFormations]);
  }
  setStatusLoading(null);
  setShowEtatDropdown(null);
};

export const handleChangeCommercialStatusFetch = async (
  abrege: string,
  id: number,
  user: User,
  sortedFormations: any,
  setCommercialStatusLoading: Dispatch<SetStateAction<number | null>>,
  setSortedFormations: Dispatch<SetStateAction<any>>,
  setShowStatutDropdown: Dispatch<SetStateAction<number | null>>
) => {
  const statusURL = `${"programs/commercial_status/"}${id}/${abrege}`;
  setCommercialStatusLoading(id);
  const response = await fetch(
    process.env.NEXT_API_DOMAIN + "api/" + statusURL,
    {
      method: "GET",
      headers: getHeader(user),
    }
  );
  if (!response.ok) {
    toast.error(
      "Une erreur est survenue lors du changement de statut commercial"
    );
  }
  let updatedFormations = sortedFormations;
  updatedFormations.map((formation: any) => {
    if (formation.id == id) {
      formation.clientwise_status = abrege;
    }
    return formation;
  });
  setSortedFormations([...updatedFormations]);
  setCommercialStatusLoading(null);
  setShowStatutDropdown(null);
};
