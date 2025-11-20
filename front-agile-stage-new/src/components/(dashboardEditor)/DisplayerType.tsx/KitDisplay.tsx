"use client";
import {
  ChangeEventHandler,
  Dispatch,
  SetStateAction,
  useEffect,
  useState,
} from "react";
import InputModal from "@/components/(dashboard)/Modal/inputType/InputModal";
import PageInputs from "@/components/(dashboard)/Modal/Create/PageSelector.tsx/PageInputs";
import { KitFormData } from "@/components/(dashboard)/Modal/formsModal";
import { DisplayProps } from "@/interfaces/DisplayInterface";
import {
  PageChapterType,
  PageChapterType1,
  PageChapterType2,
  PageChapterType3,
  PageChapterType4
} from "@/components/(dashboard)/TableKitCommercial/interfaceKit";
import PageSelector from "@/components/(dashboard)/Modal/Create/PageSelector.tsx/PageSelector";

export default function KitDisplay({
  toggleAccordion,
  formData,
  handleChange,
  accordionState,
  elementIndex,
  isEditable,
  handleAddChildren,
  setIsOpenAddElementModal,
  childrensLoading,
  handleOrderChange,
  durationFormData,
  handleChangeDurationForm,
  mode,
  handleChangeVisibility,
  movementMaxLength,
  canBeDeleted,
  canBeMoved,
  actualFather,
  canBeHide,
  imageSrc,
  setImageSrc,
  setBlockRequest,
}: DisplayProps) {
  useEffect(() => {
    handleChange({ target: { name: "files", value: imageSrc as any } } as any);
  }, [imageSrc]);
  return (
    <>
      <div
        className={`border border-uimm-gray-1 transition-all mb-6 w-full bg-uimm-white text-black rounded-md list-none px-2 py-1`}
      >
        <div className="p-2">
          <InputModal
            name={`title`}
            value={formData.title}
            formData={formData}
            required={false}
            label={"Nom du document"}
            handleChange={handleChange}
            type="text"
            isEditable={isEditable}
          />
        </div>
      </div>
      <div className="grid space-y-2">
        {formData.pages.length > 0 ? (
          formData.pages.map((page: PageChapterType<any>, index: number) => (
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
              movementMaxLength={formData.pages.length}
              type={page.type}
              isEditable={isEditable}
              key={index}
            />
          ))
        ) : (
          <p>Une erreur est survenue</p>
        )}
      </div>
    </>
  );
}
