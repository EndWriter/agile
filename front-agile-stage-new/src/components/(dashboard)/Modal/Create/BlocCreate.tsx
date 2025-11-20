"use client";
import { MdClose, MdKeyboardArrowUp } from "react-icons/md";
import { Dispatch, SetStateAction, useState } from "react";
import ModuleDisplay from "@/components/(dashboardEditor)/DisplayerType.tsx/ModuleDisplay";
import CompetenceDisplay from "@/components/(dashboardEditor)/DisplayerType.tsx/CompetenceDisplay";
import { BlocFormData, CompetenceFormData } from "../formsModal";
import InputModal from "../inputType/InputModal";
import { CtaPlusIcon } from "../../../../../public/icons/CtaPlusIcon";
import AddElementModal from "../AddElementModal";
import { Competence } from "@/components/(dashboardEditor)/DisplayerType.tsx/DisplayerInterfaces";
import ChildrenLoader from "./Loader/ChildrenLoader";
import { CustomSimpleLoader } from "./Loader/CustomSimpleLoader";
import SelectModal from "../inputType/selectModal";

import certifiers from "@/lib/certifier.json";

export default function BlocCreate({
  handleChange,
  formData,
  isOpen,
  setIsOpen,
  addElement,
  handleAddChildren,
  childrensLoading,
  modalAddingLoading,
  handleOrderChange,
  setShowAddElementModal,
  showValue,
}: {
  handleChange: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => void;
  formData: BlocFormData;
  isOpen: boolean;
  setIsOpen: Function;
  addElement: (type: string) => void;
  handleAddChildren: any;
  childrensLoading: boolean;
  modalAddingLoading: boolean;
  handleOrderChange: (id: number, positif: boolean) => void;
  setShowAddElementModal: Dispatch<SetStateAction<boolean>>;
  showValue: boolean;
}) {
  const [accordionState, setAccordionState] = useState<string[]>(["bloc"]);
  const [type, setType] = useState<string>("rs");

  const handleChangeCode = (e: any) => {
    setType(e.target.name);
    let event = e;
    event.target.name = "external_code";
    handleChange(event);
  };

  const toggleAccordion = (path: string) => {
    setAccordionState(
      (prevOpenItems) =>
        prevOpenItems.includes(path)
          ? prevOpenItems.filter((itemPath) => itemPath !== path) // Close item
          : [...prevOpenItems, path] // Open item
    );
  };

  return (
    <div
      className={` min-h-[calc(100vh+5rem)] h-full  w-screen  overflow-y-auto fixed items-center z-20  -top-8 left-0 justify-center bg-uimm-gray-1/70 ${
        isOpen ? "flex" : "hidden"
      }`}
    >
      <div
        className={`min-h-full translate-x-2 grid place-items-start !overflow-auto h-full py-16 w-full relative z-50`}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!modalAddingLoading) {
              addElement("blocks");
            }
          }}
          className={` grid  bg-uimm-white h-auto w-[96%] lg:w-[80%] mx-auto rounded-md  p-4 `}
        >
          <div className="flex flex-row items-center justify-between w-full">
            <h2 className="text-lg font-semibold">Créer un bloc</h2>
            <button type="button" onClick={() => setIsOpen(false)}>
              <MdClose className="w-5 h-5" />
            </button>
          </div>
          <div className="flex flex-row space-x-4 w-full">
            <InputModal
              showValue={showValue}
              name={"title"}
              value={formData["title"]}
              formData={formData}
              required={true}
              label={"Titre"}
              handleChange={handleChange}
              type="text"
              isEditable={true}
            />
          </div>
          <div className="flex flex-col xl:flex-row  xl:space-x-4 w-full">
            <InputModal
              showValue={showValue}
              name={"fr_code"}
              value={type == "rs_code" ? "" : formData["external_code"]}
              formData={formData}
              required={false}
              label={"Code France Compétences"}
              handleChange={handleChangeCode}
              type="text"
              isEditable={true}
            />
            <InputModal
              showValue={showValue}
              name={"rs_code"}
              value={type == "fr_code" ? "" : formData["external_code"]}
              formData={formData}
              required={false}
              label={"Code Registre spécifique"}
              handleChange={handleChangeCode}
              type="text"
              isEditable={true}
            />
            <InputModal
              showValue={showValue}
              name={"internal_code"}
              value={formData["internal_code"]}
              formData={formData}
              required={false}
              label={"Code interne"}
              handleChange={handleChange}
              type="text"
              isEditable={true}
              limit={20}
            />
          </div>
          <div className="flex flex-col  xl:space-y-0 xl:flex-row xl:space-x-4 w-full">
            <InputModal
              showValue={showValue}
              name={"external_url"}
              value={formData["external_url"]}
              formData={formData}
              required={false}
              label={"Url France Compétences"}
              handleChange={handleChange}
              type="url"
              isEditable={true}
            />
            <InputModal
              showValue={showValue}
              name={"external_creation_date"}
              value={formData["external_creation_date"]}
              formData={formData}
              required={false}
              label={"Date de création France Compétences"}
              handleChange={handleChange}
              type="date"
              isEditable={true}
            />
            <InputModal
              showValue={showValue}
              name={"external_end_date"}
              value={formData["external_end_date"]}
              formData={formData}
              required={false}
              label={"Date de fin de validité France Compétences"}
              handleChange={handleChange}
              type="date"
              isEditable={true}
            />
          </div>
          <SelectModal
            name={"certifier"}
            data={formData["certifier"]}
            options={[]}
            required={false}
            label={"Organisme certificateur"}
            handleChange={handleChange}
            isEditable={true}
            multiSelect={false}
            placeholder="..."
            request={true}
          />
          <div
            className={`w-full min-h-12 max-h-[10000px] transition-[height]`}
          >
            <button className="flex flex-row mb-2 w-full justify-between">
              <label className="text-uimm-gray-1 cursor-pointer font-semibold flex flex-row items-center">
                Compétences rattachées
              </label>
              <MdKeyboardArrowUp
                className={`w-5 h-5 transition-transform rotate-0`}
              />
            </button>
            <div className={accordionState[0] ? "grid gap-2" : "hidden"}>
              {formData["competences"] !== undefined &&
              formData["competences"] !== null &&
              formData["competences"].length > 0 ? (
                formData["competences"].map((children, index) => (
                  <CompetenceDisplay
                    showValue={showValue}
                    elementIndex={"bloc" + "competence" + index}
                    isEditable={false}
                    toggleAccordion={toggleAccordion}
                    accordionState={accordionState}
                    formData={children as CompetenceFormData}
                    handleChange={handleChange}
                    key={index}
                    handleAddChildren={handleAddChildren}
                    handleOrderChange={handleOrderChange}
                    canBeDeleted={true}
                    canBeMoved={true}
                    actualFather="bloc"
                    movementMaxLength={formData["competences"].length}
                  />
                ))
              ) : !childrensLoading ? (
                <div>
                  Aucune compétence ajoutée pour le moment. Vous pouvez ajouter
                  un module en cliquant sur le bouton ci-dessus.
                </div>
              ) : null}
              {childrensLoading ? <ChildrenLoader /> : null}
            </div>

            <button
              type="button"
              className="group  px-3 py-3 mt-4 mb-3 bg-uimm-white text-uimm-gray-1 font-semibold rounded-md border-2 border-uimm-gray-1 self-start flex flex-row items-center justify-evenly space-x-2 hover:border-uimm-blue-1 hover:border-2 hover:shadow-md hover:shadow-uimm-gray-1/30"
              onClick={() => setShowAddElementModal(true)}
            >
              <CtaPlusIcon className="w-3 h-3 group-hover:text-uimm-blue-1" />
              <span className="group-hover:text-uimm-blue-1">
                Ajouter une compétence
              </span>
            </button>
          </div>
          <div className="flex flex-row mt-4 space-x-4 w-full">
            <InputModal
              showValue={showValue}
              name={"duration"}
              value={
                formData["hours_duration"] !== undefined
                  ? formData["hours_duration"] * 3.5
                  : 0
              }
              formData={formData}
              required={false}
              label={"Durée totale en heures"}
              handleChange={handleChange}
              type="number"
              isEditable={false}
            />
            <InputModal
              showValue={showValue}
              name={"hours_duration"}
              value={
                formData["hours_duration"] !== undefined
                  ? formData["hours_duration"]
                  : 0
              }
              formData={formData}
              required={false}
              label={"Durée en 1/2 journée"}
              handleChange={handleChange}
              type="number"
              isEditable={false}
            />
          </div>
          <button
            type="submit"
            className={`p-3 mt-4 bg-uimm-blue-1 w-52 mx-auto text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30 cursor-pointer
              ${modalAddingLoading ? "cursor-default" : "cursor-pointer "}
              `}
            disabled={modalAddingLoading}
          >
            {modalAddingLoading ? (
              <p className="flex items-center gap-2 justify-center -ml-2">
                <CustomSimpleLoader className="fill-uimm-white !text-uimm-gray-1 !w-6 !h-6" />
                Ajout en cours..
              </p>
            ) : (
              "Créer un bloc"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
