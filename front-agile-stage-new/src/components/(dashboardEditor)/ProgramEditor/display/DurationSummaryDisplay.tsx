import { ChangeEventHandler, useState } from "react";
import { Folder } from "../../../../../public/icons/editor/Folder";
import { IoIosArrowDown } from "react-icons/io";
import { File } from "../../../../../public/icons/editor/File";
import Image from "next/image";
import { DurationFormData } from "@/components/(dashboard)/Modal/formsModal";
import ElementsDisplayerHeader from "../../DisplayerType.tsx/DisplayerComponents/ElementsDisplayerHeader";
import { DurationSummary } from "../ProgramTypes";
import { getTypeIcon } from "@/utils/iconsFunctions";
import { findTypeOf } from "@/utils/typeHandler/findTypeOf";
import DisplayDurationForm from "../functions/DisplayDurationForm";
import FileDisplayerHeader from "../../DisplayerType.tsx/DisplayerComponents/FileDisplayerHeader";

const DurationSummaryDisplay = ({
  formData,
  durationFormData,
  toggleAccordion,
  handleChange,
  handleChangeDurationForm,
  accordionState,
  indexDurationSummary,
  isEditable,
  handleOrderChange,
  handleChangeVisibility,
  handleOpenPdf,
}: {
  formData: DurationSummary;
  durationFormData: DurationFormData;
  toggleAccordion: Function;
  handleChange: ChangeEventHandler<HTMLInputElement>;
  handleChangeDurationForm: ChangeEventHandler<HTMLInputElement>;
  accordionState: string[];
  indexDurationSummary: string;
  isEditable: boolean;
  handleOrderChange?: (id: number, positif: boolean) => void;
  handleChangeVisibility: (type: string, id: string) => void;
  handleOpenPdf?: (index: string) => void;
}) => {
  return (
    <div
      id={indexDurationSummary}
      className={`${
        !formData.is_visible ? "opacity-50" : ""
      }  border border-uimm-gray-1 transition-all w-full font-semibold bg-uimm-white text-black rounded-md list-none px-2 py-1`}
    >
      <FileDisplayerHeader
        index={indexDurationSummary}
        toggleAccordion={toggleAccordion}
        accordionState={accordionState}
        handleChange={handleChange}
        type="file"
        formData={formData}
        handleOrderChange={handleOrderChange}
        handleChangeVisibility={handleChangeVisibility}
        handleOpenPdf={handleOpenPdf}
        canBeMoved={isEditable ? true : false}
        canBeHide={isEditable ? true : false}
        canBeDeleted={false}
        movementMaxLength={3}
      />
      <div
        className={`px-2 transition-all linear ${
          accordionState.includes(indexDurationSummary) && formData.is_visible
            ? "max-h-[10000px]"
            : " max-h-6"
        }`}
      >
        <div
          className={`space-y-4 pb-4 transition-all ${
            accordionState.includes(indexDurationSummary) && formData.is_visible
              ? "opacity-100 block"
              : "opacity-0 hidden"
          }`}
        >
          <div className="flex flex-row gap-4 mt-4 flex-nowrap max-w-auto">
            <p className="text-nowrap  ">Total des durées</p>
            <p className="overflow-hidden text-gray-300">
              .............................................................................................................................................................................................................................................................................................................
            </p>
            <p className="text-nowrap font-semibold">
              {durationFormData.value} heures
            </p>
          </div>
          <div className=" bg-uimm-gray-2 h-[1px] w-full mt-2 "></div>

          {durationFormData.sections.map((section, sectionIndex) => (
            <div key={sectionIndex} className="flex flex-col gap-3 xl:gap-3">
              <p className="mb-2">{section.name}</p>
              {section.chapters.length > 0 &&
                section.chapters.map((chapter, chapterIndex) => {
                  if (chapter !== undefined) {
                    return (
                      <DisplayDurationForm
                        chapter={chapter}
                        type={chapter.type}
                        index={
                          "section_" + sectionIndex + "_chapter_" + chapterIndex
                        }
                        key={sectionIndex + chapterIndex}
                        handleChangeDurationForm={handleChangeDurationForm}
                        isEditable={isEditable}
                      />
                    );
                  }
                })}
              <div className=" bg-uimm-gray-2 h-[1px] w-full  "></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DurationSummaryDisplay;
