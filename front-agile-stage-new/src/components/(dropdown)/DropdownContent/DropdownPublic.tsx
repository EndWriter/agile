import { DropdownProps } from "@/interfaces/dropdownPropsInterface";
import publicData from "@/lib/public.json";
import { DropdownOptionIcon } from "@/interfaces/dropdownOptionInterface";
import DropdownText from "../DropdownForm/DropdownText";

/**
 * Composant fonctionnel DropdownPublic
 * @param props
 * @returns
 */
const DropdownPublic: React.FC<DropdownProps> = (props) => {
  /**
   * Création d'un tableau d'options textuelles à partir des différents publics
   */
  const publicOption: DropdownOptionIcon[] = publicData.map((pub) => ({
    id: pub.id,
    abrege: pub.abrege,
    nom: pub.nom,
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
          "public_type",
          option.abrege !== undefined ? option.abrege : ""
        )
      : null;
  };

  /**
   * Rendu du composant DropdownIcon avec les options des différents publics
   */
  return (
    <DropdownText
      {...props}
      options={publicOption}
      label="Public"
      abregeClassname="w-4"
      handleOptionClick={handleOptionClick}
      defaultConfig={props.defaultConfig}
    />
  );
};

export default DropdownPublic;
