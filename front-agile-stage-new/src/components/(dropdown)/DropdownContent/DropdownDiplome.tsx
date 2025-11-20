import { DropdownProps } from "@/interfaces/dropdownPropsInterface";
import diplomeData from "@/lib/diplome.json";
import { DropdownOptionIcon } from "@/interfaces/dropdownOptionInterface";
import DropdownText from "../DropdownForm/DropdownText";

/**
 * Composant fonctionnel DropdownDiplome
 * @param props
 * @returns
 */
const DropdownDiplome: React.FC<DropdownProps> = (props) => {
  /**
   * Création d'un tableau d'options d'options textuelles à partir des données des diplômes
   */
  const diplomeOption: DropdownOptionIcon[] = diplomeData.map((diplome) => ({
    id: diplome.id,
    abrege: diplome.abrege,
    nom: diplome.nom,
  }));

  /**
   * Fonction appelée lors du clic sur une option
   * @param option
   */
  const handleOptionClick = (option: DropdownOptionIcon) => {
    /**
     * Met à jour le filtre avec l'ID du diplôme sélectionné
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
  };

  /**
   * Rendu du composant DropdownIcon avec les options des différents publics
   */
  return (
    <DropdownText
      {...props}
      options={diplomeOption}
      label="Type de certification"
      abregeClassname="w-20"
      handleOptionClick={handleOptionClick}
    />
  );
};

export default DropdownDiplome;
