import { DropdownEtatModifierProps } from "@/interfaces/dropdownPropsInterface";
import React from "react";
import statutData from "@/lib/statut.json";
import { DropdownOptionIcon } from "@/interfaces/dropdownOptionInterface";
import DropdownIcon from "../DropdownForm/DropdownIcon";
import { getStatutIcon } from "@/utils/iconsFunctions";
import { roundArrow } from "tippy.js";

/**
 * Composant fonctionnel DropdownEtat
 * @param props
 * @returns
 */
export const getCommercialStatutName = (statut: string) => {
  switch (statut.toLowerCase()) {
    case "signed":
      return "Signé";
    case "sent":
      return "Envoyé";
    case "Not sent":
      return "Non envoyé";
    case "not sent":
      return "Non envoyé";
    case "declined":
      return "Refusé";
  }
  return null;
};

const DropdownCommercialStatut: React.FC<DropdownEtatModifierProps> = (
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
    props.onToggle();
    props.handleChangeStatus !== undefined
      ? props.handleChangeStatus(option.abrege, props.formation_id)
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

export default DropdownCommercialStatut;
