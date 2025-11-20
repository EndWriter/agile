"use client";
import {
  ChangeEventHandler,
  Dispatch,
  MouseEvent,
  SetStateAction,
  useEffect,
  useState,
} from "react";
import ModuleDisplay from "./ModuleDisplay";

import { CtaPlusIcon } from "../../../../public/icons/CtaPlusIcon";
import ModifContentAlert from "@/components/(dashboard)/Modal/ModifContentAlert";
import InputModal from "@/components/(dashboard)/Modal/inputType/InputModal";
import MultiCheck from "@/components/(dashboard)/Modal/inputType/MultiCheck";
import ElementsDisplayerHeader from "./DisplayerComponents/ElementsDisplayerHeader";
import {
  CompetenceFormData,
  DurationChapter,
  DurationFormData,
  ModuleFormData,
} from "@/components/(dashboard)/Modal/formsModal";
import ChildrenLoader from "@/components/(dashboard)/Modal/Create/Loader/ChildrenLoader";
import SelectModal from "@/components/(dashboard)/Modal/inputType/selectModal";
import { DisplayProps } from "@/interfaces/DisplayInterface";
import certifiers from "@/lib/certifier.json";

export default function CompetenceDisplay({
  toggleAccordion,
  formData,
  handleChange,
  accordionState,
  elementIndex,
  isEditable,
  setIsOpenAddElementModal,
  childrensLoading,
  handleAddChildren,
  handleOrderChange,
  durationFormData,
  handleChangeDurationForm,
  handleChangeVisibility,
  movementMaxLength,
  canBeDeleted,
  canBeMoved,
  actualFather,
  canBeHide,
  showValue,
}: DisplayProps) {
  const [isOpenEditModal, setIsOpenEditModal] = useState(false);

  let customIndex = 0;
  const handleOpenEditModal = (
    e: MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    e.stopPropagation();
    setIsOpenEditModal(true);
  };
  return (
    <div
      id={`${elementIndex}`}
      className={`
        ${formData.is_visible ? "" : "!opacity-50 "}
        border border-uimm-gray-1 transition-all w-full bg-uimm-white text-black rounded-md list-none px-2 py-1 ${
          formData.is_visible ? null : "bg-opacity-50"
        }`}
    >
      <ElementsDisplayerHeader
        index={elementIndex}
        toggleAccordion={toggleAccordion}
        accordionState={accordionState}
        handleChange={handleChange}
        type="competence"
        formData={formData}
        handleOpenEditModal={handleOpenEditModal}
        handleAddChildren={handleAddChildren}
        handleOrderChange={handleOrderChange}
        handleChangeVisibility={handleChangeVisibility}
        movementMaxLength={movementMaxLength}
        canBeDeleted={
          isEditable || actualFather == "bloc" ? canBeDeleted : false
        }
        canBeMoved={isEditable || actualFather == "bloc" ? canBeMoved : false}
        canBeHide={canBeHide}
        durationFormData={durationFormData as any}
      />
      <div
        className={`px-2 transition-all linear ${
          accordionState.includes(elementIndex) && formData.is_visible
            ? "max-h-[10000px]"
            : " max-h-6"
        }`}
      >
        <div
          className={`space-y-4 pb-4 transition-all ${
            accordionState.includes(elementIndex) && formData.is_visible
              ? "opacity-100 block"
              : "opacity-0 hidden"
          }`}
        >
          <div className="flex flex-row space-x-4 mt-2 w-full">
            <InputModal
              showValue={showValue}
              name={`title`}
              value={formData[`title`]}
              formData={formData}
              required={true}
              label={"Titre"}
              handleChange={(e) => handleChange(e, elementIndex)}
              type="text"
              isEditable={
                actualFather == "program-product" ? false : isEditable
              }
            />
          </div>
          <div className="flex flex-row space-x-4 w-full">
            <MultiCheck
              name={`origin`}
              optionsArray={[
                { name: "RNCP", value: "RNCP" },
                { name: "RS", value: "RS" },
                { name: "Local", value: "Local" },
              ]}
              data={formData["origin"]}
              required={true}
              label={"Type de compétence"}
              handleChange={(e) => handleChange(e)}
              isEditable={isEditable}
            />
          </div>

          <SelectModal
            name={"certifier"}
            data={formData["certifier"]}
            options={[]}
            required={false}
            label={"Organisme certificateur"}
            handleChange={(e: any) => handleChange(e)}
            isEditable={isEditable}
            multiSelect={false}
            placeholder="..."
            request={true}
          />
          <InputModal
            showValue={showValue}
            name={`internal_code`}
            value={formData[`internal_code`]}
            formData={formData}
            required={false}
            label={"Code interne"}
            handleChange={(e) => handleChange(e)}
            type="text"
            isEditable={isEditable}
          />
          <div className="grid grid-cols-1 xl:grid-cols-2  2xl:grid-cols-4 xl:gap-4">
            <InputModal
              showValue={showValue}
              name={`external_code`}
              value={formData[`external_code`]}
              formData={formData}
              required={false}
              label={
                formData["origin"] !== "Local"
                  ? "Code registre spécifique"
                  : "Code France Compétences"
              }
              handleChange={(e) => handleChange(e)}
              type="text"
              isEditable={isEditable}
            />

            <InputModal
              showValue={showValue}
              name={`external_url`}
              value={formData["external_url"]}
              formData={formData}
              required={false}
              label={"Url France Compétences"}
              handleChange={(e) => handleChange(e)}
              type="url"
              isEditable={isEditable}
            />
            <InputModal
              showValue={showValue}
              name={"external_creation_date"}
              value={formData["external_creation_date"]}
              formData={formData}
              required={false}
              label={"Date de création France Compétences"}
              handleChange={(e) => handleChange(e)}
              type="date"
              isEditable={isEditable}
            />
            <InputModal
              showValue={showValue}
              name={`external_end_date`}
              value={formData["external_end_date"]}
              formData={formData}
              required={false}
              label={"Date de fin de validité France Compétences"}
              handleChange={(e) => handleChange(e)}
              type="date"
              isEditable={isEditable}
            />
          </div>

          <div className="grid gap-2">
            {formData["modules"] !== undefined &&
            formData["modules"] !== null &&
            formData["modules"].length > 0
              ? formData["modules"].map(
                  (module: ModuleFormData, index: number) => {
                    const element = (
                      <ModuleDisplay
                        showValue={showValue}
                        key={index}
                        formData={module as ModuleFormData}
                        handleChange={handleChange}
                        accordionState={accordionState}
                        toggleAccordion={toggleAccordion}
                        elementIndex={elementIndex + "_module_" + index}
                        isEditable={false}
                        handleAddChildren={handleAddChildren}
                        handleOrderChange={handleOrderChange}
                        durationFormData={
                          durationFormData !== undefined &&
                          durationFormData !== null &&
                          (durationFormData as DurationChapter<"skill">)
                            ?.modules !== undefined &&
                          (durationFormData as DurationChapter<"skill">)
                            ?.modules.length > 0
                            ? (durationFormData as DurationChapter<"skill">)
                                ?.modules[index]
                            : undefined
                        }
                        handleChangeDurationForm={handleChangeDurationForm}
                        handleChangeVisibility={handleChangeVisibility}
                        movementMaxLength={formData["modules"].length}
                        canBeDeleted={
                          actualFather == "competence" ? true : false
                        }
                        canBeMoved={actualFather == "competence" ? true : false}
                        actualFather={actualFather}
                        canBeHide={canBeHide}
                      />
                    );

                    return element;
                  }
                )
              : "Pas de modules rattachées"}
          </div>
          {childrensLoading && isEditable ? <ChildrenLoader /> : null}
          {isEditable ? (
            <>
              <button
                type="button"
                className="group px-3 py-3 mb-3 bg-uimm-white text-uimm-gray-1 font-semibold rounded-md border-2 border-uimm-gray-1 self-start flex flex-row items-center justify-evenly space-x-2 hover:border-uimm-blue-1 hover:border-2 hover:shadow-md hover:shadow-uimm-gray-1/30"
                onClick={() =>
                  !childrensLoading && setIsOpenAddElementModal !== undefined
                    ? setIsOpenAddElementModal(true)
                    : null
                }
                disabled={childrensLoading}
              >
                <CtaPlusIcon className="w-3 h-3 group-hover:text-uimm-blue-1" />
                <span className="group-hover:text-uimm-blue-1">
                  Ajouter un module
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
                  {/*      {/* <div className="flex flex-col items-start w-full">
                    <label className="font-semibold">
                      Durée totale en 1/2 journées
                    </label>
                    <p>
                      {durationFormData !== undefined
                        ? (durationFormData as any).value / 3.5
                        : 0}
                    </p>
                  </div> */}
                </div>
              </div>
            </>
          ) : null}
        </div>
      </div>
      <ModifContentAlert
        isOpen={isOpenEditModal}
        setIsOpen={setIsOpenEditModal}
        linkName={`/dashboard/competence/editor/${elementIndex}`}
      />
    </div>
  );
}
