import { ChangeEventHandler, Dispatch, SetStateAction, useState } from "react";
import { Folder } from "../../../../../public/icons/editor/Folder";
import { IoIosArrowDown } from "react-icons/io";
import { File } from "../../../../../public/icons/editor/File";
import Image from "next/image";
import { DurationFormData } from "@/components/(dashboard)/Modal/formsModal";
import ElementsDisplayerHeader from "../../DisplayerType.tsx/DisplayerComponents/ElementsDisplayerHeader";
import { DurationSummary, Stage } from "../ProgramTypes";
import { getTypeIcon } from "@/utils/iconsFunctions";
import { findTypeOf } from "@/utils/typeHandler/findTypeOf";
import DisplayDurationForm from "../functions/DisplayDurationForm";
import InputModal from "@/components/(dashboard)/Modal/inputType/InputModal";
import ProductTextareaModal from "@/components/(dashboard)/Modal/inputType/ProductTextareaModal";

const StageDisplay = ({
  toggleAccordion,
  formData,
  handleChange,
  accordionState,
  isEditable,
  setBlockRequest,
  handleAddChildren,
  handleOrderChange,
  movementMaxLength,
  programIndex,
  handleChangeVisibility,
  isVisible,
  canBeDeleted,
  canBeHide,
  canBeMoved,
  handleOpenPdf,
  handleChangeDurationForm,
  durationFormData,
}: {
  toggleAccordion: Function;
  formData: Stage;
  handleChange: (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
    id?: number
  ) => void;
  accordionState: string[];
  setBlockRequest: Dispatch<SetStateAction<boolean>>;
  isEditable: boolean;
  canBeDeleted?: boolean;
  canBeMoved?: boolean;
  canBeHide?: boolean;
  handleAddChildren?: (
    type: string,
    mode: string,
    idToDelete?: number[]
  ) => void;
  handleOrderChange?: (id: number, positif: boolean) => void;
  movementMaxLength: number;
  programIndex: string;
  handleChangeVisibility?: (type: string, id: string) => void;
  isVisible?: boolean;
  handleOpenPdf?: (index: string, id: string) => void;
  handleChangeDurationForm: ChangeEventHandler<HTMLInputElement>;
  durationFormData: DurationFormData["sections"][4]["chapters"][0];
}) => {
  let data = formData.json;
  if (typeof formData.json === "string") {
    data = JSON.parse(formData.json);
  }
  return (
    <div
      id={programIndex}
      className={`${
        !formData.is_visible ? "opacity-50" : ""
      }  border border-uimm-gray-1 transition-all w-full font-semibold bg-uimm-white text-uimm-gray-1 rounded-md list-none px-2 py-1`}
    >
      <ElementsDisplayerHeader
        index={programIndex}
        toggleAccordion={toggleAccordion}
        accordionState={accordionState}
        handleChange={handleChange}
        type="stage"
        formData={formData}
        handleAddChildren={handleAddChildren}
        handleOrderChange={handleOrderChange}
        handleChangeVisibility={handleChangeVisibility}
        handleOpenPdf={handleOpenPdf}
        durationFormData={durationFormData as any}
        canBeMoved={isEditable ? true : false}
        canBeHide={isEditable ? true : false}
        canBeDeleted={isEditable ? true : false}
        movementMaxLength={movementMaxLength}
      />
      <div
        className={`px-2 transition-all linear ${
          accordionState.includes(programIndex) && formData.is_visible
            ? "max-h-[10000px]"
            : " max-h-6"
        }`}
      >
        <div
          className={`space-y-4 pb-4 transition-all ${
            accordionState.includes(programIndex) && formData.is_visible
              ? "opacity-100 block"
              : "opacity-0 hidden"
          }`}
        >
          <InputModal
            showValue={true}
            name={`title`}
            value={data[`title`]}
            formData={formData}
            required={isEditable}
            label={"Titre"}
            handleChange={(e) => handleChange(e, programIndex as any)}
            type="text"
            isEditable={isEditable}
          />
          <div className="flex flex-row gap-4 w-full">
            <InputModal
              showValue={true}
              name={`hours_duration`}
              value={
                durationFormData !== undefined ? durationFormData.value : 0
              }
              formData={formData}
              required={false}
              label={"Durée en heures"}
              handleChange={(e) => handleChange(e, programIndex as any)}
              type="number"
              isEditable={false}
            />
            <InputModal
              showValue={true}
              name={`half_day_duration`}
              value={
                durationFormData !== undefined
                  ? durationFormData.value / 3.5
                  : 0
              }
              formData={formData}
              required={false}
              label={"Durée en demi journées"}
              handleChange={(e) =>
                handleChangeDurationForm({
                  target: { name: programIndex, value: e.target.value },
                } as any)
              }
              type="number"
              isEditable={true}
              step={0.5}
            />
          </div>
          <InputModal
            showValue={true}
            name={`rythme`}
            value={data[`rythme`]}
            formData={formData}
            required={isEditable}
            label={"Période et rythme"}
            handleChange={(e) => handleChange(e, programIndex as any)}
            type="text"
            isEditable={isEditable}
          />
          <ProductTextareaModal
            name={`description`}
            value={data[`description`]}
            formData={formData}
            required={false}
            label={"Description"}
            handleChange={(e: any) => handleChange(e, programIndex as any)}
            type="text"
            placeholder="..."
            isEditable={isEditable}
            setBlockRequest={setBlockRequest}
          />
        </div>
      </div>
    </div>
  );
};

export default StageDisplay;
