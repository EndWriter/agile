import {
  DropdownIconProps,
  DropdownProps,
} from "@/interfaces/dropdownPropsInterface";
import React, { useState } from "react";
import typeData from "@/lib/type.json";
import { ProgrammeIcon } from "../../../../public/icons/fiches/ProgrammeIcon";
import { CertificationIcon } from "../../../../public/icons/fiches/CertificationIcon";
import { BlocIcon } from "../../../../public/icons/fiches/BlocIcon";
import { CompetencesIcon } from "../../../../public/icons/fiches/CompetencesIcon";
import { ModulesIcon } from "../../../../public/icons/fiches/ModulesIcon";
import { DropdownOptionIcon } from "@/interfaces/dropdownOptionInterface";
import DropdownIcon from "../DropdownForm/DropdownIcon";
import { findTypeOf } from "@/utils/typeHandler/findTypeOf";

/**
 * Composant fonctionnel DropdownType
 * @param props
 * @returns
 */
const DropdownType: React.FC<DropdownIconProps> = (props) => {
  /**
   * Fonction pour obtenir l'icône correspondant à un type donné
   * @param type
   * @returns
   */
  const getTypeIcon = (type: string): React.ReactElement | null => {
    switch (type) {
      case "Programmes client":
        return <ProgrammeIcon className="w-5 h-5" />;
      case "Certifications":
        return <CertificationIcon className="w-5 h-5" />;
      case "Blocs":
        return <BlocIcon className="w-5 h-5" />;
      case "Compétences":
        return <CompetencesIcon className="w-5 h-5" />;
      case "Modules":
        return <ModulesIcon className="w-5 h-5" />;
      default:
        return null;
    }
  };

  /**
   * Création d'un tableau d'options avec icônes à partir des données de type
   */
  const typeOption: DropdownOptionIcon[] = typeData.map((type) => ({
    id: type.id,
    nom: type.nom,

    /**
     * Obtient l'icône correspondant au nom du type
     */
    icon: getTypeIcon(type.nom),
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
          "type",
          option.nom !== null && option.nom !== undefined
            ? findTypeOf(option.nom, true, false)
            : ""
        )
      : null;
  };
  const newConfig: { key: string; value: string[] } = {
    key: "type",
    value: [],
  };
  if (props.defaultConfig !== undefined) {
    props.defaultConfig.value.map((optionName) => {
      if (optionName == "skill") {
        newConfig.value.push("compétences");
      } else {
        newConfig.value.push(findTypeOf(optionName as string, false, true));
      }
    });
  }
  /**
   * Rendu du composant DropdownIcon avec les options de type
   */
  return (
    <DropdownIcon
      {...props}
      options={typeOption}
      label="Type"
      handleOptionClick={handleOptionClick}
      defaultConfig={newConfig}
    />
  );
};

export default DropdownType;
