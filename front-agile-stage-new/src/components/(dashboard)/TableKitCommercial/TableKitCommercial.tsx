"use client";
import {
  ChangeEvent,
  Dispatch,
  SetStateAction,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  createFormModalKit,
  formModalKit,
  KitDataInterface,
} from "./interfaceKit";

import TableFilters from "../TableFilter/TableFilters";
import TableRow from "../TableRow/TableRow";
import CtaPops from "../CtaPops/CtaPops";
import CommercialKitCreate from "../Modal/Create/CommercialKitCreate";
import CommercialLinkModal from "../Modal/CommercialLinkModal";
import HistorySidebar from "../History/HistorySidebar";

export default function TableKitCommercial({
  kits,
  setData,
  isLoading,
  isEditable,
  filterConfig,
  sortConfig,
  setFilterConfig,
  setSortConfig,
  maxPaginationNumber,
  handleSortChange,
  handleFilterChange,
  inputSearchValue,
  setInputSearchValue,
  setPaginationNumber,
  resetFilters,
  mode,
  selectedElement,
  addChildren,
  maxElements,
}: {
  kits: KitDataInterface[];
  setData: Dispatch<SetStateAction<any>>;
  isLoading: boolean;
  isEditable: boolean;
  filterConfig: { key: string; value: string[] | number[] | boolean[] }[];
  sortConfig: {
    key: string;
    direction: string;
  } | null;
  maxPaginationNumber: number;
  setFilterConfig: Dispatch<
    SetStateAction<{ key: string; value: string[] | number[] | boolean[] }[]>
  >;
  setSortConfig: Dispatch<
    SetStateAction<{ key: string; direction: string } | null>
  >;
  handleSortChange: (key: string, state: string) => void;
  handleFilterChange: (key: string, value: string | number) => void;
  inputSearchValue: string;
  setInputSearchValue?: Dispatch<SetStateAction<string>>;
  setPaginationNumber: Dispatch<SetStateAction<number>>;
  resetFilters: () => void;
  mode: string;
  selectedElement?: number[];
  addChildren?: (id: number) => void;
  maxElements?: null | number;
}) {
  const [isOpenSearchBar, setIsOpenSearchBar] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [formData, setFormData] = useState<formModalKit>(createFormModalKit());
  const [isHistorySidebarOpen, setIsHistorySidebarOpen] =
    useState<boolean>(false);
  const [historySidebarId, setHistorySidebarId] = useState<number>(1);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [isModalCommercialLinkOpen, setIsModalCommercialLinkOpen] =
    useState<boolean>(false);
  const handleDropdownClick = (dropdown: string) => {
    setOpenDropdown(openDropdown === dropdown ? null : dropdown);
  };
  const handleClickOutside = (event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node)
    ) {
      setOpenDropdown(null);
    }
  };

  // Open History sidebar
  const setIsOpenHistory = async (id: number) => {
    setIsHistorySidebarOpen(true);
    setHistorySidebarId(id);
  };

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    index?: number
  ) => {
    const { name, value } = event.target;
    console.log(name, value, index);

    if (index == undefined) {
      setFormData({
        ...formData,
        [name]: value,
      });
      return;
    }
    const pagesCopy = formData.pages;
    const selectedPage = pagesCopy[index];
    const updatedPage = {
      ...selectedPage,
      [name]: value,
    };
    pagesCopy[index] = updatedPage;
    setFormData({
      ...formData,
      pages: pagesCopy,
    });
  };

  return (
    <div
      className={
        mode === "multiSelect" || mode === "select"
          ? "bg-uimm-gray-3 py-2"
          : "bg-uimm-fond"
      }
    >
      <HistorySidebar
        isOpenHistory={isHistorySidebarOpen}
        setIsOpenHistory={setIsHistorySidebarOpen}
        id={historySidebarId}
        tab={"fiche-commerciale"}
        // data={[]}
      />
      <div
        className={
          "px-2 lg:px-4 pb-4 space-y-4 overflow-x-hidden overflow-y-hidden w-full"
        }
      >
        <TableFilters
          activeTab="fiche-commerciale"
          isDropdownCertificationTypeActive={true}
          isDropdownPublicActive={true}
          isDropdownEtatActive={true}
          setSortedFormations={setData}
          sortConfig={sortConfig as any}
          filterConfig={filterConfig}
          handleFilterChange={handleFilterChange}
          onSortChange={handleSortChange}
          setInputSearchValue={setInputSearchValue}
          inputSearchValue={inputSearchValue}
          isEditable={isEditable}
          mode={mode}
          resetFilters={resetFilters}
          maxElements={maxElements}
        />
        <TableRow
          sortedFormations={kits as any}
          activeTab="fiche-commerciale"
          isDropdownCertificationType={true}
          isDropdownPublicActive={true}
          setIsModalCommercialLinkOpen={setIsModalCommercialLinkOpen}
          isDropdownEtatActive={true}
          isLoading={isLoading}
          setSortedFormations={setData}
          sortConfig={sortConfig as any}
          filterConfig={filterConfig}
          handleFilterChange={handleFilterChange}
          setIsOpenHistory={setIsOpenHistory}
          isEditable={isEditable}
          mode={mode}
          selectedElement={
            selectedElement !== undefined ? selectedElement : undefined
          }
          addChildren={addChildren}
          setPaginationNumber={setPaginationNumber}
        />
        <CtaPops setIsModalOpen={setIsModalOpen} />
        {isEditable && isModalOpen ? (
          <>
            {" "}
            <CommercialKitCreate
              formData={formData}
              setFormData={setFormData}
              isOpen={isModalOpen}
              setIsOpen={setIsModalOpen}
              handleChange={handleChange}
              setData={setData}
            />
          </>
        ) : null}
        {/* <CommercialLinkModal
        isOpen={isModalCommercialLinkOpen}
        setIsOpen={setIsModalCommercialLinkOpen}
      ></CommercialLinkModal> */}
      </div>
    </div>
  );
}
