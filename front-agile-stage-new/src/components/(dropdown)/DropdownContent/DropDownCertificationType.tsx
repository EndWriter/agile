import { DropdownProps } from "@/interfaces/dropdownPropsInterface";
import diplomeData from "@/lib/diplome.json";
import { DropdownOptionIcon } from "@/interfaces/dropdownOptionInterface";
import DropdownText from "../DropdownForm/DropdownText";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { fetchList } from "@/utils/fetch/fetchList";
import { User } from "next-auth";

/**
 * Composant fonctionnel DropdownDiplome
 * @param props
 * @returns
 */
const DropdownCertificationType: React.FC<DropdownProps> = (props) => {
  const [optionsSelect, setOptionsSelect] = useState<
    { id: number; code: string; name: string }[]
  >([]);
  const session = useSession();
  const user = session?.data?.user;

  const [selectLoading, setSelectLoading] = useState<boolean>(true);

  useEffect(() => {
    setSelectLoading(true);
    awaitFetchList("certif_type");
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
  const diplomeOption: DropdownOptionIcon[] =
    optionsSelect !== undefined
      ? optionsSelect.map((diplome) => ({
          id: diplome.id,
          abrege: diplome.code,
          nom: diplome.name,
        }))
      : [];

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
          props.routeStatus !== undefined &&
            props.routeStatus !== null &&
            props.routeStatus == "similar"
            ? "certification_type"
            : "certif_type",
          option.nom !== undefined && option.nom !== null
            ? option.nom
            : (option.abrege as string)
        )
      : null;
  };

  /**
   * Rendu du composant DropdownIcon avec les options des différents publics
   */
  return (
    <DropdownText
      {...props}
      bigFilter={true}
      options={diplomeOption}
      label="Type de certification"
      abregeClassname="w-8"
      loading={selectLoading}
      handleOptionClick={handleOptionClick}
    />
  );
};

export default DropdownCertificationType;
