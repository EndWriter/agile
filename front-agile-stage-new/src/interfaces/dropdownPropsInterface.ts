import { Formations } from "@/types/Formations";
import { DropdownOptionIcon } from "./dropdownOptionInterface";
import { Dispatch, Ref, SetStateAction } from "react";
import {
  BlocDataInterface,
  CertificationDataInterface,
  CompetenceDataInterface,
  ModuleDataInterface,
} from "./dataInterface";

/**
 * Cette interface définit la structure des propriétés pour un composant "Dropdown",
 * qui permet d'afficher et de gérer un menu déroulant avec des options de filtrage.
 */
export interface DropdownProps {
  /**
   * Fonction pour définir ou mettre à jour un filtre spécifique.
   * Elle prend en paramètre la clé du filtre et la nouvelle valeur (chaîne, nombre ou tableau de nombres).
   * @param key
   * @param value
   * @returns
   */
  setFilter?: (key: string, value: string | number | boolean) => void;

  options?: DropdownOptionIcon[];
  /**
   * Indicateur optionnel pour afficher l'état "publié" dans le menu déroulant.
   */
  showPublie?: boolean;

  /**
   * Indique si le menu déroulant est actuellement ouvert ou fermé.
   */
  isOpen: boolean;

  /**
   * Fonction pour basculer l'état d'ouverture du menu déroulant.
   * @returns
   */
  onToggle: () => void;

  /**
   * Largeur du menu déroulant, exprimée en tant que chaîne (par exemple, "200px").
   */
  width: string;

  /**
   * Indicateur optionnel pour afficher une étiquette avec le menu déroulant.
   */
  showLabel?: boolean;

  handleFilterChange?: (key: string, value: string | number) => void;
  setRefetchData?: Dispatch<SetStateAction<boolean>>;
  setModalAddingLoading?: Dispatch<SetStateAction<boolean>>;
  handleChangeStatus?: Function;
  routeStatus?: string;
  defaultConfig: { key: string; value: string[] | number[] | boolean[] };
  setOpenDropdown: Dispatch<SetStateAction<string | null>>;
}

/**
 * Interface étendant DropdownProps pour inclure des propriétés spécifiques à DropdownEtatModifier
 */
export interface DropdownEtatModifierProps extends DropdownProps {
  /**
   * Tableau d'options textuelles
   */
  options?: DropdownOptionIcon[];

  /**
   Au besoin, permet de spécifier le type de dropdown
   */
  type?: string;
  /**
   Permet de récuperer l'id de la formation
   */
  formation_id?: string;
  /**
   * Étiquette pour le menu déroulant
   */
  label?: string;

  setSortedFormations?: Dispatch<
    SetStateAction<
      | ModuleDataInterface[]
      | CertificationDataInterface[]
      | CompetenceDataInterface[]
      | BlocDataInterface[]
    >
  >;

  fetchStatus?: string;

  routeStatus?: string;

  routeId?: string;
  /**
   * Fonction optionnelle appelée lors du clic sur une option
   * @param option
   * @returns
   */
  handleOptionClick?: (option: DropdownOptionIcon) => void;

  setRefetchData?: Dispatch<SetStateAction<boolean>>;
  modalAddingLoading?: boolean;
  setModalAddingLoading?: Dispatch<SetStateAction<boolean>>;
  handleChangeStatus?: Function;
}

/**
 * Interface étendant DropdownProps pour inclure des propriétés spécifiques à DropdownIcon
 */
export interface DropdownIconProps extends DropdownProps {
  /**
   * Tableau d'options avec icônes
   */
  options?: DropdownOptionIcon[];
  /**
   * Classe CSS optionnelle pour le style de l'abrégé
   */
  abregeClassname?: string;
  /**
   * Étiquette pour le menu déroulant
   */
  label?: string;
  /**
   * Indique si cette élément du dropdown est séléctionné.
   */
  /**
   * Fonction optionnelle appelée lors du clic sur une option
   * @param option
   * @returns
   */
  handleOptionClick?: (option: DropdownOptionIcon) => void;

  /**
   * Indicateur optionnel pour afficher l'étiquette
   */
  showLabel?: boolean;

  bigFilter?: boolean;

  loading?: boolean;
  setRefetchData?: Dispatch<SetStateAction<boolean>>;
  simple?: boolean;
  handleChangeStatus?: Function;
}
