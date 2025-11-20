import {
  DropdownIconProps,
  DropdownProps,
} from "@/interfaces/dropdownPropsInterface";
import React from "react";
import financementData from "@/lib/financement.json";

import { DropdownOptionIcon } from "@/interfaces/dropdownOptionInterface";
import DropdownUniq from "../DropdownForm/DropdownUniq";

/**
 * Composant fonctionnel DropdownType
 * @param props
 * @returns
 */
const DropdownFinancement: React.FC<DropdownIconProps> = (props) => {
  /**
   * Création d'un tableau d'options avec icônes à partir des données de type
   */
  const typeOption: DropdownOptionIcon[] = financementData.map(
    (financement) => ({
      id: financement.id,
      nom: financement.nom,
    })
  );

  /**
   * Fonction appelée lors du clic sur une option
   * @param option
   */
  const handleOptionClick = (option: DropdownOptionIcon) => {
    /**
     * Switch pour afficher la valeur adaptés au filtre
     */
    let filterName: string;
    let filterValue: boolean | string | number | number[];

    /**
     * Applique le filtre au contexte
     */
    props.handleFilterChange !== undefined
      ? props.handleFilterChange(
          "funders",
          option.nom !== null ? option.nom : ""
        )
      : null;
  };

  /**
   * Rendu du composant DropdownIcon avec les options de type
   */
  return (
    <DropdownUniq
      {...props}
      options={typeOption}
      label="Financement"
      handleOptionClick={handleOptionClick}
    />
  );
};

export default DropdownFinancement;
