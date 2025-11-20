"use client";
import { DropdownProps } from "@/interfaces/dropdownPropsInterface";
import { DropdownOptionIcon } from "@/interfaces/dropdownOptionInterface";
import DropdownUniq from "../DropdownForm/DropdownUniq";
import { useEffect, useState } from "react";
import { fetchList } from "@/utils/fetch/fetchList";
import { useSession } from "next-auth/react";
import { User } from "next-auth";

/**
 * Composant fonctionnel DropdownClient
 * @param props
 * @returns
 */
const DropdownClient: React.FC<DropdownProps> = (props) => {
  /**
   * Création d'un tableau d'options textuelles à partir des différents clients
   */
  const [optionsSelect, setOptionsSelect] = useState<
    { id: number; client: string }[]
  >([]);
  const session = useSession();
  const user = session?.data?.user;
  const [selectLoading, setSelectLoading] = useState<boolean>(true);
  useEffect(() => {
    setSelectLoading(true);
    awaitFetchList("clients");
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
  const clientOption: DropdownOptionIcon[] = optionsSelect.map(
    (client: { id: number; client: string }, index: number) => ({
      id: client.id,
      nom: client.client,
    })
  );

  /**
   * Fonction appelée lors du clic sur une option
   * @param option
   */
  const handleOptionClick = (option: DropdownOptionIcon) => {
    /**
     * Met à jour le filtre avec l'ID du client
     */
    props.handleFilterChange !== undefined
      ? props.handleFilterChange(
          "offer_id",
          option.id !== null ? option.id.toString() : ""
        )
      : null;
  };

  /**
   * Rendu du composant DropdownUniq avec les options des différents clients
   */
  return (
    <DropdownUniq
      {...props}
      options={clientOption}
      label="Client"
      handleOptionClick={handleOptionClick}
      loading={selectLoading}
    />
  );
};

export default DropdownClient;
