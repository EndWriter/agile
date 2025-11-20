import { DropdownIconProps } from "@/interfaces/dropdownPropsInterface";
import React from "react";
import typeCompetenceData from "@/lib/competenceType.json";

import { DropdownOptionIcon } from "@/interfaces/dropdownOptionInterface";
import DropdownUniq from "../DropdownForm/DropdownUniq";

/**
 * Composant fonctionnel DropdownType
 * @param props
 * @returns
 */
const DropdownCompetenceType: React.FC<DropdownIconProps> = (props) => {
  /**
   * Création d'un tableau d'options avec icônes à partir des données de type
   */
  const typeOption: DropdownOptionIcon[] = typeCompetenceData.map((type) => ({
    id: type.id,
    nom: type.nom,
  }));

  /**
   * Fonction appelée lors du clic sur une option
   * @param option
   */
  const handleOptionClick = (option: DropdownOptionIcon) => {
    /**
     * Applique le filtre au contexte
     */
    props.handleFilterChange !== undefined
      ? props.handleFilterChange(
          "origin",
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
      label="Type"
      handleOptionClick={handleOptionClick}
    />
  );
};

export default DropdownCompetenceType;
