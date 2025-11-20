import { DropdownEtatModifierProps } from "@/interfaces/dropdownPropsInterface";
import React from "react";
import etatData from "@/lib/etat.json";
import { DropdownOptionIcon } from "@/interfaces/dropdownOptionInterface";
import DropdownIcon from "../DropdownForm/DropdownIcon";
import etatProgrammeData from "@/lib/etat_programme.json";
import { getEtatIcon } from "@/utils/iconsFunctions";
import { changeNameStatus } from "@/utils/changeNameStatus";

/**
 * Composant fonctionnel DropdownEtat
 * @param props
 * @returns
 */
const DropdownFilterEtat: React.FC<DropdownEtatModifierProps> = (props) => {
  /**
   * Fonction pour obtenir l'icône correspondant à un état donné
   * @param etat
   * @returns
   */

  const filterEtatData = (data: typeof etatData) => {
    return data.filter((etat) => {
      if (props.routeStatus == "programme") {
        return etat.nom !== "en_cours";
      }
      if (props.routeStatus === "fiche-commerciale") {
        return etat.nom !== "en_cours" && etat.nom !== "publie";
      }
      if (
        etat.nom == "publie" &&
        props.routeStatus !== "produit" &&
        props.routeStatus !== "similar" &&
        props.routeStatus !== "programme"
      ) {
        return false;
      }
      return true;
    });
  };
  /**
   * Création d'un tableau d'options avec icônes à partir des données des états
   */
  const etatOption: DropdownOptionIcon[] =
    props.routeStatus === "programme"
      ? filterEtatData(etatProgrammeData).map((etat) => ({
          id: etat.id,
          nom: changeNameStatus(etat.nom, true),
          abrege: etat.nom,
          icon: getEtatIcon(etat.nom, false),
        }))
      : filterEtatData(etatData).map((etat) => ({
          id: etat.id,
          nom: changeNameStatus(etat.nom),
          abrege: etat.nom,
          icon: getEtatIcon(etat.nom, false),
        }));
  /**
   * Fonction appelée lors du clic sur une option
   * @param option
   */
  const handleOptionClick = (option: DropdownOptionIcon) => {
    props.handleFilterChange !== undefined
      ? props.handleFilterChange(
          "status",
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
      options={etatOption}
      label="État"
      handleOptionClick={handleOptionClick}
      showLabel={props.showLabel}
    />
  );
};

export default DropdownFilterEtat;
