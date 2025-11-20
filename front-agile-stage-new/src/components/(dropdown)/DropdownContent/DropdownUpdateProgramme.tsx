import { DropdownEtatModifierProps } from "@/interfaces/dropdownPropsInterface";
import React from "react";
import etatProgrammeData from "@/lib/etat_programme.json";
import { DropdownOptionIcon } from "@/interfaces/dropdownOptionInterface";
import DropdownIcon from "../DropdownForm/DropdownIcon";
import { getEtatIcon } from "@/utils/iconsFunctions";
import { changeNameStatus } from "@/utils/changeNameStatus";

/**
 * Composant fonctionnel DropdownEtat
 * @param props
 * @returns
 */
const DropdownProgrammeUpdate: React.FC<DropdownEtatModifierProps> = (props) => {
  /**
   * Fonction pour obtenir l'icône correspondant à un état donné
   * @param etat
   * @returns
   */
  /**
   * Création d'un tableau d'options avec icônes à partir des données des états
   */
  const etatOption: DropdownOptionIcon[] = etatProgrammeData
    .map((etat) => ({
      /**
       * Identifiant unique de l'état
       */
      id: etat.id,

      /**
       * Nom de l'état
       */
      nom: changeNameStatus(etat.nom, true),

      /**
       * Icône correspondant à l'état
       */
      abrege: etat.nom,
      icon: getEtatIcon(etat.nom),
    }));
  /**
   * Fonction appelée lors du clic sur une option
   * @param option
   */

  /**
   * Rendu du composant DropdownIcon avec les options des états
   */

  return (
    <DropdownIcon
      {...props}
      options={etatOption}
      label="État"
      handleOptionClick={props.handleOptionClick}
      showLabel={props.showLabel}
    />
  );
};

export default DropdownProgrammeUpdate;
