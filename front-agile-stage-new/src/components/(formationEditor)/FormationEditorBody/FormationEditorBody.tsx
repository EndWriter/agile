"use client";
MultipleEditorSidebar;
import MultipleEditorSidebar from "@/components/(dashboardEditor)/MultipleEditorSidebar";
import MultipleEditorDisplayer from "@/components/(dashboardEditor)/MultipleEditorDisplayer";
import {
  ChangeEventHandler,
  Dispatch,
  MouseEvent,
  SetStateAction,
  useRef,
  useState,
} from "react";

import {
  BlocFormData,
  CertificationFormData,
  CompetenceFormData,
  DurationFormData,
  ModuleFormData,
  ProduitFormData,
} from "@/components/(dashboard)/Modal/formsModal";
import { findTypeOf } from "@/utils/typeHandler/findTypeOf";
import {
  EditorProgrammeFormData,
  isEditorProgrammeFormData,
} from "@/components/(dashboardEditor)/ProgramEditor/ProgramTypes";
import ProgramEditorBody from "@/components/(dashboardEditor)/ProgramEditor/ProgramEditorBody";
import { openAndGoToTarget } from "@/utils/accordion/openAndGoToTarget";

export default function FormationEditorBody({
  type,
  tab,
  durationFormData,
  setDurationFormData,
  formData,
  handleChange,
  loading,
  setIsOpenAddElementModal,
  childrensLoading,
  handleAddChildren,
  setShowAddElementModal,
  handleOrderChange,
  isEditable,
  setBlockRequest,
  imageSrc,
  setImageSrc,
}: {
  type: string;
  durationFormData: DurationFormData;
  setDurationFormData: Dispatch<SetStateAction<DurationFormData>>;
  tab: string;
  formData:
    | ModuleFormData
    | CompetenceFormData
    | BlocFormData
    | CertificationFormData
    | ProduitFormData
    | EditorProgrammeFormData;
  handleChange: ChangeEventHandler<HTMLInputElement>;
  loading: boolean;
  setIsOpenAddElementModal?: Dispatch<SetStateAction<boolean>>;
  childrensLoading?: boolean;
  handleAddChildren?: (
    type: string,
    mode: string,
    idToDelete?: number[]
  ) => void;
  setShowAddElementModal: Dispatch<SetStateAction<boolean>>;
  handleOrderChange: (id: number, positif: boolean) => void;
  isEditable: boolean;
  setBlockRequest: Dispatch<SetStateAction<boolean>>;
  imageSrc: { index: string; file: File }[];
  setImageSrc?: Dispatch<SetStateAction<{ index: string; file: File }[]>>;
}) {
  const [gridPercentage, setGridPercentage] = useState(18);
  const [accordionState, setAccordionState] = useState<string[]>([
    "section_0",
    "section_1",
    "section_2",
    "section_3",
    "section_4",
    "section_5",
    "formation_0",
    "produit_0",
    "module",
    "competence",
    "bloc",
    "certification",
  ]);

  const toggleAccordion = (path: string) => {
    setAccordionState(
      (prevOpenItems) =>
        prevOpenItems.includes(path)
          ? [...prevOpenItems.filter((itemPath) => itemPath !== path)] // Close item
          : [...prevOpenItems, path] // Open item
    );
  };
  const gridRef = useRef<HTMLDivElement | null>(null);

  // Function to handle the click and the redirection to one element
  const goToIndex = (index: string) => {
    openAndGoToTarget(setAccordionState, accordionState, index);
  };

  // Function to handle the resize of the sidebar
  const startResizing = (e: MouseEvent<HTMLDivElement>) => {
    if (typeof window === "undefined" || !gridRef.current) return;
    const startX = e.clientX;
    const gridWidth = gridRef.current.offsetWidth;

    const resize = (moveEvent: MouseEvent) => {
      const deltaX = moveEvent.clientX - startX;
      const deltaPercentage = (deltaX / gridWidth) * 100;
      const newPercentage = gridPercentage + deltaPercentage;

      // blocked between 18% and 80%
      if (newPercentage >= 18 && newPercentage <= 80) {
        setGridPercentage(newPercentage);
      } else if (newPercentage < 18) {
        setGridPercentage(18);
      } else if (newPercentage > 80) {
        setGridPercentage(80);
      }
    };

    const stopResizing = () => {
      window.removeEventListener("mousemove", resize as any);
      window.removeEventListener("mouseup", stopResizing);
    };

    window.addEventListener("mousemove", resize as any);
    window.addEventListener("mouseup", stopResizing);
  };

  return (
    <div
      ref={gridRef}
      className="grid pt-10 bg-uimm-blue-2"
      style={{
        gridTemplateColumns: `${gridPercentage}%  ${100 - gridPercentage}%`,
      }}
    >
      {type !== "programme" && !isEditorProgrammeFormData(formData) ? (
        <>
          <MultipleEditorSidebar
            formData={formData}
            type={tab}
            startResizing={startResizing}
            loading={loading}
            childrensLoading={childrensLoading}
            handleAddChildren={handleAddChildren}
            setShowAddElementModal={setShowAddElementModal}
            isEditable={type !== "produit" ? isEditable : false}
            handleOrderChange={handleOrderChange}
            accordionState={accordionState}
            toggleAccordion={toggleAccordion}
            isProduct={tab == "produit" ? true : false}
            isProgramProduct={false}
            goToIndex={goToIndex}
          />

          <MultipleEditorDisplayer
            tab={tab}
            formData={formData}
            handleChange={handleChange}
            loading={loading}
            setIsOpenAddElementModal={setIsOpenAddElementModal}
            childrensLoading={childrensLoading}
            handleAddChildren={handleAddChildren}
            handleOrderChange={handleOrderChange}
            accordionState={accordionState}
            toggleAccordion={toggleAccordion}
            isEditable={isEditable}
            setBlockRequest={setBlockRequest}
            imageSrc={imageSrc}
            setImageSrc={setImageSrc}
          />
        </>
      ) : (
        <ProgramEditorBody
          formData={formData as EditorProgrammeFormData}
          durationFormData={durationFormData}
          setDurationFormData={setDurationFormData}
          startResizing={startResizing}
          toggleAccordion={toggleAccordion}
          accordionState={accordionState}
          handleChange={handleChange}
          handleOrderChange={handleOrderChange}
          isEditable={isEditable}
          imageSrc={imageSrc}
          setImageSrc={setImageSrc}
          goToIndex={goToIndex}
        />
      )}
    </div>
  );
}
