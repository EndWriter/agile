"use client";
import { MdClose, MdKeyboardArrowUp } from "react-icons/md";
import { Dispatch, SetStateAction, useState } from "react";
import ModuleDisplay from "@/components/(dashboardEditor)/DisplayerType.tsx/ModuleDisplay";
import { CompetenceFormData, ModuleFormData } from "../formsModal.ts";
import InputModal from "../inputType/InputModal";
import MultiCheck from "../inputType/MultiCheck";
import { CtaPlusIcon } from "../../../../../public/icons/CtaPlusIcon";
import ChildrenLoader from "./Loader/ChildrenLoader.tsx";
import { CustomSimpleLoader } from "./Loader/CustomSimpleLoader.tsx";
import { ModuleDataInterface } from "@/interfaces/dataInterface.ts";
import SelectModal from "../inputType/selectModal.tsx";
import certifiers from "@/lib/certifier.json";

export default function CompetenceCreate({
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
  formData: CompetenceFormData;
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
  const [accordionState, setAccordionState] = useState<string[]>([
    "bloc",
    "competence",
    "module",
    "certification",
  ]);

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
        className={`min-h-full  grid place-items-start !overflow-auto h-full py-16 w-full relative z-50`}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!modalAddingLoading) {
              addElement("skills");
            }
          }}
          className={` grid  bg-uimm-white h-auto w-[90%] lg:w-[80%] mx-auto rounded-md  p-4 `}
        >
          <div className="flex flex-row items-center justify-between w-full">
            <h2 className="text-lg font-semibold">Créer une compétence</h2>
            <button type="button" onClick={() => setIsOpen(false)}>
              <MdClose className="w-5 h-5" />
            </button>
          </div>
          <div className="flex flex-row space-x-4">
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
          <MultiCheck
            name={`origin`}
            optionsArray={[
              { name: "RNCP", value: "RNCP" },
              { name: "RS", value: "RS" },
              { name: "Local", value: "Local" },
            ]}
            data={formData["origin"] || ""}
            required={true}
            label={"Type de compétence"}
            handleChange={handleChange}
            isEditable={true}
            multiple={false}
          />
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
          <div className="grid grid-cols-1 xl:grid-cols-2  2xl:grid-cols-4 xl:gap-4">
            <InputModal
              showValue={showValue}
              name={"external_code"}
              value={formData["external_code"]}
              formData={formData}
              required={false}
              label={"Code France Compétences"}
              handleChange={handleChange}
              type="text"
              isEditable={true}
            />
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

          <div
            className={`w-full min-h-12 max-h-[10000px] transition-[height]`}
          >
            <div className="flex flex-row justify-between mb-2">
              <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
                Modules rattachés
              </label>
              {/* <button onClick={() => toggleAccordion(0)}>
                <MdKeyboardArrowUp
                  className={`w-5 h-5 transition-transform ${
                    accordionState[0] ? "rotate-0" : "rotate-180"
                  }`}
                />
              </button> */}
            </div>
            <div
              className={
                accordionState.includes("bloc") ? "grid gap-2" : "hidden"
              }
            >
              {/* <input type="hidden" name="modules" value={formData["modules"]} /> */}

              {formData["modules"] !== undefined &&
              formData["modules"] !== null &&
              formData["modules"].length > 0 ? (
                formData["modules"].map((children, index) => (
                  <ModuleDisplay
                    showValue={showValue}
                    elementIndex={"bloc" + "module" + index}
                    isEditable={false}
                    toggleAccordion={toggleAccordion}
                    accordionState={accordionState}
                    formData={children as ModuleFormData}
                    handleChange={handleChange}
                    key={index}
                    handleAddChildren={handleAddChildren}
                    handleOrderChange={handleOrderChange}
                    canBeDeleted={true}
                    canBeMoved={true}
                    actualFather="competence"
                    movementMaxLength={formData["modules"].length}
                  />
                ))
              ) : !childrensLoading ? (
                <div>
                  Aucun module ajouté pour le moment. Vous pouvez ajouter un
                  module en cliquant sur le bouton ci-dessus.
                </div>
              ) : null}
              {childrensLoading ? <ChildrenLoader /> : null}
            </div>
            <button
              type="button"
              className="group mt-4 px-3 py-3 mb-3 bg-uimm-white text-uimm-gray-1 font-semibold rounded-md border-2 border-uimm-gray-1 self-start flex flex-row items-center justify-evenly space-x-2 hover:border-uimm-blue-1 hover:border-2 hover:shadow-md hover:shadow-uimm-gray-1/30"
              onClick={() => setShowAddElementModal(true)}
            >
              <CtaPlusIcon className="w-3 h-3 group-hover:text-uimm-blue-1" />
              <span className="group-hover:text-uimm-blue-1">
                Ajouter un module
              </span>
            </button>
          </div>
          <div className="flex flex-row space-x-4 w-full">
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
              label={"Durée en heures"}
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
              "Créer une compétence"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
