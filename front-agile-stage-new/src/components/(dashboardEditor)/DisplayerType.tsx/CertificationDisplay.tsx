"use client";
import { MouseEvent, useState } from "react";
import InputModal from "@/components/(dashboard)/Modal/inputType/InputModal";
import BlocDisplay from "./BlocDisplay";
import qualification_level from "@/lib/qualification_levels.json";
import { CtaPlusIcon } from "../../../../public/icons/CtaPlusIcon";
import MultiCheck from "@/components/(dashboard)/Modal/inputType/MultiCheck";
import ElementsDisplayerHeader from "./DisplayerComponents/ElementsDisplayerHeader";
import SelectModal from "@/components/(dashboard)/Modal/inputType/selectModal";
import {
  BlocFormData,
  DurationChapter,
} from "@/components/(dashboard)/Modal/formsModal";
import ChildrenLoader from "@/components/(dashboard)/Modal/Create/Loader/ChildrenLoader";
import { DisplayProps } from "@/interfaces/DisplayInterface";
import qualificationData from "@/lib/qualification_level.json";

export default function CertificationDisplay({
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
}: DisplayProps) {
  const [type, setType] = useState<string>("rs");
  const handleChangeCode = (e: any) => {
    setType(e.target.name);
    let event = e;
    event.target.name = "external_code";
    handleChange(event);
  };

  const handleOpenEditModal = (
    e: MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    e.stopPropagation();
  };
  return (
    <div
      id={`${elementIndex}`}
      className={`
        ${formData.is_visible ? "" : "!opacity-50 "}
        border-2 border-uimm-gray-1 transition-all w-full bg-uimm-white text-black rounded-md list-none px-2 py-1 scrollbar-custom`}
    >
      <ElementsDisplayerHeader
        index={elementIndex}
        toggleAccordion={toggleAccordion}
        accordionState={accordionState}
        handleChange={handleChange}
        type="certification"
        formData={formData}
        handleOpenEditModal={handleOpenEditModal}
        handleAddChildren={handleAddChildren}
        handleOrderChange={handleOrderChange}
        handleChangeVisibility={handleChangeVisibility}
        movementMaxLength={movementMaxLength}
        canBeDeleted={isEditable ? canBeDeleted : false}
        canBeMoved={isEditable ? canBeMoved : false}
        canBeHide={canBeHide}
        durationFormData={durationFormData as any}
      />
      <div
        className={`px-2 transition-all linear ${
          accordionState.includes(elementIndex) ? "max-h-[10000px]" : " max-h-6"
        }`}
      >
        <div
          className={`space-y-4 pb-4 transition-all ${
            accordionState.includes(elementIndex)
              ? "opacity-100 block"
              : "opacity-0 hidden"
          }`}
        >
          <div className="flex flex-row space-x-4 w-full">
            <InputModal
              name={`title`}
              value={formData[`title`]}
              formData={formData}
              required={isEditable}
              label="Titre"
              handleChange={(e) => handleChange(e, elementIndex)}
              type="text"
              isEditable={
                actualFather == "program-product" ? false : isEditable
              }
            />
          </div>
          <div className="mb-2">
            <SelectModal
              name={"type"}
              data={formData["type"]}
              handleChange={handleChange}
              options={qualification_level}
              placeholder=""
              label="Type de certification"
              required={false}
              isEditable={isEditable}
              multiSelect={false}
              request={true}
            />
            <SelectModal
              name={"level"}
              data={formData["level"]}
              options={qualificationData as any}
              required={false}
              label={"Nomenclature du niveau de qualification"}
              handleChange={handleChange}
              isEditable={isEditable}
              multiSelect={false}
              placeholder="..."
            />
          </div>
          {/* <SelectModal
            name={"public_type"}
            data={formData["public_type"]}
            showRequired={true}
            required={false}
            label={"Public"}
            handleChange={handleChange}
            isEditable={isEditable}
            multiSelect={false}
            request={true}
            placeholder=""
            options={[]}
          /> */}
          <div className="flex flex-col 2xl:flex-row 2xl:space-x-4 w-full">
            <InputModal
              name={`fr_code`}
              value={type == "rs_code" ? "" : formData["external_code"]}
              formData={formData}
              required={false}
              label="Code RNCP"
              handleChange={handleChangeCode}
              type="text"
              isEditable={isEditable}
            />
            <InputModal
              name={"rs_code"}
              value={type == "fr_code" ? "" : formData["external_code"]}
              formData={formData}
              required={false}
              label={"Code Registre spécifique"}
              handleChange={handleChangeCode}
              type="text"
              isEditable={isEditable}
            />
            <InputModal
              name={"internal_code"}
              value={formData["internal_code"]}
              formData={formData}
              required={false}
              label={"Code interne"}
              handleChange={(e: any) => handleChange(e)}
              type="text"
              isEditable={isEditable}
              limit={20}
            />
          </div>
          <div className="flex flex-col space-y-2 2xl:flex-row 2xl:space-x-4 w-full">
            <InputModal
              name={`external_url`}
              value={formData[`external_url`]}
              formData={formData}
              required={false}
              label="URL France Compétences"
              handleChange={(e: any) => handleChange(e)}
              type="url"
              isEditable={isEditable}
            />
            <InputModal
              name={`external_creation_date`}
              value={formData[`external_creation_date`]}
              formData={formData}
              required={false}
              label="Date de création France Compétences"
              handleChange={(e: any) => handleChange(e)}
              type="date"
              isEditable={isEditable}
            />
            <InputModal
              name={`external_end_date`}
              value={formData[`external_end_date`]}
              formData={formData}
              required={false}
              label="Date de fin de validité France Compétences"
              handleChange={(e: any) => handleChange(e)}
              type="date"
              isEditable={isEditable}
            />
          </div>
          <SelectModal
            name={"certifier"}
            data={formData["certifier"]}
            options={[]}
            required={false}
            label={"Organisme certificateur"}
            handleChange={handleChange}
            isEditable={isEditable}
            multiSelect={false}
            placeholder="..."
            request={true}
          />
          <div className="grid gap-2 overflow-x-hidden w-auto">
            {formData["blocs"] !== undefined &&
            formData["blocs"] !== null &&
            formData["blocs"].length > 0
              ? formData["blocs"].map((bloc: any, index: number) => (
                  <BlocDisplay
                    showValue={true}
                    key={index}
                    formData={bloc as BlocFormData}
                    handleChange={handleChange}
                    accordionState={accordionState}
                    toggleAccordion={toggleAccordion}
                    elementIndex={elementIndex + "_block_" + index}
                    isEditable={false}
                    handleAddChildren={handleAddChildren}
                    childrensLoading={childrensLoading}
                    setIsOpenAddElementModal={setIsOpenAddElementModal}
                    handleOrderChange={handleOrderChange}
                    durationFormData={
                      durationFormData !== undefined &&
                      durationFormData !== null &&
                      (durationFormData as DurationChapter<"certification">)
                        .blocks !== undefined &&
                      (durationFormData as DurationChapter<"certification">)
                        .blocks !== null &&
                      (durationFormData as DurationChapter<"certification">)
                        .blocks.length > 0
                        ? ((
                            durationFormData as DurationChapter<"certification">
                          )?.blocks[index] as DurationChapter<"block">)
                        : undefined
                    }
                    handleChangeDurationForm={handleChangeDurationForm}
                    handleChangeVisibility={handleChangeVisibility}
                    movementMaxLength={formData["blocs"].length}
                    canBeDeleted={
                      actualFather == "certification" ||
                      actualFather == "produit"
                        ? true
                        : false
                    }
                    canBeMoved={
                      actualFather == "certification" ||
                      actualFather == "produit"
                        ? true
                        : false
                    }
                    actualFather={actualFather}
                    canBeHide={canBeHide}
                  />
                ))
              : "Pas de blocs liés"}
          </div>
          {childrensLoading && isEditable ? <ChildrenLoader /> : null}

          {isEditable ? (
            <>
              <button
                type="button"
                onClick={() =>
                  !childrensLoading && setIsOpenAddElementModal !== undefined
                    ? setIsOpenAddElementModal(true)
                    : null
                }
                disabled={childrensLoading}
                className="group px-3 mt-3 py-3 mb-3 bg-uimm-white text-uimm-gray-1 font-semibold rounded-md border-2 border-uimm-gray-1 self-start flex flex-row items-center justify-evenly space-x-2 hover:border-uimm-blue-1 hover:border-2 hover:shadow-md hover:shadow-uimm-gray-1/30"
                // onClick={() => setShowModulesList(!showModulesList)}
              >
                <CtaPlusIcon className="w-3 h-3 group-hover:text-uimm-blue-1" />
                <span className="group-hover:text-uimm-blue-1">
                  Ajouter un bloc
                </span>
              </button>
              <div className="grid mb-3 xl:grid-cols-2">
                <div className="flex flex-row space-x-4 w-full justify-between">
                  <div className="flex flex-col items-start w-full">
                    <label className="font-semibold">
                      Durée totale en heures
                    </label>
                    <p>
                      {durationFormData !== undefined
                        ? (durationFormData as any).value
                        : 0}
                    </p>
                  </div>
                </div>
                <div className="flex flex-row space-x-4 w-full justify-between">
                  {/* <div className="flex flex-col items-start w-full">
                    <label className="font-semibold">
                      Durée totale en 1/2 journées
                    </label>
                    <p>
                      {durationFormData !== undefined
                        ? (durationFormData as any).value / 3.5
                        : 0}
                    </p> 
                  </div>*/}
                </div>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
