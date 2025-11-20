import { DropdownEtatModifierProps } from "@/interfaces/dropdownPropsInterface";
import React from "react";
import statutData from "@/lib/statut.json";
import { DropdownOptionIcon } from "@/interfaces/dropdownOptionInterface";
import DropdownIcon from "../DropdownForm/DropdownIcon";
import { getStatutIcon } from "@/utils/iconsFunctions";
import { getCommercialStatutName } from "./DropdownCommercialStatut";
/**
 * Composant fonctionnel DropdownEtat
 * @param props
 * @returns
 */

const DropdownUpdateCommercialStatut: React.FC<DropdownEtatModifierProps> = (
  props
) => {
  /**
   * Fonction pour obtenir l'icône correspondant à un état donné
   * @param etat
   * @returns
   */
  /**
   * Création d'un tableau d'options avec icônes à partir des données des états
   */
  const statusOption: DropdownOptionIcon[] = statutData.map((status) => ({
    /**
     * Identifiant unique de l'état
     */
    id: status.id,

    /**
     * Nom de l'état
     */
    nom: getCommercialStatutName(status.nom),

    /**
     * Icône correspondant à l'état
     */
    abrege: status.nom,
    icon: getStatutIcon(status.nom),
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
      options={statusOption}
      label="Statut"
      handleOptionClick={props.handleOptionClick}
      showLabel={props.showLabel}
    />
  );
};
export default DropdownUpdateCommercialStatut;
