import { DropdownProps } from "@/interfaces/dropdownPropsInterface";
import React, { useEffect, useState } from "react";
import { ProfilIcon } from "../../../../public/icons/ProfilIcon";
import { DropdownOptionIcon } from "@/interfaces/dropdownOptionInterface";
import DropdownIcon from "../DropdownForm/DropdownIcon";
import { NationalIcon } from "../../../../public/icons/NationalIcon";
import { HomeIcon } from "../../../../public/icons/HomeIcon";
import { UserInterface } from "@/interfaces/dataInterface";
import { useSession } from "next-auth/react";
import { fetchList } from "@/utils/fetch/fetchList";
import { User } from "next-auth";

/**
 * Fonction pour obtenir les initiales d'un auteur à partir de son prénom et de son nom
 * @param prenom
 * @param nom
 * @returns
 */
const getInitials = (prenom: string, nom: string): string => {
  if (
    prenom !== undefined &&
    prenom !== null &&
    nom !== undefined &&
    nom !== null
  ) {
    return `${prenom.charAt(0)}${nom.charAt(0)}`.toUpperCase();
  }
  return "";
};
/**
 * Fonction pour obtenir l'icône correspondant à un auteur donné
 * @param auteur
 * @returns
 */
export const getIconForAuteur = (
  auteur: UserInterface,
  white: boolean,
  rounded: boolean = true
): React.ReactElement => {
  // if (auteur_id === "National") {
  //   /**
  //    * Si l'ID de l'auteur est 1, retourne l'icône nationale
  //    */
  //   return <NationalIcon className="w-5 h-5" />;
  // } else if (auteur_id === "Local") {
  //   /**
  //    * Si l'ID de l'auteur est 2, retourne l'icône maison
  //    */
  //   return <HomeIcon className="w-5 h-5" />;
  // } else {
  /**
   * Sinon, retourne une icône de profil avec les initiales de l'auteur
   */

  return (
    <div
      className={`flex flex-row items-center justify-center rounded-full w-6 h-6 font-bold  ${
        white
          ? "!text-white !border-white"
          : "border-uimm-gray-1 !text-uimm-gray-1"
      }  text-[10px] `}
    >
      <ProfilIcon
        initials={getInitials(
          auteur.first_name !== undefined && auteur.first_name !== null
            ? auteur.first_name
            : "T",
          auteur.last_name !== undefined && auteur.last_name !== null
            ? auteur.last_name
            : "M"
        )}
        white={white}
        rounded={rounded}
      />
    </div>
  );
};
// };

/**
 * Composant fonctionnel DropdownAuteur
 * @param props
 * @returns
 */
const DropdownAuteur: React.FC<DropdownProps> = (props) => {
  /**
   * Création d'un tableau d'options avec icônes à partir des données des auteurs
   */
  const [optionsSelect, setOptionsSelect] = useState<
    { id: number; last_name: string; first_name: string }[]
  >([]);
  const session = useSession();
  const user = session?.data?.user;
  const [selectLoading, setSelectLoading] = useState<boolean>(true);
  useEffect(() => {
    setSelectLoading(true);
    awaitFetchList("authors");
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
  const auteurOption: DropdownOptionIcon[] = optionsSelect.map(
    (client: { id: number; last_name: string; first_name: string }) => ({
      id: client.id,
      nom: client.last_name + " " + client.first_name,
      icon: getIconForAuteur(client as any, false, true),
    })
  );

  /**
   * Fonction appelée lors du clic sur une option
   * @param option
   */
  const handleOptionClick = (option: DropdownOptionIcon) => {
    /**
     * Met à jour le filtre avec l'ID de l'auteur sélectionné
     */
    props.handleFilterChange !== undefined
      ? props.handleFilterChange(
          "owner_id",
          option.id !== null ? option.id.toString() : ""
        )
      : null;
  };

  /**
   * Rendu du composant DropdownIcon avec les options des auteurs
   */
  return (
    <DropdownIcon
      {...props}
      options={auteurOption}
      label="Auteur"
      handleOptionClick={handleOptionClick}
      loading={selectLoading}
    />
  );
};

export default DropdownAuteur;
