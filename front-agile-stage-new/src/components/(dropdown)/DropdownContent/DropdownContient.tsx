import { DropdownEtatModifierProps } from "@/interfaces/dropdownPropsInterface";
import React from "react";
import { DropdownOptionIcon } from "@/interfaces/dropdownOptionInterface";
import DropdownIcon from "../DropdownForm/DropdownIcon";
import { getHabilitationIcon } from "@/utils/iconsFunctions";

/**
 * Composant fonctionnel DropdownEtat
 * @param props
 * @returns
 */
const DropdownContient: React.FC<DropdownEtatModifierProps> = (props) => {
  /**
   * Fonction pour obtenir l'icône correspondant à un état donné
   * @param etat
   * @returns
   */

  /**
   * Création d'un tableau d'options avec icônes à partir des données des états
   */
  const contientOptions: DropdownOptionIcon[] = [
    // { id: 0, nom: "Tous", abrege: "" },
    { id: 1, nom: "Du sur mesure", abrege: "is_custom" },
    { id: 2, nom: "Au moins une habilitation", abrege: "is_accreditation" },
  ].map((element) => ({
    id: element.id,
    nom: element.nom,
    abrege: element.abrege,
    icon: getHabilitationIcon(element.nom),
  }));
  /**
   * Fonction appelée lors du clic sur une option
   * @param option
   */
  const handleOptionClick = (option: DropdownOptionIcon) => {
    /**
     * Met à jour le filtre avec l'ID de l'état sélectionné
     */
    props.handleFilterChange !== undefined
      ? props.handleFilterChange(option.abrege as any, "true")
      : null;

    /**
     * Ferme le menu déroulant après la sélection
     */
    // props.onToggle();
  };

  /**
   * Rendu du composant DropdownIcon avec les options des états
   */
  return (
    <DropdownIcon
      {...props}
      options={contientOptions}
      label="Contient"
      handleOptionClick={handleOptionClick}
      showLabel={props.showLabel}
    />
  );
};

export default DropdownContient;
