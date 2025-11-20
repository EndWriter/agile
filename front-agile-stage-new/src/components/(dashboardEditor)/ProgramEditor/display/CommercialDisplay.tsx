"use client";
import PageInputs from "@/components/(dashboard)/Modal/Create/PageSelector.tsx/PageInputs";
import InputModal from "@/components/(dashboard)/Modal/inputType/InputModal";
import {
  formModalKit,
  PageChapterType,
} from "@/components/(dashboard)/TableKitCommercial/interfaceKit";
import { DisplayProps } from "@/interfaces/DisplayInterface";
import {
  ChangeEvent,
  ChangeEventHandler,
  Dispatch,
  SetStateAction,
  useEffect,
  useState,
} from "react";
import ElementsDisplayerHeader from "../../DisplayerType.tsx/DisplayerComponents/ElementsDisplayerHeader";
import SelectModal from "@/components/(dashboard)/Modal/inputType/selectModal";
import MultiCheck from "@/components/(dashboard)/Modal/inputType/MultiCheck";
import { Commercial } from "../ProgramTypes";
import FileDisplayerHeader from "../../DisplayerType.tsx/DisplayerComponents/FileDisplayerHeader";

export default function CommercialDisplay({
  toggleAccordion,
  formData,
  handleChange,
  accordionState,
  elementIndex,
  isEditable,
  handleAddChildren,
  handleOrderChange,
  handleChangeVisibility,
  movementMaxLength,
  canBeDeleted,
  canBeMoved,
  canBeHide,
  imageSrc,
  setImageSrc,
  setBlockRequest,
  handleOpenPdf,
  programIndex,
}: {
  toggleAccordion: Function;
  formData: Commercial;
  handleChange: (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
    id?: string
  ) => void;
  accordionState: string[];
  elementIndex: string;
  isEditable: boolean;
  handleAddChildren?: (
    type: string,
    mode: string,
    idToDelete?: number[]
  ) => void;
  handleOrderChange?: (id: number, positif: boolean) => void;

  handleChangeVisibility?: (type: string, id: string) => void;
  canBeMoved?: boolean;
  movementMaxLength?: number;
  canBeDeleted?: boolean;
  canBeHide?: boolean;
  setBlockRequest?: Dispatch<SetStateAction<boolean>>;
  showValue: boolean;
  imageSrc?: { index: string; file: File }[];
  setImageSrc?: Dispatch<SetStateAction<{ index: string; file: File }[]>>;
  handleOpenPdf?: (index: string, id: string) => void;
  programIndex: string;
}) {
  if (typeof formData.json == "string") {
    formData.json = JSON.parse(formData.json);
  }
  const pages = formData.json as (
    | PageChapterType<"Free page 1">
    | PageChapterType<"Free page 2">
    | PageChapterType<"Free page 3">
    | PageChapterType<"Free page 4">
  )[];
  return (
    <>
      <div
        id={`${programIndex}`}
        className={`
              ${formData.is_visible ? "" : "!opacity-50 "}
              border border-uimm-gray-1 transition-all w-auto max-w-[100%] bg-uimm-white text-black rounded-md list-none px-2 py-1 ${
                formData.is_visible ? null : "opacity-50"
              }`}
      >
        <FileDisplayerHeader
          index={programIndex as any}
          toggleAccordion={toggleAccordion}
          accordionState={accordionState}
          handleChange={handleChange}
          type="fiche_commerciale"
          formData={formData}
          // handleOpenEditModal={handleOpenEditModal}
          handleAddChildren={handleAddChildren}
          handleOrderChange={handleOrderChange}
          handleChangeVisibility={handleChangeVisibility}
          // handleOpenPdf={handleOpenPdf} // A décommenter une fois qu'une solution pour la visualisation a été trouver
          movementMaxLength={movementMaxLength}
          canBeDeleted={isEditable || canBeDeleted}
          canBeMoved={isEditable || canBeMoved}
          canBeHide={isEditable || canBeHide}
        />
        <div
          className={`px-2 transition-all linear  ${
            accordionState.includes(programIndex as string) &&
            formData.is_visible
              ? "max-h-[10000px]"
              : " max-h-6"
          }`}
        >
          <div
            className={`space-y-4 pb-4 transition-all ${
              accordionState.includes(programIndex as string) &&
              formData.is_visible
                ? "opacity-100 block"
                : "opacity-0 hidden"
            }`}
          >
            <div className="grid space-y-2 mt-2">
              {pages !== undefined && pages !== null && pages.length > 0 ? (
                pages.map((page: PageChapterType<any>, index: number) => (
                  <PageInputs
                    index={index + (elementIndex as any) + 2}
                    formData={page}
                    pageIndex={index}
                    setBlockRequest={setBlockRequest as any}
                    imageSrc={imageSrc as { index: string; file: File }[]}
                    setImageSrc={
                      setImageSrc as Dispatch<
                        SetStateAction<{ index: string; file: File }[]>
                      >
                    }
                    toggleAccordion={toggleAccordion}
                    handleChange={handleChange as any}
                    accordionState={accordionState}
                    handleAddChildren={handleAddChildren}
                    handleOrderChange={handleOrderChange}
                    movementMaxLength={pages.length}
                    type={page.type}
                    isEditable={false}
                    key={index}
                  />
                ))
              ) : (
                <p>Une erreur est survenue</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
