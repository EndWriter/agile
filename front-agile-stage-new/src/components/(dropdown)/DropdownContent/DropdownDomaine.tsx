import { DropdownProps } from "@/interfaces/dropdownPropsInterface";
import React, { useEffect, useState } from "react";
import domainData from "@/lib/domaine.json";
import { DropdownOptionIcon } from "@/interfaces/dropdownOptionInterface";
import DropdownIcon from "../DropdownForm/DropdownIcon";
import { useSearchParams } from "next/navigation";
import { defaultConfig } from "next/dist/server/config-shared";
import { useSession } from "next-auth/react";
import { fetchList } from "@/utils/fetch/fetchList";
import { User } from "next-auth";
import DropdownText from "../DropdownForm/DropdownText";

/**
 * Composant fonctionnel DropdownDomain
 * @param props
 * @returns
 */
const DropdownDomain: React.FC<DropdownProps> = (props) => {
  /**
   * Création d'un tableau d'options avec icônes à partir des données des domaines
   */
  const [optionsSelect, setOptionsSelect] = useState<
    { id: number; name: string; code: string }[]
  >([]);
  const session = useSession();
  const user = session?.data?.user;

  const [selectLoading, setSelectLoading] = useState<boolean>(true);

  useEffect(() => {
    setSelectLoading(true);
    awaitFetchList("domain");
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

  /**
   * Création d'un tableau d'options avec icônes à partir des données de type
   */
  const domainOption: DropdownOptionIcon[] =
    optionsSelect !== undefined
      ? optionsSelect.map((domaine) => ({
          id: domaine.id,
          nom: domaine.name,

          /**
           * Obtient l'icône correspondant au nom du domaine
           */
          abrege: domaine.code,
        }))
      : [];

  /**
   * Fonction appelée lors du clic sur une option
   * @param option
   */
  const handleOptionClick = (option: DropdownOptionIcon) => {
    /**
     * Met à jour le filtre avec l'ID du domaine sélectionné
     */
    props.handleFilterChange !== undefined
      ? props.handleFilterChange("domain_id", option.id.toString() || "")
      : null;
  };
  /**
   * Rendu du composant DropdownIcon avec les options de domaine
   */
  return (
    <DropdownText
      {...props}
      options={domainOption}
      label="Domaine"
      handleOptionClick={handleOptionClick}
      defaultConfig={props.defaultConfig}
    />
  );
};

export default DropdownDomain;
