import React, {
  useState,
  useEffect,
  ChangeEventHandler,
  Dispatch,
  SetStateAction,
} from "react";
import { HelpIcon } from "../../../public/icons/HelpIcon";
import ModuleDisplay from "./DisplayerType.tsx/ModuleDisplay";
import CompetenceDisplay from "./DisplayerType.tsx/CompetenceDisplay";
import BlocDisplay from "./DisplayerType.tsx/BlocDisplay";
import CertificationDisplay from "./DisplayerType.tsx/CertificationDisplay";
import ProduitDisplay from "./DisplayerType.tsx/ProduitDisplay";

import {
  BlocFormData,
  CertificationFormData,
  CompetenceFormData,
  DurationChapter,
  FormationFormData,
  KitFormData,
  ModuleFormData,
  ProduitFormData,
} from "../(dashboard)/Modal/formsModal";
import { findDurationByType } from "./ProgramEditor/functions/BuildDurationForm";
import { findTypeByChildren } from "@/utils/findTypeByChildren";
import KitDisplay from "./DisplayerType.tsx/KitDisplay";
import FormationDisplay from "../(dashboard)/Formation/Edit/FormationDisplay";

export const renderInfoIcon = (name: string) => {
  const fieldsWithoutInfoIcon = ["titre", "domaine"];

  if (!fieldsWithoutInfoIcon.includes(name)) {
    return <HelpIcon className="w-4 h-4 ml-2 text-uimm-gray-2" />;
  }
  return null;
};
export default function MultipleEditorDisplayer({
  tab,
  formData,
  handleChange,
  loading,
  setIsOpenAddElementModal,
  childrensLoading,
  handleAddChildren,
  handleOrderChange,
  accordionState,
  toggleAccordion,
  isEditable,
  setBlockRequest,
  imageSrc,
  setImageSrc,
}: {
  tab: string;
  formData:
    | ModuleFormData
    | CompetenceFormData
    | BlocFormData
    | CertificationFormData
    | ProduitFormData
    | KitFormData
    | FormationFormData;
  handleChange: ChangeEventHandler<
    HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
  >;
  loading: boolean;
  setIsOpenAddElementModal?: Dispatch<SetStateAction<boolean>>;
  childrensLoading?: boolean;
  handleAddChildren?: (
    type: string,
    mode: string,
    idToDelete?: number[]
  ) => void;
  handleOrderChange: (id: number, positif: boolean) => void;
  accordionState: string[];
  toggleAccordion: Function;
  isEditable: boolean;
  setBlockRequest: Dispatch<SetStateAction<boolean>>;
  imageSrc: { index: string; file: File }[];
  setImageSrc?: Dispatch<SetStateAction<{ index: string; file: File }[]>>;
}) {
  const [durationFormData, setDurationFormData] = useState<
    DurationChapter<any> | undefined
  >(undefined);
  // useEffect(() => {
  //   if (formData["id"] !== 0 && formData["title"] !== "") {
  //     const duration = findDurationByType(
  //       formData as any,
  //       findTypeByChildren(formData, false),
  //       0
  //     )[0];
  //     setDurationFormData(duration);
  //   }
  // }, [formData]);
  if (loading) {
    return (
      <div className="bg-uimm-blue-2 min-h-[120vh] hide-sidebar py-4 pr-4 top-20 text-uimm-fond overflow-y-scroll overflow-x-hidden">
        <div className="grid ">
          <div className="flex flex-row items-center w-full bg-gray-400 z-0 animate-pulse text-uimm-gray-3 h-auto pb-8 px-2 py-1.5 rounded-lg">
            <div className="grid w-full items-start mb-auto gap-4 mt-4 px-2">
              {Array.from({ length: 8 }).map((_, index) => (
                <div key={index}>
                  {Number.isInteger(index / 3) && index !== 0 ? (
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-row items-center w-full bg-gray-200 z-0 animate-pulse text-uimm-gray-3 h-9 px-2 py-1.5 rounded-lg"></div>
                      <div className="flex flex-row items-center w-full bg-gray-200 z-0 animate-pulse text-uimm-gray-3 h-9 px-2 py-1.5 rounded-lg"></div>
                    </div>
                  ) : (
                    <div className="flex flex-row items-center w-full bg-gray-200 z-0 animate-pulse text-uimm-gray-3 h-9 px-2 py-1.5 rounded-lg"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-uimm-blue-2 min-h-[120vh] hide-sidebar py-4 pr-4 top-20 text-uimm-fond overflow-y-scroll overflow-x-hidden">
      {tab === "module" ? (
        <ModuleDisplay
          showValue={true}
          setBlockRequest={setBlockRequest}
          toggleAccordion={toggleAccordion}
          formData={formData as ModuleFormData}
          durationFormData={durationFormData as any}
          handleChange={handleChange}
          accordionState={accordionState}
          elementIndex={"module"}
          isEditable={isEditable}
          handleOrderChange={handleOrderChange}
          actualFather="module"
          canBeDeleted={false}
          canBeMoved={false}
        />
      ) : tab === "competence" ? (
        <CompetenceDisplay
          showValue={true}
          toggleAccordion={toggleAccordion}
          formData={formData as CompetenceFormData}
          durationFormData={durationFormData as any}
          handleChange={handleChange}
          accordionState={accordionState}
          elementIndex={"competence"}
          isEditable={isEditable}
          setIsOpenAddElementModal={setIsOpenAddElementModal}
          childrensLoading={childrensLoading}
          handleAddChildren={handleAddChildren}
          handleOrderChange={handleOrderChange}
          actualFather="competence"
          canBeDeleted={false}
          canBeMoved={false}
        />
      ) : tab === "bloc" ? (
        <BlocDisplay
          showValue={true}
          toggleAccordion={toggleAccordion}
          formData={formData as BlocFormData}
          durationFormData={durationFormData as any}
          handleChange={handleChange}
          accordionState={accordionState}
          elementIndex={"bloc"}
          isEditable={isEditable}
          setIsOpenAddElementModal={setIsOpenAddElementModal}
          childrensLoading={childrensLoading}
          handleAddChildren={handleAddChildren}
          handleOrderChange={handleOrderChange}
          actualFather="bloc"
          canBeDeleted={false}
          canBeMoved={false}
        />
      ) : tab === "certification" ? (
        <CertificationDisplay
          showValue={true}
          toggleAccordion={toggleAccordion}
          formData={formData as CertificationFormData}
          durationFormData={durationFormData as any}
          handleChange={handleChange}
          accordionState={accordionState}
          elementIndex={"certification"}
          isEditable={isEditable}
          setIsOpenAddElementModal={setIsOpenAddElementModal}
          childrensLoading={childrensLoading}
          handleAddChildren={handleAddChildren}
          handleOrderChange={handleOrderChange}
          actualFather="certification"
          canBeDeleted={false}
          canBeMoved={false}
        />
      ) : tab === "produit" ? (
        <>
          <ProduitDisplay
            showValue={true}
            toggleAccordion={toggleAccordion}
            formData={formData as ProduitFormData}
            handleChange={handleChange}
            accordionState={accordionState}
            indexProduit={"produit_0"}
            isEditable={
              (formData as ProduitFormData).status !== "publie"
                ? isEditable
                : false
            }
            setBlockRequest={setBlockRequest}
            isProgramProduct={false}
            isSimilarProduct={false}
          />
        </>
      ) : tab === "formation" ? (
        <>
          <FormationDisplay
            showValue={true}
            toggleAccordion={toggleAccordion}
            formData={formData as FormationFormData}
            handleChange={handleChange}
            accordionState={accordionState}
            indexProduit={"formation_0"}
            isEditable={
              (formData as FormationFormData).status !== "valide"
                ? isEditable
                : false
            }
            setBlockRequest={setBlockRequest}
          />
        </>
      ) : tab === "fiche-commerciale" ? (
        <KitDisplay
          showValue={true}
          toggleAccordion={toggleAccordion}
          formData={formData as KitFormData}
          handleChange={handleChange as any}
          accordionState={accordionState}
          elementIndex={0 as any}
          isEditable={isEditable}
          setBlockRequest={setBlockRequest}
          handleAddChildren={handleAddChildren}
          imageSrc={imageSrc}
          handleOrderChange={handleOrderChange}
          setImageSrc={setImageSrc}
        />
      ) : tab === "fiche-contractuelle" ? (
        <KitDisplay
          showValue={true}
          toggleAccordion={toggleAccordion}
          formData={formData as KitFormData}
          handleChange={handleChange as any}
          accordionState={accordionState}
          elementIndex={0 as any}
          isEditable={isEditable}
          setBlockRequest={setBlockRequest}
          handleAddChildren={handleAddChildren}
          imageSrc={imageSrc}
          handleOrderChange={handleOrderChange}
          setImageSrc={setImageSrc}
        />
      ) : null}
    </div>
  );
}
