"use client";

import ModuleSidebar from "./SidebarType.tsx/ModuleSidebar";
import CompetenceSidebar from "./SidebarType.tsx/CompetenceSidebar";
import BlocSidebar from "./SidebarType.tsx/BlocSidebar";
import CertificationSidebar from "./SidebarType.tsx/CertificationSidebar";
import { Dispatch, MouseEventHandler, SetStateAction, useState } from "react";
import KitSidebar from "./SidebarType.tsx/KitSidebar";
import SidebarEditorModal from "../(dashboard)/Modal/SidebarEditor";

import {
  BlocFormData,
  CertificationFormData,
  CompetenceFormData,
  FormationFormData,
  KitFormData,
  ModuleFormData,
  ProduitFormData,
} from "../(dashboard)/Modal/formsModal";
import { CustomSimpleLoader } from "../(dashboard)/Modal/Create/Loader/CustomSimpleLoader";
import FormationSidebar from "./SidebarType.tsx/FormationSidebar";
import ProduitSidebar from "./SidebarType.tsx/ProduitSidebar";

export const renderContentSidebar = (
  type: string,
  formData:
    | ModuleFormData
    | CompetenceFormData
    | BlocFormData
    | CertificationFormData
    | FormationFormData
    | ProduitFormData
    | KitFormData,
  isEditable: boolean,
  handleOrderChange: (id: number, positif: boolean) => void,
  accordionState: string[],
  toggleAccordion: (path: string) => void,
  index: string,
  isProduct: boolean,
  isProgramProduct: boolean,
  goToIndex: (path: string) => void,
  setShowAddElementModal?: Dispatch<SetStateAction<boolean>>,
  handleAddChildren?: (
    type: string,
    mode: string,
    idToDelete?: number[]
  ) => void,
  pageCounter?: number,
  handleOpenPdf?: (index: string) => void,
  handleChangeVisibility?: (type: string, id: string) => void
) => {
  // if (
  //   formData !== null &&
  //   formData !== undefined &&
  //   (formData as any)["is_visible"] !== undefined &&
  //   (formData as any)["is_visible"] == false
  // ) {
  //   return;
  // }
  switch (type) {
    case "module":
      return (
        <ModuleSidebar
          setShowAddElementModal={setShowAddElementModal}
          formData={formData as ModuleFormData}
          accordionState={accordionState}
          elementIndex={index}
          toggleAccordion={toggleAccordion}
          isFirstChildren={1}
          handleAddChildren={handleAddChildren}
          handleOrderChange={handleOrderChange}
          handleChangeVisibility={handleChangeVisibility}
          pageCounter={pageCounter}
          handleOpenPdf={handleOpenPdf}
          key={index}
          canBeDeleted={pageCounter !== undefined ? true : false}
          canBeMoved={pageCounter !== undefined ? true : false}
          actualFather={
            isProduct
              ? "produit"
              : isProgramProduct
              ? "program_product"
              : "module"
          }
          canBeHide={isProgramProduct ? true : false}
          movementMaxLength={isProgramProduct ? 35 : 0}
          isEditable={isEditable}
          goToIndex={goToIndex}
        />
      );
    case "competence":
      return (
        <CompetenceSidebar
          setShowAddElementModal={setShowAddElementModal}
          formData={formData as CompetenceFormData}
          accordionState={accordionState}
          elementIndex={index}
          toggleAccordion={toggleAccordion}
          isFirstChildren={1}
          handleAddChildren={handleAddChildren}
          handleOrderChange={handleOrderChange}
          pageCounter={pageCounter}
          handleOpenPdf={handleOpenPdf}
          key={index}
          canBeDeleted={pageCounter !== undefined ? true : false}
          canBeMoved={pageCounter !== undefined ? true : false}
          actualFather={
            isProduct
              ? "produit"
              : isProgramProduct
              ? "program_product"
              : "competence"
          }
          canBeHide={isProgramProduct ? true : false}
          movementMaxLength={isProgramProduct ? 35 : 0}
          isEditable={isEditable}
          goToIndex={goToIndex}
        />
      );
    case "bloc":
      return (
        <BlocSidebar
          setShowAddElementModal={setShowAddElementModal}
          formData={formData as BlocFormData}
          accordionState={accordionState}
          elementIndex={index}
          toggleAccordion={toggleAccordion}
          isFirstChildren={1}
          handleAddChildren={handleAddChildren}
          handleOrderChange={handleOrderChange}
          pageCounter={pageCounter}
          key={index}
          handleOpenPdf={handleOpenPdf}
          canBeDeleted={pageCounter !== undefined ? true : false}
          canBeMoved={pageCounter !== undefined ? true : false}
          actualFather={
            isProduct
              ? "produit"
              : isProgramProduct
              ? "program_product"
              : "bloc"
          }
          canBeHide={isProgramProduct ? true : false}
          movementMaxLength={isProgramProduct ? 35 : 0}
          isEditable={isEditable}
          goToIndex={goToIndex}
        />
      );
    case "certification":
      return (
        <CertificationSidebar
          setShowAddElementModal={setShowAddElementModal}
          formData={formData as CertificationFormData}
          accordionState={accordionState}
          elementIndex={index}
          toggleAccordion={toggleAccordion}
          isFirstChildren={0}
          handleAddChildren={handleAddChildren}
          handleOrderChange={handleOrderChange}
          pageCounter={pageCounter}
          key={index}
          handleOpenPdf={handleOpenPdf}
          canBeDeleted={pageCounter !== undefined ? true : false}
          canBeMoved={pageCounter !== undefined ? true : false}
          actualFather={
            isProduct
              ? "produit"
              : isProgramProduct
              ? "program_product"
              : "certification"
          }
          canBeHide={isProgramProduct ? true : false}
          movementMaxLength={isProgramProduct ? 35 : 0}
          isEditable={isEditable}
          goToIndex={goToIndex}
        />
      );
    case "formation":
      return (
        <FormationSidebar
          setShowAddElementModal={setShowAddElementModal}
          formData={formData as FormationFormData}
          accordionState={accordionState}
          elementIndex={index + "formation_0"}
          toggleAccordion={toggleAccordion}
          isFirstChildren={0}
          handleAddChildren={handleAddChildren}
          handleOrderChange={handleOrderChange}
          pageCounter={pageCounter}
          key={index}
          handleOpenPdf={handleOpenPdf}
          canBeDeleted={pageCounter !== undefined ? true : false}
          canBeMoved={pageCounter !== undefined ? true : false}
          actualFather={
            isProduct
              ? "produit"
              : isProgramProduct
              ? "program_product"
              : "formation"
          }
          movementMaxLength={isProgramProduct ? 35 : 0}
          isEditable={isEditable}
          isProgramProduct={isProgramProduct}
          goToIndex={goToIndex}
        />
      );

    case "produit":
      return (
        <ProduitSidebar
          setShowAddElementModal={setShowAddElementModal}
          formData={formData as ProduitFormData}
          accordionState={accordionState}
          elementIndex={index + "produit_0"}
          toggleAccordion={toggleAccordion}
          isFirstChildren={0}
          handleAddChildren={handleAddChildren}
          handleOrderChange={handleOrderChange}
          pageCounter={pageCounter}
          key={index}
          handleOpenPdf={handleOpenPdf}
          canBeDeleted={pageCounter !== undefined ? true : false}
          canBeMoved={pageCounter !== undefined ? true : false}
          actualFather={isProgramProduct ? "program_product" : "produit"}
          movementMaxLength={isProgramProduct ? 35 : 0}
          isEditable={isEditable}
          isProgramProduct={isProgramProduct}
          goToIndex={goToIndex}
        />
      );
    case "fiche-commerciale":
      return (
        <KitSidebar
          formData={formData as KitFormData}
          accordionState={accordionState}
          elementIndex={index}
          toggleAccordion={toggleAccordion}
          isFirstChildren={isEditable ? 0 : 4}
          isEditable={isEditable}
          setShowAddElementModal={setShowAddElementModal}
          actualFather={
            type == "fiche-commerciale" ? "fiche-commerciale" : "programme"
          }
          handleOrderChange={handleOrderChange}
          goToIndex={goToIndex}
        />
      );
    // default:
    //   return null;
  }
};

export default function MultipleEditorSidebar({
  type,
  formData,
  startResizing,
  loading,
  handleAddChildren,
  setShowAddElementModal,
  isEditable,
  handleOrderChange,
  accordionState,
  toggleAccordion,
  childrensLoading,
  isProduct,
  isProgramProduct,
  goToIndex,
}: {
  type: string;
  formData:
    | ModuleFormData
    | CompetenceFormData
    | BlocFormData
    | CertificationFormData
    | ProduitFormData;
  startResizing: MouseEventHandler<HTMLDivElement>;
  loading: boolean;
  childrensLoading?: boolean;
  handleAddChildren?: (
    type: string,
    mode: string,
    idToDelete?: number[]
  ) => void;
  setShowAddElementModal: Dispatch<SetStateAction<boolean>>;
  isEditable: boolean;
  handleOrderChange: (id: number, positif: boolean) => void;
  accordionState: string[];
  toggleAccordion: (path: string) => void;
  isProduct: boolean;
  isProgramProduct: boolean;
  goToIndex: (path: string) => void;
}) {
  return (
    <div className="bg-uimm-blue-2 pr-4 sticky h-[calc(100vh-80px)] font-semibold overflow-y-scroll overflow-x-hidden hide-sidebar py-4 px-4 top-[50px]">
      {/* <SidebarEditorModal
        isOpen={isOpenModalEditorSidebar}
        setIsOpen={setIsOpenModalEditorSidebar}
        id={idEditorModal}
        type={typeEditorModal}
      ></SidebarEditorModal> */}
      <div className="relative w-full h-full ">
        <div
          id="resize-handle"
          className="absolute top-0 -right-5 bottom-0 w-3 cursor-ew-resize bg-transparent"
          onMouseDown={startResizing}
        ></div>
        {!loading ? (
          <div className="grid text-white">
            {renderContentSidebar(
              type,
              formData,
              isEditable,
              handleOrderChange,
              accordionState,
              toggleAccordion,
              "",
              isProduct,
              isProgramProduct,
              goToIndex,
              setShowAddElementModal,
              handleAddChildren
            )}
          </div>
        ) : (
          <div className="grid space-y-4">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="flex flex-row items-center w-full bg-gray-400 z-0 animate-pulse text-uimm-gray-3 h-8 px-2 py-1.5 rounded-lg"
              ></div>
            ))}
          </div>
        )}
        {childrensLoading ? (
          <CustomSimpleLoader className="w-3 h-3 fill-uimm-blue-1 text-white text-center mx-auto mt-2" />
        ) : null}
      </div>
    </div>
  );
}
