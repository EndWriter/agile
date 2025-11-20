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
const DropdownFilterCommercialStatut: React.FC<DropdownEtatModifierProps> = (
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
  const statutOptions: DropdownOptionIcon[] = statutData
    /**
     * Filtre les options selon la propriété showPublie
     */

    .map((statut) => ({
      /**
       * Identifiant unique de l'état
       */
      id: statut.id,

      /**
       * Nom de l'état
       */
      nom: getCommercialStatutName(statut.nom),

      abrege: statut.nom,

      /**
       * Icône correspondant à l'état
       */
      icon: getStatutIcon(statut.nom),
    }));
  /**
   * Fonction appelée lors du clic sur une option
   * @param option
   */
  const handleOptionClick = (option: DropdownOptionIcon) => {
    props.handleFilterChange !== undefined
      ? props.handleFilterChange(
          "clientwise_status",
          option.abrege !== null && option.abrege !== undefined
            ? option.abrege
            : ""
        )
      : null;
  };

  /**
   * Rendu du composant DropdownIcon avec les options des états
   */
  return (
    <DropdownIcon
      {...props}
      options={statutOptions}
      label="Statut"
      handleOptionClick={handleOptionClick}
      showLabel={props.showLabel}
    />
  );
};

export default DropdownFilterCommercialStatut;
