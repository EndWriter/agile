"use client";

import React, { Dispatch, SetStateAction, useEffect, useState } from "react";
import TableBody from "../TableBody/TableBody";

import { tabsInge } from "./TabInge";
import TableUsers from "../TableUsers/TableUsers";
import TableNews from "../TableNews/TableNews";
import TableKitCommercial from "../TableKitCommercial/TableKitCommercial";
import {
  BlocDataInterface,
  CertificationDataInterface,
  CompetenceDataInterface,
  ModuleDataInterface,
} from "@/interfaces/dataInterface";
import { useSession } from "next-auth/react";
import { User } from "next-auth";
import findUserRights from "@/utils/user/findUserRights";
import {
  fetchDataTableHeader,
  fetchSearchDataTableHeader,
} from "./TableHeaderFunctions";
import { handleFilterChangeHelper } from "@/utils/filters/handleFilterChangeHelper";
import TableConfiguration from "@/components/Configuration/TableConfiguration";
import { useRouter, useSearchParams } from "next/navigation";
import TablePublication from "../TablePublication/TablePublication";
import TableKitContractual from "../TableKitContractual/TableKitContractual";

/**
 * Composant fonctionnel TableHeader
 * @returns
 */
const TableHeader = ({
  activeTab,
  mode,
  addChildren,
  selectedElement,
  setProductElement,
  request,
  withChildren,
}: {
  activeTab: string;
  mode: string;
  addChildren?: (id: number) => void;
  selectedElement?: number[];
  setProductElement?: Dispatch<SetStateAction<{ id: number; type: string }>>;
  request?: string;
  withChildren?: boolean;
}) => {
  /* VARIABLES DEFINITION */
  const [isLoading, setIsLoading] = useState<boolean>(true); // Défine loading state, initial active
  const [paginationLoading, setPaginationLoading] = useState<boolean>(false);
  const [refetchData, setRefetchData] = useState<boolean>(true);
  const [paginationNumber, setPaginationNumber] = useState<number>(1); // Define pagination number
  const [maxPaginationNumber, setMaxPaginationNumber] = useState<number>(10); // Define max pagination number, default set to 10
  const [inputSearchValue, setInputSearchValue] = useState<string>(""); // Define search bar value
  const [maxElements, setMaxElements] = useState<null | number>(null);

  const [filterConfigInitialized, setFilterConfigInitialized] =
    useState<boolean>(false); // Define if filterConfigIsGood and fetch can be make
  const [data, setData] = useState<
    | ModuleDataInterface[]
    | BlocDataInterface[]
    | CertificationDataInterface[]
    | CompetenceDataInterface[]
  >([]); // Contains the data fetched

  const [filterConfig, setFilterConfig] = useState<
    { key: string; value: string[] | number[] | boolean[] }[]
  >([]); // Define filter config
  const [sortConfig, setSortConfig] = useState<{
    key: string;
    direction: boolean;
  } | null>(null); // Define sort config

  // Get the user and find if he can edit the page
  const session = useSession();
  const user: User = session?.data?.user as User;
  const isEditable = findUserRights(user, activeTab);

  // Find search params in url (after ?)
  const searchParams = useSearchParams();
  const currentParams = new URLSearchParams(searchParams.toString());

  // Get the router to perform movement between pages
  const router = useRouter();

  useEffect(() => {
    // Find the route
    const route = tabsInge.find((tab) => tab.filter === activeTab)?.route;
    // If request is define a specific route is called so we called it instead
    const actualRoute = request !== undefined ? request : route;
    // Call the fetch method
    actualRoute !== undefined ? fetchData(actualRoute) : null;
    setRefetchData(false);
  }, [activeTab, paginationNumber]);

  useEffect(() => {
    // On each filter modification
    setIsLoading((prev) => true);
    setData([]);
    // Reset sort formations
    setPaginationNumber(1);

    const route = tabsInge.find((tab) => tab.filter === activeTab)?.route;
    // If request is define a specific route is called so we called it instead
    const actualRoute = request !== undefined ? request : route;
    // Call the fetch method
    actualRoute !== undefined ? fetchData(actualRoute) : null;
    setRefetchData(false);
  }, [filterConfig, sortConfig, inputSearchValue]);

  useEffect(() => {
    if (
      searchParams !== undefined &&
      request == undefined &&
      activeTab !== "all" &&
      activeTab !== "similar"
    ) {
      // Get actual entries
      const actualParams = Object.fromEntries(searchParams.entries());
      const newArray = [];
      // Iterate and push in new array
      for (const [key, value] of Object.entries(actualParams)) {
        if (key !== "success" && key !== "search") {
          newArray.push({ key: key, value: [value] });
        }
        // If search is active change the inputSearchValue
        if (key == "search") {
          setInputSearchValue(value);
        }
      }
      setFilterConfig(newArray);
    } else {
      setFilterConfig([]);
    }
    setFilterConfigInitialized(true);
  }, []);

  /* FUNCTION PART */

  // Function to fetch data (paginate by 40)
  const fetchData = async (route: string) => {
    if (!filterConfigInitialized) {
      return;
    }
    await fetchDataTableHeader(
      route,
      paginationNumber,
      maxPaginationNumber,
      user,
      activeTab,
      setData,
      setIsLoading,
      setMaxPaginationNumber,
      filterConfig,
      sortConfig,
      currentParams,
      router,
      request !== undefined || activeTab == "all" ? false : true, // Define if url can be actualized
      inputSearchValue,
      setMaxElements
    );
  };
  // Modify sortConfig
  const handleSortChange = (key: string, state: string) => {
    if (state === "initial") {
      setSortConfig(null);
    } else {
      setSortConfig({ key, direction: state == "ascending" ? true : false });
    }
  };

  // Modify FilterConfig
  const handleFilterChange = (key: string, value: string | number) => {
    handleFilterChangeHelper(key, value, setFilterConfig);
  };

  // Reset filters
  const resetFilters = () => {
    setFilterConfig([]);
    const resetValue = "";
    setInputSearchValue(resetValue);
  };
  /**
   * Définition des onglets disponibles pour Inge
   */
  if (activeTab === "users") {
    return (
      <TableUsers
        users={data as any[]}
        setData={setData}
        isLoading={isLoading}
        sortConfig={sortConfig as any}
        filterConfig={filterConfig}
        setFilterConfig={setFilterConfig}
        setSortConfig={setSortConfig as any}
        handleFilterChange={handleFilterChange}
        handleSortChange={handleSortChange}
        maxPaginationNumber={maxPaginationNumber}
        inputSearchValue={inputSearchValue}
        setInputSearchValue={setInputSearchValue}
        isEditable={isEditable}
        setPaginationNumber={setPaginationNumber}
        resetFilters={resetFilters}
        maxElements={maxElements}
      />
    );
  }

  if (activeTab === "publication") {
    return (
      <TablePublication
        products={data as any[]}
        setData={setData}
        isLoading={isLoading}
        sortConfig={sortConfig as any}
        filterConfig={filterConfig}
        setFilterConfig={setFilterConfig}
        setSortConfig={setSortConfig as any}
        handleFilterChange={handleFilterChange}
        handleSortChange={handleSortChange}
        maxPaginationNumber={maxPaginationNumber}
        inputSearchValue={inputSearchValue}
        setInputSearchValue={setInputSearchValue}
        setPaginationNumber={setPaginationNumber}
        isEditable={isEditable}
        resetFilters={resetFilters}
        maxElements={maxElements}
      />
    );
  }

  if (activeTab === "fiche-commerciale") {
    return (
      <TableKitCommercial
        kits={data as any[]}
        setData={setData}
        isLoading={isLoading}
        sortConfig={sortConfig as any}
        filterConfig={filterConfig}
        setFilterConfig={setFilterConfig}
        setSortConfig={setSortConfig as any}
        handleFilterChange={handleFilterChange}
        handleSortChange={handleSortChange}
        maxPaginationNumber={maxPaginationNumber}
        setPaginationNumber={setPaginationNumber}
        setInputSearchValue={setInputSearchValue}
        inputSearchValue={inputSearchValue}
        isEditable={isEditable}
        resetFilters={resetFilters}
        mode={mode}
        addChildren={addChildren}
        selectedElement={selectedElement}
        maxElements={maxElements}
      />
    );
  }
  if (activeTab === "fiche-contractuelle") {
    return (
      <TableKitContractual
        kits={data as any[]}
        setData={setData}
        isLoading={isLoading}
        sortConfig={sortConfig as any}
        filterConfig={filterConfig}
        setFilterConfig={setFilterConfig}
        setSortConfig={setSortConfig as any}
        handleFilterChange={handleFilterChange}
        handleSortChange={handleSortChange}
        maxPaginationNumber={maxPaginationNumber}
        setPaginationNumber={setPaginationNumber}
        setInputSearchValue={setInputSearchValue}
        inputSearchValue={inputSearchValue}
        isEditable={isEditable}
        resetFilters={resetFilters}
        mode={mode}
        addChildren={addChildren}
        selectedElement={selectedElement}
        maxElements={maxElements}
      />
    );
  }
  if (activeTab === "news") {
    return (
      <TableNews
        user={user}
      />
    );
  }
  if (
    activeTab == "configuration" ||
    activeTab == "configuration-commerciale"
  ) {
    return (
      <TableConfiguration
        isEditable={isEditable}
        activeCommercialConfig={activeTab == "configuration-commerciale"}
      />
    );
  }
  return (
    <div className="bg-uimm-blue-2 sticky top-0 left-0 w-full overflow-y-hidden ">
      <div
        className={
          mode === "multiSelect" || mode === "select"
            ? "bg-uimm-gray-3 py-2"
            : "bg-uimm-fond"
        }
      >
        {tabsInge.map((tab) => {
          if (activeTab === tab.filter || activeTab === tab.name) {
            return (
              <div key={tab.name}>
                <TableBody
                  mode={mode}
                  formations={data as any}
                  isLoading={isLoading}
                  setIsLoading={setIsLoading}
                  activeTab={activeTab}
                  isDropdownEtatActive={tab.isDropdownEtatActive}
                  isDropdownTypeActive={tab.isDropdownTypeActive}
                  isDropdownAbregeActive={tab.isDropdownAbregeActive}
                  isDropdownDomaineActive={tab.isDropdownDomaineActive}
                  isDropdownSiteActive={tab.isDropdownSiteActive}
                  isDropdownDiplomeActive={tab.isDropdownDiplomeActive}
                  isDropdownPublicActive={tab.isDropdownPublicActive}
                  isDropdownDureeActive={tab.isDropdownDureeActive}
                  isDropdownCodeActive={tab.isDropdownCodeActive}
                  isDropdownRNCPActive={tab.isDropdownRNCPActive}
                  isDropdownAuteurActive={tab.isDropdownAuteurActive}
                  isDropdownClientActive={tab.isDropdownClientActive}
                  isEditable={isEditable}
                  isDropdownAccreditationActive={
                    tab.isDropdownAccreditationActive
                  }
                  isDropdownOrigin={tab.isDropdownOrigin}
                  isDropdownInternalCode={tab.isDropdownInternalCode}
                  isDropdownCertifier={tab.isDropdownCertifier}
                  isDropdownStatus={tab.isDropdownStatus}
                  isDropdownExternalUrl={tab.isDropdownExternalUrl}
                  isDropdownExternalCreationDate={
                    tab.isDropdownExternalCreationDate
                  }
                  isDropdownExternalEndDate={tab.isDropdownExternalEndDate}
                  isDropdownExternalCode={tab.isDropdownExternalCode}
                  isDropdownPublicType={tab.isDropdownPublicType}
                  isDropdownGoalsResume={tab.isDropdownGoalsResume}
                  isDropdownCertificationType={
                    tab.isDropdownCertificationTypeActive
                  }
                  isDropdownCompetenceTypeActive={
                    tab.isDropdownCompetenceTypeActive
                  }
                  isDropdownOrganismeCertificateur={
                    tab.isDropdownOrganismeCertificateur
                  }
                  isDropdownCertificationTypeActive={
                    tab.isDropdownCertificationTypeActive
                  }
                  isDropdownProduitActive={tab.isDropdownProduitActive}
                  isDropdownFinancementActive={tab.isDropdownFinancementActive}
                  isDropdownCommercialStatutActive={
                    tab.isDropdownCommercialStatutActive !== undefined
                      ? tab.isDropdownCommercialStatutActive
                      : false
                  }
                  isDropdownContientActive={
                    tab.isDropdownContientActive !== undefined
                      ? tab.isDropdownContientActive
                      : false
                  }
                  selectedElement={
                    selectedElement !== undefined ? selectedElement : undefined
                  }
                  addChildren={
                    addChildren !== undefined ? addChildren : undefined
                  }
                  setRefetchData={setRefetchData}
                  refetchData={refetchData}
                  setProductElement={setProductElement}
                  setPaginationNumber={setPaginationNumber}
                  paginationNumber={paginationNumber}
                  request={request}
                  setData={setData}
                  withChildren={withChildren}
                  maxPaginationNumber={maxPaginationNumber}
                  sortConfig={sortConfig as any}
                  filterConfig={filterConfig}
                  setFilterConfig={setFilterConfig}
                  setSortConfig={setSortConfig as any}
                  handleFilterChange={handleFilterChange}
                  handleSortChange={handleSortChange}
                  resetFilters={resetFilters}
                  setSortedFormations={setData}
                  paginationLoading={paginationLoading}
                  setInputSearchValue={setInputSearchValue}
                  inputSearchValue={inputSearchValue}
                  maxElements={maxElements}
                />
              </div>
            );
          }
        })}
      </div>
    </div>
  );
};

export default TableHeader;
