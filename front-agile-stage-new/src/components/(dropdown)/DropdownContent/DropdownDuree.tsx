import {
  DropdownEtatModifierProps,
  DropdownProps,
} from "@/interfaces/dropdownPropsInterface";
import dureeData from "@/lib/duree.json";
import { DropdownOptionIcon } from "@/interfaces/dropdownOptionInterface";
import DropdownUniq from "../DropdownForm/DropdownUniq";

/**
 * Composant fonctionnel DropdownDuree
 * @param props
 * @returns
 */
const DropdownDuree: React.FC<DropdownEtatModifierProps> = (props) => {
  /**
   * Création d'un tableau d'options textuelles à partir des différentes durées
   */
  const dureeOption: DropdownOptionIcon[] = dureeData
    .filter(
      (duree) =>
        duree.type === props.type ||
        (props.type === "programme" && duree.type == "produit")
    ) // Filtrer par type (module ou competence)
    .map((duree, index) => ({
      id: index, // Remplacement de id par value
      nom: duree.nom,
      abrege: duree.value as any,
    }));
  /**
   * Fonction appelée lors du clic sur une option
   * @param option
   */
  const handleOptionClick = (option: DropdownOptionIcon) => {
    props.handleFilterChange !== undefined
      ? props.handleFilterChange(
          "duration_min",
          option.abrege !== undefined
            ? props.type == "produit" || props.type == "produit-search"
              ? option.abrege[0]
              : (option.abrege[0] as any)
            : 0
        )
      : null;

    props.handleFilterChange !== undefined
      ? props.handleFilterChange(
          "duration_max",
          option.abrege !== undefined
            ? props.type == "produit" || props.type == "produit-search"
              ? option.abrege[1]
              : (option.abrege[1] as any)
            : 1
        )
      : null;
  };
  
  /**
   * Rendu du composant DropdownUniq avec les options des différentes durées
   */
  return (
    <DropdownUniq
      {...props}
      options={dureeOption}
      label="Durée"
      simple={true}
      handleOptionClick={handleOptionClick}
      defaultConfig={props.defaultConfig}
    />
  );
};

export default DropdownDuree;
