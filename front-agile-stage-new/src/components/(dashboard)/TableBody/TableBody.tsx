"use client";

import React, { Dispatch, SetStateAction, useEffect, useState } from "react";
import TableFilters from "@/components/(dashboard)/TableFilter/TableFilters";
import TableRow from "../TableRow/TableRow";
import CtaPops from "../CtaPops/CtaPops";

import HistorySidebar from "../History/HistorySidebar";
import CompetenceCreate from "../Modal/Create/CompetenceCreate";
import BlocCreate from "../Modal/Create/BlocCreate";
import CertificationCreate from "../Modal/Create/CertificationCreate";
import {
  BlocFormData,
  CertificationFormData,
  CompetenceFormData,
  FormationFormData,
  ModuleFormData,
  ProduitFormData,
  ProgrammeFormData,
} from "../Modal/formsModal";
import ProgrammeCreate from "../Modal/Create/ProgrammeCreate";
import ModuleCreate from "../Modal/Create/ModuleCreate";
import {
  BlocDataInterface,
  CompetenceDataInterface,
  ModuleDataInterface,
} from "@/interfaces/dataInterface";
import { addElementTableBody } from "@/utils/dashboard/tableBody/tableBodyFunctions";
import { handleFilterChangeHelper } from "@/utils/filters/handleFilterChangeHelper";
import { TableBodyProps } from "@/interfaces/tableBodyProps";
import handleChangeEditorPage from "@/utils/editor/page/handleChangeEditorPage";
import handleAddChildrenEditorPage from "@/utils/editor/page/handleAddChildrenEditorPage";
import AddElementModal from "../Modal/AddElementModal";
import { useSession } from "next-auth/react";
import { User } from "next-auth";
import { toast } from "react-toastify";
import { findTypeOf } from "@/utils/typeHandler/findTypeOf";
import FormationCreate from "../Formation/Create/FormationCreate";
import ProduitCreate from "../Produit/Create/ProduitCreate";
import { fetchList } from "@/utils/fetch/fetchList";

/**
 * Composant fonctionnel TableBody
 * @returns
 */
const TableBody: React.FC<TableBodyProps> = ({
  filterConfig,
  sortConfig,
  setFilterConfig,
  setSortConfig,
  ...props
}) => {
  // Active the formData
  const [formData, setFormData] = useState<
    | ModuleFormData
    | CompetenceFormData
    | BlocFormData
    | CertificationFormData
    | ProduitFormData
    | ProgrammeFormData
    | FormationFormData
    | null
  >(
    props.activeTab === "module"
      ? ModuleFormData
      : props.activeTab === "competence"
      ? CompetenceFormData
      : props.activeTab === "bloc"
      ? BlocFormData
      : props.activeTab === "certification"
      ? CertificationFormData
      : props.activeTab === "produit"
      ? ProduitFormData
      : props.activeTab === "formation"
      ? FormationFormData
      : props.activeTab == "programme"
      ? ProgrammeFormData
      : null
  );

  /* CONST DECLARATION */
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [isHistorySidebarOpen, setIsHistorySidebarOpen] =
    useState<boolean>(false);
  const [historySidebarId, setHistorySidebarId] = useState<number>(1);
  const [modalAddingLoading, setModalAddingLoading] = useState<boolean>(false);
  const [childrensLoading, setChildrensLoading] = useState<boolean>(false);
  const [showAddElementModal, setShowAddElementModal] =
    useState<boolean>(false);
  const [selectedElement, setSelectedElement] = useState<number[]>([]);
  const [domainImageDictionnary, setDomainImageDictionnary] = useState<{
    [name: string]: {
      code: string;
    };
  }>({});

  // Variable to help find the childrens
  const knowChildren =
    props.activeTab === "competence"
      ? "module"
      : props.activeTab === "bloc"
      ? "competence"
      : props.activeTab === "certification"
      ? "bloc"
      : "module";

  const { data: session } = useSession();
  const user = session?.user;

  // Use effect to call the fetch element one time
  useEffect(() => {
    fetchDomainCode();
  }, []);

  // Function to fetch the domain
  const fetchDomainCode = async () => {
    // Use fetch list function to get the domains
    const domains = await fetchList("domain", "", user as User);
    // Init a custom dictionnary
    const customDictionnary: {
      [name: string]: {
        code: string;
      };
    } = {};
    // For each domain contain in the response create a dictionnary key
    domains.forEach(
      (domain: { name: string; code: string }) =>
        (customDictionnary[domain.name as string] = { code: domain.code })
    );
    // Set the constructed dictionnary
    setDomainImageDictionnary(customDictionnary);
  };

  // Function to apply changes on formData
  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    handleChangeEditorPage(event, props.activeTab, formData, setFormData);
  };
  // Function to add a new element to the db
  const addElement = async (type: string) => {
    addElementTableBody(
      type,
      setModalAddingLoading,
      formData,
      props.setData,
      setIsModalOpen,
      user as User,
      setFormData
    );
    setSelectedElement([]);
  };
  // Function to add a children to the elment we add
  const handleAddChildren = async (
    type: string,
    mode: string,
    idToDelete?: number
  ) => {
    handleAddChildrenEditorPage(
      selectedElement,
      type,
      mode,
      props.activeTab,
      formData,
      setSelectedElement,
      setChildrensLoading,
      setFormData,
      user as User,
      idToDelete
    );
  };

  // Open History sidebar
  const setIsOpenHistory = async (id: number) => {
    setIsHistorySidebarOpen(true);
    setHistorySidebarId(id);
  };

  // Change order of a children
  const handleOrderChange = (id: number, up: boolean) => {
    const numberToAdd = up ? 1 : -1;
    let prevFormData: any = formData;

    let knowChildren =
      props.activeTab === "competence"
        ? "modules"
        : props.activeTab === "bloc"
        ? "competences"
        : props.activeTab === "certification"
        ? "blocs"
        : props.activeTab == "fiche-commerciale"
        ? "pages"
        : "modules";
    // On sait que l'action s'applique forcément à l'enfant direct
    const childrens = (prevFormData as any)[knowChildren];
    // Find index of target child by his id
    const index = childrens.findIndex((child: any) => child.id == id);
    // Define is new position
    const newPosition = index + numberToAdd;

    // Remove child from the array
    const [children] = childrens.splice(index, 1);
    // Add child to new position
    childrens.splice(newPosition, 0, children);
    // Update order of all children to match new position in db
    childrens.forEach((child: any, idx: number) => {
      child.order = idx;
    });
    // Actualize formData
    setFormData((prevFormData: any) => ({
      ...prevFormData,
      [knowChildren]: childrens,
    }));
  };
  return (
    <>
      {props.mode !== "select" && props.mode !== "multiSelect" ? (
        <HistorySidebar
          isOpenHistory={isHistorySidebarOpen}
          setIsOpenHistory={setIsHistorySidebarOpen}
          id={historySidebarId}
          tab={props.activeTab}
          // data={[]}
        />
      ) : null}
      <div className="px-2 lg:px-4 pb-4 space-y-4 w-full">
        <>
          <TableFilters
            mode={props.mode}
            isLoading={props.isLoading}
            setIsLoading={props.setIsLoading}
            sortedFormations={props.formations}
            onSortChange={props.handleSortChange}
            activeTab={props.activeTab}
            isDropdownEtatActive={props.isDropdownEtatActive}
            isDropdownTypeActive={props.isDropdownTypeActive}
            isDropdownAbregeActive={props.isDropdownAbregeActive}
            isDropdownDomaineActive={props.isDropdownDomaineActive}
            isDropdownSiteActive={props.isDropdownSiteActive}
            isDropdownDiplomeActive={props.isDropdownDiplomeActive}
            isDropdownPublicActive={props.isDropdownPublicActive}
            isDropdownDureeActive={props.isDropdownDureeActive}
            isDropdownCodeActive={props.isDropdownCodeActive}
            isDropdownExternalCode={props.isDropdownExternalCode}
            isDropdownRNCPActive={props.isDropdownRNCPActive}
            isDropdownAuteurActive={props.isDropdownAuteurActive}
            isDropdownClientActive={props.isDropdownClientActive}
            isHistorySidebarOpen={isHistorySidebarOpen}
            setIsOpenHistory={setIsOpenHistory}
            isDropdownOrganismeCertificateur={
              props.isDropdownOrganismeCertificateur
            }
            isDropdownCompetenceTypeActive={
              props.isDropdownCompetenceTypeActive
            }
            isDropdownCertificationTypeActive={
              props.isDropdownCertificationTypeActive
            }
            isDropdownProduitActive={props.isDropdownProduitActive}
            isDropdownFinancementActive={props.isDropdownFinancementActive}
            isDropdownCommercialStatutActive={
              props.isDropdownCommercialStatutActive
            }
            isDropdownContientActive={props.isDropdownContientActive}
            handleFilterChange={props.handleFilterChange}
            resetFilters={props.resetFilters}
            filterConfig={filterConfig}
            isEditable={props.isEditable}
            setSortedFormations={props.setSortedFormations}
            setInputSearchValue={props.setInputSearchValue}
            inputSearchValue={props.inputSearchValue}
            maxElements={props.maxElements}
          />
          {/* {props.mode === "select" ? <TableFiches /> : null} */}
          <TableRow
            mode={props.mode}
            sortedFormations={props.formations}
            isLoading={props.isLoading}
            setIsLoading={props.setIsLoading}
            sortConfig={sortConfig}
            activeTab={props.activeTab}
            isDropdownEtatActive={props.isDropdownEtatActive}
            isDropdownTypeActive={props.isDropdownTypeActive}
            isDropdownAbregeActive={props.isDropdownAbregeActive}
            isDropdownDomaineActive={props.isDropdownDomaineActive}
            isDropdownSiteActive={props.isDropdownSiteActive}
            isDropdownDiplomeActive={props.isDropdownDiplomeActive}
            isDropdownPublicActive={props.isDropdownPublicActive}
            isDropdownDureeActive={props.isDropdownDureeActive}
            isDropdownCodeActive={props.isDropdownCodeActive}
            isDropdownRNCPActive={props.isDropdownRNCPActive}
            isDropdownAuteurActive={props.isDropdownAuteurActive}
            isDropdownClientActive={props.isDropdownClientActive}
            isHistorySidebarOpen={isHistorySidebarOpen}
            isDropdownCompetenceTypeActive={
              props.isDropdownCompetenceTypeActive
            }
            setIsOpenHistory={setIsOpenHistory}
            isDropdownOrganismeCertificateur={
              props.isDropdownOrganismeCertificateur
            }
            isDropdownCertificationTypeActive={
              props.isDropdownCertificationTypeActive
            }
            isDropdownProduitActive={props.isDropdownProduitActive}
            isDropdownFinancementActive={props.isDropdownFinancementActive}
            isDropdownCommercialStatutActive={
              props.isDropdownCommercialStatutActive
            }
            isDropdownContientActive={props.isDropdownContientActive}
            selectedElement={props.selectedElement}
            addChildren={props.addChildren}
            isDropdownAccreditationActive={props.isDropdownAccreditationActive}
            isDropdownOrigin={props.isDropdownOrigin}
            isDropdownInternalCode={props.isDropdownInternalCode}
            isDropdownCertifier={props.isDropdownCertifier}
            isDropdownStatus={props.isDropdownStatus}
            isDropdownExternalUrl={props.isDropdownExternalUrl}
            isDropdownExternalCreationDate={
              props.isDropdownExternalCreationDate
            }
            isDropdownExternalEndDate={props.isDropdownExternalEndDate}
            isDropdownExternalCode={props.isDropdownExternalCode}
            isDropdownPublicType={props.isDropdownPublicType}
            isDropdownGoalsResume={props.isDropdownGoalsResume}
            isDropdownCertificationType={props.isDropdownCertificationType}
            setRefetchData={props.setRefetchData}
            refetchData={props.refetchData}
            modalAddingLoading={modalAddingLoading}
            setModalAddingLoading={setModalAddingLoading}
            filterConfig={filterConfig}
            setProductElement={props.setProductElement}
            isEditable={props.isEditable}
            setPaginationNumber={props.setPaginationNumber}
            paginationNumber={props.paginationNumber}
            handleFilterChange={props.handleFilterChange}
            setSortedFormations={props.setSortedFormations}
            paginationLoading={props.paginationLoading}
            domainImageDictionnary={domainImageDictionnary}
          />
          {props.mode !== "multiSelect" &&
          props.mode !== "select" &&
          isModalOpen &&
          formData !== null ? (
            props.activeTab === "module" ? (
              <ModuleCreate
                showValue={false}
                isOpen={isModalOpen}
                setIsOpen={setIsModalOpen}
                handleChange={handleChange}
                formData={formData as ModuleFormData}
                addElement={addElement}
                modalAddingLoading={modalAddingLoading}
                user={user as User}
              />
            ) : props.activeTab === "competence" ? (
              <CompetenceCreate
                showValue={false}
                isOpen={isModalOpen}
                setIsOpen={setIsModalOpen}
                handleChange={handleChange}
                formData={formData as CompetenceFormData}
                addElement={addElement}
                handleAddChildren={handleAddChildren}
                modalAddingLoading={modalAddingLoading}
                childrensLoading={childrensLoading}
                handleOrderChange={handleOrderChange}
                setShowAddElementModal={setShowAddElementModal}
              />
            ) : props.activeTab === "bloc" ? (
              <BlocCreate
                showValue={false}
                isOpen={isModalOpen}
                setIsOpen={setIsModalOpen}
                handleChange={handleChange}
                formData={formData as BlocFormData}
                addElement={addElement}
                handleAddChildren={handleAddChildren}
                modalAddingLoading={modalAddingLoading}
                childrensLoading={childrensLoading}
                handleOrderChange={handleOrderChange}
                setShowAddElementModal={setShowAddElementModal}
              />
            ) : props.activeTab === "certification" ? (
              <CertificationCreate
                showValue={false}
                isOpen={isModalOpen}
                setIsOpen={setIsModalOpen}
                handleChange={handleChange}
                formData={formData as CertificationFormData}
                addElement={addElement}
                handleAddChildren={handleAddChildren}
                modalAddingLoading={modalAddingLoading}
                childrensLoading={childrensLoading}
                handleOrderChange={handleOrderChange}
                setShowAddElementModal={setShowAddElementModal}
              />
            ) : props.activeTab === "produit" ? (
              <ProduitCreate
                showValue={false}
                isOpen={isModalOpen}
                setIsOpen={setIsModalOpen}
                formData={formData as ProduitFormData}
                handleChange={handleChange}
                addElement={addElement}
                modalAddingLoading={modalAddingLoading}
              />
            ) : props.activeTab === "formation" ? (
              <FormationCreate
                showValue={false}
                isOpen={isModalOpen}
                setIsOpen={setIsModalOpen}
                formData={formData as FormationFormData}
                handleChange={handleChange}
                addElement={addElement}
                modalAddingLoading={modalAddingLoading}
                user={user as User}
                setFormData={
                  setFormData as Dispatch<SetStateAction<FormationFormData>>
                }
              />
            ) : props.activeTab === "programme" ? (
              <ProgrammeCreate
                showValue={false}
                isOpen={isModalOpen}
                setIsOpen={setIsModalOpen}
                formData={formData as ProgrammeFormData}
                handleChange={handleChange}
                addElement={addElement}
                modalAddingLoading={modalAddingLoading}
              />
            ) : null
          ) : null}
          {props.activeTab !== "commercial-link" &&
          props.mode !== "multiSelect" &&
          props.mode !== "select" &&
          props.isEditable ? (
            <CtaPops setIsModalOpen={setIsModalOpen} />
          ) : null}
          {showAddElementModal ? (
            <AddElementModal
              type={knowChildren}
              isOpen={showAddElementModal}
              setIsOpen={setShowAddElementModal}
              handleAddChildren={handleAddChildren}
              selectedElement={selectedElement}
              setSelectedElement={setSelectedElement}
            />
          ) : null}
        </>
      </div>
    </>
  );
};

export default TableBody;
