"use client";
import { DropdownProps } from "@/interfaces/dropdownPropsInterface";
import diplomeData from "@/lib/diplome.json";
import { DropdownOptionIcon } from "@/interfaces/dropdownOptionInterface";
import DropdownText from "../DropdownForm/DropdownText";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { fetchList } from "@/utils/fetch/fetchList";
import { User } from "next-auth";
import DropdownUniq from "../DropdownForm/DropdownUniq";

/**
 * Composant fonctionnel DropdownDiplome
 * @param props
 * @returns
 */
const DropdownCertifiers: React.FC<DropdownProps> = (props) => {
  const [optionsSelect, setOptionsSelect] = useState<
    { id: number; name: string }[]
  >([]);
  const session = useSession();
  const user = session?.data?.user;

  const [selectLoading, setSelectLoading] = useState<boolean>(true);

  useEffect(() => {
    setSelectLoading(true);
    awaitFetchList("certifiers");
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
   * Création d'un tableau d'options d'options textuelles à partir des données des diplômes
   */
  const diplomeOption: DropdownOptionIcon[] = optionsSelect.map(
    (certifier) => ({
      id: certifier.id,
      nom: certifier.name,
    })
  );

  /**
   * Fonction appelée lors du clic sur une option
   * @param option
   */
  const handleOptionClick = (option: DropdownOptionIcon) => {
    /**
     * Met à jour le filtre avec l'ID du diplôme sélectionné
     */
    props.handleFilterChange !== undefined
      ? props.handleFilterChange(
          "certifiers",
          option.nom !== null ? option.nom : ""
        )
      : null;
  };

  /**
   * Rendu du composant DropdownIcon avec les options des différents publics
   */
  return (
    <DropdownUniq
      {...props}
      bigFilter={true}
      options={diplomeOption}
      label="Organisme certificateur"
      abregeClassname="w-20"
      handleOptionClick={handleOptionClick}
    />
  );
};

export default DropdownCertifiers;
