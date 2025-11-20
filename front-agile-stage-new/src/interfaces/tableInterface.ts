import { Formations } from "@/types/Formations";
import { Dispatch, SetStateAction } from "react";
import {
  BlocDataInterface,
  CertificationDataInterface,
  CompetenceDataInterface,
  ModuleDataInterface,
  ProductDataInterface,
} from "./dataInterface";

/**
 * Définition du type pour les propriétés du composant
 */
export type TableFiltersProps = {
  /**
   * Fonction de rappel pour le changement de tri
   * @param key
   * @param state
   * @returns
   */
  onSortChange?: (key: string, state: string) => void;
  sortConfig?: { key: string; direction: string } | null;
  sortedFormations?: any;
  activeTab: string;
  mode?: string;
  setIsLoading?: Dispatch<SetStateAction<boolean>>;
  isLoading?: boolean;
  isDropdownEtatActive?: boolean;
  isDropdownTypeActive?: boolean;
  isDropdownAbregeActive?: boolean;
  isDropdownDomaineActive?: boolean;
  isDropdownSiteActive?: boolean;
  isDropdownDiplomeActive?: boolean;
  isDropdownPublicActive?: boolean;
  isDropdownDureeActive?: boolean;
  isDropdownCodeActive?: boolean;
  isDropdownRNCPActive?: boolean;
  isDropdownAuteurActive?: boolean;
  isDropdownClientActive?: boolean;
  isHistorySidebarOpen?: boolean;
  isDropdownOrganismeCertificateur?: boolean;
  isDropdownCompetenceTypeActive?: boolean;
  isDropdownCertificationTypeActive?: boolean;
  isDropdownCommercialStatutActive?: boolean;
  setIsOpenHistory?: (id: number) => void;
  isDropdownProduitActive?: boolean;
  isDropdownFinancementActive?: boolean;
  isDropdownContientActive?: boolean;
  setIsModalDeleteOpen?: (index: number) => void;
  setIsModalCommercialLinkOpen?: Dispatch<SetStateAction<boolean>>;
  selectedElement?: number[];
  addChildren?: (id: number) => void;
  isEditable?: boolean;
  isDropdownAccreditationActive?: boolean;
  isDropdownOrigin?: boolean;
  isDropdownInternalCode?: boolean;
  isDropdownCertifier?: boolean;
  isDropdownStatus?: boolean;
  isDropdownExternalUrl?: boolean;
  isDropdownExternalCreationDate?: boolean;
  isDropdownExternalEndDate?: boolean;
  isDropdownExternalCode?: boolean;
  isDropdownPublicType?: boolean;
  isDropdownGoalsResume?: boolean;
  isDropdownCertificationType?: boolean;
  setRefetchData?: Dispatch<SetStateAction<boolean>>;
  modalAddingLoading?: boolean;
  setModalAddingLoading?: Dispatch<SetStateAction<boolean>>;
  setIsOpenAndToast?: boolean;
  handleFilterChange?: (key: string, value: string | number) => void;
  filterConfig?: { key: string; value: string[] | number[] | boolean[] }[];
  setProductElement?: Dispatch<SetStateAction<{ id: number; type: string }>>;
  resetFilters?: () => void;
  refetchData?: boolean;
  setPaginationNumber?: Dispatch<SetStateAction<number>>;
  paginationNumber?: number;
  searchLoading?: boolean;
  setSortedFormations: Dispatch<SetStateAction<any>>;
  paginationLoading?: boolean;
  setInputSearchValue?: Dispatch<SetStateAction<string>>;
  inputSearchValue?: string;
  maxElements?: null | number;
  domainImageDictionnary?: {
    [name: string]: {
      code: string;
    };
  };
};
