import { Dispatch, SetStateAction } from "react";
import {
  BlocDataInterface,
  CertificationDataInterface,
  CompetenceDataInterface,
  ModuleDataInterface,
  ProductDataInterface,
} from "./dataInterface";

export type TableBodyProps = {
  /**
   * Fonction de rappel pour le changement de tri
   * @param key
   * @param state
   * @returns
   */
  mode: string;
  activeTab: string;
  isDropdownEtatActive: boolean;
  isDropdownTypeActive: boolean;
  isDropdownAbregeActive: boolean;
  isDropdownDomaineActive: boolean;
  isDropdownSiteActive: boolean;
  isDropdownDiplomeActive: boolean;
  isDropdownPublicActive: boolean;
  isDropdownDureeActive: boolean;
  isDropdownCodeActive: boolean;
  isDropdownRNCPActive: boolean;
  isDropdownAuteurActive: boolean;
  isDropdownClientActive: boolean;
  isDropdownOrganismeCertificateur: boolean;
  isDropdownCompetenceTypeActive: boolean;
  isDropdownCommercialStatutActive: boolean;
  isLoading?: boolean;
  setIsLoading?: Dispatch<SetStateAction<boolean>>;
  formations:
    | ModuleDataInterface[]
    | BlocDataInterface[]
    | CertificationDataInterface[]
    | CompetenceDataInterface[];
  isDropdownCertificationTypeActive: boolean;
  isDropdownProduitActive: boolean;
  isDropdownFinancementActive: boolean;
  isDropdownContientActive: boolean;
  isEditable: boolean;
  selectedElement?: number[];
  addChildren?: (id: number) => void;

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
  setRefetchData: Dispatch<SetStateAction<boolean>>;
  refetchData: boolean;
  setProductElement?: Dispatch<SetStateAction<{ id: number; type: string }>>;
  setPaginationNumber: Dispatch<SetStateAction<number>>;
  paginationNumber: number;
  request: string | undefined;
  setData: Dispatch<SetStateAction<any>>;
  maxPaginationNumber: number;
  withChildren?: boolean;
  filterConfig: { key: string; value: string[] | number[] | boolean[] }[];
  sortConfig: {
    key: string;
    direction: string;
  } | null;
  setFilterConfig: Dispatch<
    SetStateAction<{ key: string; value: string[] | number[] | boolean[] }[]>
  >;
  setSortConfig: Dispatch<
    SetStateAction<{ key: string; direction: string } | null>
  >;
  handleSortChange: (key: string, state: string) => void;
  handleFilterChange: (key: string, value: string | number) => void;
  resetFilters: () => void;
  setSortedFormations: Dispatch<SetStateAction<any>>;
  paginationLoading: boolean;
  setInputSearchValue: Dispatch<SetStateAction<string>>;
  inputSearchValue: string;
  maxElements: number | null;
};
