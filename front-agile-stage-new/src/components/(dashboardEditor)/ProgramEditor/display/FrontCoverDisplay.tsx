"use client";
import {
  ChangeEventHandler,
  Dispatch,
  MouseEvent,
  SetStateAction,
  useState,
} from "react";

import ModifContentAlert from "@/components/(dashboard)/Modal/ModifContentAlert";
import InputModal from "@/components/(dashboard)/Modal/inputType/InputModal";
import MultiCheck from "@/components/(dashboard)/Modal/inputType/MultiCheck";
import {
  CompetenceFormData,
  ModuleFormData,
} from "@/components/(dashboard)/Modal/formsModal";
import ChildrenLoader from "@/components/(dashboard)/Modal/Create/Loader/ChildrenLoader";
import SelectModal from "@/components/(dashboard)/Modal/inputType/selectModal";
import ElementsDisplayerHeader from "../../DisplayerType.tsx/DisplayerComponents/ElementsDisplayerHeader";
import { EditorProgrammeFormData, FrontCover } from "../ProgramTypes";
import FileDisplayerHeader from "../../DisplayerType.tsx/DisplayerComponents/FileDisplayerHeader";

export default function FrontCoverDisplay({
  toggleAccordion,
  formData,
  handleChange,
  accordionState,
  indexFrontCover,
  isEditable,
  handleOrderChange,
  handleChangeVisibility,
  handleOpenPdf,
}: {
  toggleAccordion: Function;
  formData: FrontCover;
  handleChange: ChangeEventHandler<HTMLInputElement>;
  accordionState: string[];
  indexFrontCover: string;
  isEditable: boolean;

  handleOrderChange?: (id: number, positif: boolean) => void;
  handleChangeVisibility: (type: string, id: string) => void;
  handleOpenPdf?: (index: string) => void;
}) {
  return (
    <div
      id={indexFrontCover}
      className={`${
        !formData.is_visible ? "opacity-50" : ""
      } border border-uimm-gray-1 transition-all w-full bg-uimm-white text-black rounded-md list-none px-2 py-1`}
    >
      <FileDisplayerHeader
        index={indexFrontCover}
        toggleAccordion={toggleAccordion}
        accordionState={accordionState}
        handleChange={handleChange}
        type="file"
        formData={formData}
        handleOrderChange={handleOrderChange}
        handleChangeVisibility={isEditable ? handleChangeVisibility : undefined}
        handleOpenPdf={handleOpenPdf}
        canBeMoved={isEditable ? true : false}
        canBeDeleted={false}
        canBeHide={isEditable ? true : false}
        movementMaxLength={3}
      />
      <div
        className={`px-2 transition-all linear ${
          accordionState.includes(indexFrontCover) && formData.is_visible
            ? "max-h-[10000px]"
            : " max-h-6"
        }`}
      >
        <div
          className={`space-y-4 pb-4 transition-all ${
            accordionState.includes(indexFrontCover) && formData.is_visible
              ? "opacity-100 block"
              : "opacity-0 hidden"
          }`}
        >
          <InputModal
            name={`titled`}
            value={formData.json[`titled`]}
            formData={formData}
            required={false}
            label={"Intitulé"}
            handleChange={handleChange}
            type="text"
            isEditable={isEditable}
          />
          <div className="flex flex-row space-x-4 mt-2 w-full">
            <InputModal
              name={`program_name_pdf`}
              value={formData.json[`program_name_pdf`]}
              formData={formData}
              required={true}
              label={"Nom du pdf"}
              handleChange={handleChange}
              type="text"
              isEditable={isEditable}
            />
          </div>
          <InputModal
            name={`contact`}
            value={formData.json[`contact`]}
            formData={formData}
            required={true}
            label={"Votre contact"}
            handleChange={handleChange}
            type="text"
            isEditable={isEditable}
          />
          <InputModal
            name={`phone`}
            value={formData.json[`phone`]}
            formData={formData}
            required={false}
            label={"Téléphone"}
            handleChange={handleChange}
            type="text"
            isEditable={isEditable}
          />
          <InputModal
            name={`mail`}
            value={formData.json["mail"]}
            formData={formData}
            required={true}
            label={"Email"}
            handleChange={handleChange}
            type="url"
            isEditable={isEditable}
          />
        </div>
      </div>
    </div>
  );
}
