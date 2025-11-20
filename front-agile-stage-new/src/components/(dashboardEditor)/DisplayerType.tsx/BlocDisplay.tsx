"use client";
import { MouseEvent, useState } from "react";
import CompetenceDisplay from "./CompetenceDisplay";
import { CtaPlusIcon } from "../../../../public/icons/CtaPlusIcon";
import ModifContentAlert from "@/components/(dashboard)/Modal/ModifContentAlert";
import InputModal from "@/components/(dashboard)/Modal/inputType/InputModal";
import ElementsDisplayerHeader from "./DisplayerComponents/ElementsDisplayerHeader";
import {
  CompetenceFormData,
  DurationChapter,
} from "@/components/(dashboard)/Modal/formsModal";
import ChildrenLoader from "@/components/(dashboard)/Modal/Create/Loader/ChildrenLoader";
import SelectModal from "@/components/(dashboard)/Modal/inputType/selectModal";
import { DisplayProps } from "@/interfaces/DisplayInterface";
import certifiers from "@/lib/certifier.json";

export default function BlocDisplay({
  toggleAccordion,
  formData,
  handleChange,
  accordionState,
  elementIndex,
  isEditable,
  setIsOpenAddElementModal,
  handleAddChildren,
  childrensLoading,
  handleOrderChange,
  durationFormData,
  handleChangeDurationForm,
  handleChangeVisibility,
  movementMaxLength,
  canBeDeleted,
  canBeMoved,
  actualFather,
  canBeHide,
}: DisplayProps) {
  const [isOpenEditModal, setIsOpenEditModal] = useState(false);
  const [type, setType] = useState<string>("rs");

  const handleOpenEditModal = (
    e: MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    e.stopPropagation();
    setIsOpenEditModal(true);
  };

  const handleChangeCode = (e: any) => {
    setType(e.target.name);
    let event = e;
    event.target.name = "external_code";
    handleChange(event);
  };
  return (
    <>
      <div
        id={`${elementIndex}`}
        className={`
          ${formData.is_visible ? "" : "!opacity-50 "}
          border border-uimm-gray-1 transition-all w-auto max-w-[100%] bg-uimm-white text-black rounded-md list-none px-2 py-1 ${
            formData.is_visible ? null : "opacity-50"
          }`}
      >
        <ElementsDisplayerHeader
          index={elementIndex}
          toggleAccordion={toggleAccordion}
          accordionState={accordionState}
          handleChange={handleChange}
          type="bloc"
          formData={formData}
          handleOpenEditModal={handleOpenEditModal}
          handleAddChildren={handleAddChildren}
          handleOrderChange={handleOrderChange}
          handleChangeVisibility={handleChangeVisibility}
          movementMaxLength={movementMaxLength}
          canBeDeleted={
            isEditable || actualFather == "certification" ? canBeDeleted : false
          }
          canBeMoved={
            isEditable || actualFather == "certification" ? canBeMoved : false
          }
          canBeHide={canBeHide}
          durationFormData={durationFormData as DurationChapter<"bloc">}
        />
        <div
          className={`px-2 transition-all linear  ${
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
            <div className="flex flex-row space-x-4 w-full">
              <InputModal
                name={"title"}
                value={formData["title"]}
                formData={formData}
                required={isEditable}
                label={"Titre"}
                handleChange={(e) => handleChange(e, elementIndex)}
                type="text"
                isEditable={
                  actualFather == "program-product" ? false : isEditable
                }
              />
            </div>
            <div className="flex flex-col xl:flex-row xl:space-x-4 w-full">
              <InputModal
                name={"fr_code"}
                value={type == "rs_code" ? "" : formData["external_code"]}
                formData={formData}
                required={false}
                label={"Code France Compétences"}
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
              />
            </div>
            <div className="flex flex-col space-y-4 xl:space-y-0 xl:flex-row xl:space-x-4 w-full">
              <InputModal
                name={"external_url"}
                value={formData["external_url"]}
                formData={formData}
                required={false}
                label={"Url France Compétences"}
                handleChange={(e: any) => handleChange(e)}
                type="text"
                isEditable={isEditable}
              />
              <InputModal
                name={"external_creation_date"}
                value={formData["external_creation_date"]}
                formData={formData}
                required={false}
                label={"Date de création France Compétences"}
                handleChange={(e: any) => handleChange(e)}
                type="date"
                isEditable={isEditable}
              />
              <InputModal
                name={"external_end_date"}
                value={formData["external_end_date"]}
                formData={formData}
                required={false}
                label={"Date de fin de validité France Compétences"}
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
            <div className="grid gap-2 max-w-full ">
              {formData["competences"] !== undefined &&
              formData["competences"] !== null &&
              formData["competences"].length > 0
                ? formData["competences"].map(
                    (skill: CompetenceFormData, index: number) => (
                      <CompetenceDisplay
                        showValue={true}
                        key={index}
                        formData={skill as CompetenceFormData}
                        handleChange={handleChange}
                        accordionState={accordionState}
                        toggleAccordion={toggleAccordion}
                        elementIndex={elementIndex + "_skill_" + index}
                        isEditable={false}
                        handleAddChildren={handleAddChildren}
                        childrensLoading={childrensLoading}
                        setIsOpenAddElementModal={setIsOpenAddElementModal}
                        handleOrderChange={handleOrderChange}
                        durationFormData={
                          durationFormData !== undefined &&
                          durationFormData !== null &&
                          (durationFormData as DurationChapter<"block">)
                            ?.skills !== undefined &&
                          (durationFormData as DurationChapter<"block">)?.skills
                            .length > 0
                            ? ((durationFormData as DurationChapter<"block">)
                                ?.skills[index] as DurationChapter<"skill">)
                            : undefined
                        }
                        handleChangeDurationForm={handleChangeDurationForm}
                        handleChangeVisibility={handleChangeVisibility}
                        movementMaxLength={formData["competences"].length}
                        canBeDeleted={actualFather == "bloc" ? true : false}
                        canBeMoved={actualFather == "bloc" ? true : false}
                        actualFather={actualFather}
                        canBeHide={canBeHide}
                      />
                    )
                  )
                : "Pas de compétences rattachées"}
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
                >
                  <CtaPlusIcon className="w-3 h-3 group-hover:text-uimm-blue-1" />
                  <span className="group-hover:text-uimm-blue-1">
                    Ajouter une compétence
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
                    </div> */}
                  </div>
                </div>
              </>
            ) : null}
          </div>
        </div>
      </div>
      <ModifContentAlert
        isOpen={isOpenEditModal}
        setIsOpen={setIsOpenEditModal}
        linkName={"dashboard/bloc/editor/" + elementIndex}
      />
    </>
  );
}
