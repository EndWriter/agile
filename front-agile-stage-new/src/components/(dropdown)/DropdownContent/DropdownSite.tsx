"use client";
import { DropdownProps } from "@/interfaces/dropdownPropsInterface";
import React, { useEffect, useState } from "react";
import { SitesIcon } from "../../../../public/icons/SitesIcon";
import { DropdownOptionIcon } from "@/interfaces/dropdownOptionInterface";
import DropdownIcon from "../DropdownForm/DropdownIcon";
import { fetchList } from "@/utils/fetch/fetchList";
import { useSession } from "next-auth/react";
import { User } from "next-auth";

/**
 * Composant fonctionnel DropdownSite
 * @param props
 * @returns
 */
const DropdownSite: React.FC<DropdownProps> = (props) => {
  /**
   * Création d'un tableau d'options avec icônes à partir des données des sites
   */
  const [optionsSelect, setOptionsSelect] = useState<
    { id: number; name: string }[]
  >([]);
  const session = useSession();
  const user = session?.data?.user;

  const [selectLoading, setSelectLoading] = useState<boolean>(true);

  useEffect(() => {
    setSelectLoading(true);
    awaitFetchList("sites");
  }, []);

  const awaitFetchList = async (name: string) => {
    const fetchData = await fetchList(
      name,
      process.env.NEXT_API_DOMAIN as string,
      user as User
    );
    setOptionsSelect(fetchData as any);
    setSelectLoading(false);
  };
  const sitesOption: DropdownOptionIcon[] = optionsSelect.map((site) => ({
    id: site.id,

    /**
     * Formatage du nom pour inclure le lieu, la ville et le département
     */
    nom: site.name,

    /**
     * Icône associée à chaque site
     */
    icon: <SitesIcon className="w-5 h-5" />,
  }));

  /**
   * Fonction appelée lors du clic sur une option
   * @param option
   */
  const handleOptionclick = (option: DropdownOptionIcon) => {
    /**
     * Met à jour le filtre avec l'ID du site sélectionné
     */
    props.handleFilterChange !== undefined
      ? props.handleFilterChange("sites", option.nom !== null ? option.nom : "")
      : null;
  };

  /**
   * Rendu du composant DropdownIcon avec les options des sites
   */
  return (
    <DropdownIcon
      bigFilter={true}
      {...props}
      options={sitesOption}
      label="Site"
      handleOptionClick={handleOptionclick}
      loading={selectLoading}
    />
  );
};

export default DropdownSite;
