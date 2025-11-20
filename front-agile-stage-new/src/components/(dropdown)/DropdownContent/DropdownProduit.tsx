import { DropdownProps } from "@/interfaces/dropdownPropsInterface";
import React from "react";
import produitData from "@/lib/produits.json";
import { DropdownOptionIcon } from "@/interfaces/dropdownOptionInterface";
import DropdownIcon from "../DropdownForm/DropdownIcon";
import { Compass } from "../../../../public/icons/rowCrud/Compass";
import { Habilitation } from "../../../../public/icons/Habilitation";

/**
 * Composant fonctionnel DropdownDomain
 * @param props
 * @returns
 */
const DropdownProduit: React.FC<DropdownProps> = (props) => {
  /**
   * Création d'un tableau d'options avec icônes à partir des données de type
   */
  const produitOption: DropdownOptionIcon[] = produitData.map((produit) => ({
    id: produit.id,
    nom: produit.nom,

    /**
     * Obtient l'icône correspondant au nom du domaine
     */
    icon:
      produit.nom == "Sur mesure" ? (
        <div className="bg-uimm-rose-1 rounded-sm">
          <Compass className="w-5 h-5 p-0.5" fillcolor="white" />
        </div>
      ) : produit.nom == "Habilitation" ? (
        <Habilitation className="w-5 h-5 " fillcolor="white" />
      ) : (
        <Compass className="hidden" />
      ),
  }));

  /**
   * Fonction appelée lors du clic sur une option
   * @param option
   */
  const handleOptionClick = (option: DropdownOptionIcon) => {
    /**
     * Met à jour le filtre avec l'ID du domaine sélectionné
     */
    props.handleFilterChange !== undefined
      ? props.handleFilterChange(
          "product",
          option.nom !== null && option.nom !== undefined ? option.nom : ""
        )
      : null;
  };

  /**
   * Rendu du composant DropdownIcon avec les options de domaine
   */
  return (
    <DropdownIcon
      {...props}
      options={produitOption}
      label={
        props.routeStatus !== undefined && props.routeStatus == "produit"
          ? "Produits"
          : "Formations"
      }
      handleOptionClick={handleOptionClick}
      defaultConfig={props.defaultConfig}
    />
  );
};

export default DropdownProduit;
