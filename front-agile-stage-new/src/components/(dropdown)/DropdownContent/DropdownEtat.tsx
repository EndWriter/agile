import { DropdownEtatModifierProps } from "@/interfaces/dropdownPropsInterface";
import React from "react";
import etatData from "@/lib/etat.json";
import { DropdownOptionIcon } from "@/interfaces/dropdownOptionInterface";
import DropdownIcon from "../DropdownForm/DropdownIcon";
import { getEtatIcon } from "@/utils/iconsFunctions";
import { changeNameStatus } from "@/utils/changeNameStatus";
import { defaultConfig } from "next/dist/server/config-shared";

/**
 * Composant fonctionnel DropdownEtat
 * @param props
 * @returns
 */
const DropdownEtat: React.FC<DropdownEtatModifierProps> = (props) => {
  /**
   * Fonction pour obtenir l'icône correspondant à un état donné
   * @param etat
   * @returns
   */
  /**
   * Création d'un tableau d'options avec icônes à partir des données des états
   */
  const etatOption: DropdownOptionIcon[] = etatData
    .filter((etat) => {
      if (props.routeStatus == "programme") {
        return etat.nom !== "en_cours";
      }
      if (
        props.routeStatus === "fiche-commerciale" ||
        props.routeStatus === "fiche-contractuelle"
      ) {
        return etat.nom !== "en_cours" && etat.nom !== "publie";
      }
      if (
        etat.nom === "publie" &&
        props.routeStatus !== "produit" &&
        props.routeStatus !== "programme"
      ) {
        return false;
      }
      return true;
    })
    .map((etat) => ({
      /**
       * Identifiant unique de l'état
       */
      id: etat.id,

      /**
       * Nom de l'état
       */
      nom: changeNameStatus(etat.nom),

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
  const handleOptionClick = (option: DropdownOptionIcon) => {
    props.handleChangeStatus !== undefined
      ? props.handleChangeStatus(option.abrege, props.formation_id)
      : null;
    props.onToggle();
  };

  console.log(etatOption);

  /**
   * Rendu du composant DropdownIcon avec les options des états
   */
  return (
    <DropdownIcon
      {...props}
      options={etatOption}
      label="État"
      handleOptionClick={handleOptionClick}
      showLabel={props.showLabel}
      defaultConfig={props.defaultConfig}
    />
  );
};

export default DropdownEtat;
