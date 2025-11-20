import { CompetencesIcon } from "../../../../public/icons/fiches/CompetencesIcon";
import ModuleSidebar from "./ModuleSidebar";
import { MdKeyboardArrowDown } from "react-icons/md";
import AddSidebarElement from "./AddSidebarElement";
import {
  CompetenceFormData,
  ModuleFormData,
} from "@/components/(dashboard)/Modal/formsModal";
import { SidebarProps } from "@/interfaces/DisplayInterface";
import { HoverElementsSidebar } from "./HoverElementsSidebar";
import IcomoonReact from "icomoon-react";
import iconSet from "@/../../public/fonts/selection.json";

export default function CompetenceSidebar({
  formData,
  accordionState,
  elementIndex,
  toggleAccordion,
  isFirstChildren,
  handleAddChildren,
  setShowAddElementModal,
  handleOrderChange,
  pageCounter,
  handleChangeVisibility,
  handleOpenPdf,
  movementMaxLength,
  canBeDeleted,
  canBeMoved,
  actualFather,
  isEditable,
  canBeHide,
  goToIndex,
}: SidebarProps) {
  return (
    <div
      className={`relative gap-2 ${
        accordionState.includes(elementIndex) ? "max-h-[10000px]" : "max-h-6"
      } ${
        actualFather == "competence"
          ? "group/father"
          : actualFather == "bloc" || actualFather == "program_product"
          ? "group/under"
          : null
      }`}
    >
      <div className={`  relative`}>
        <div
          className="flex justify-between cursor-pointer"
          onClick={() => toggleAccordion(elementIndex)}
        >
          <div className="flex space-x-2 items-center">
            <IcomoonReact
              iconSet={iconSet}
              icon={
                actualFather !== "program_product"
                  ? "competence"
                  : "produit-competence"
              }
              className=" w-5 h-5 flex-shrink-0"
              color="#ffff"
            />
            <button
              onClick={(e) => {
                goToIndex(elementIndex);
              }}
              className={` ${
                actualFather !== "competence"
                  ? "group-hover:truncate flex-shrink group-hover/under:w-auto group-hover:delay-200"
                  : null
              } line-clamp-1 text-left`}
            >
              {/* {formData["title"].length >= 15
              ? formData["title"].substring(0, 15) + "..."
              : formData["title"]} */}
              {formData["title"]}
            </button>
          </div>
          <div className="flex flex-row items-center ml-auto">
            {(actualFather == "bloc" && isEditable) ||
            (actualFather == "program_product" && isEditable) ? (
              <HoverElementsSidebar
                handleChangeVisibility={handleChangeVisibility}
                handleOrderChange={handleOrderChange}
                canBeDeleted={canBeDeleted}
                canBeMoved={canBeMoved}
                handleAddChildren={handleAddChildren}
                handleOpenPdf={handleOpenPdf}
                formData={formData as CompetenceFormData}
                elementIndex={elementIndex}
                movementMaxLength={movementMaxLength}
                pageCounter={pageCounter}
                canBeHide={canBeHide}
              />
            ) : null}
            <p
              className={` ${
                actualFather == "bloc" ? "group-hover/under:hidden" : null
              } line-clamp-1  text-white`}
            >
              {setShowAddElementModal !== undefined
                ? ((formData as CompetenceFormData)[
                    "hours_duration"
                  ] as number) + "h"
                : null}
            </p>
            <button>
              <MdKeyboardArrowDown
                className={`w-6 transition-transform h-6 ${
                  accordionState.includes(elementIndex)
                    ? "rotate-180"
                    : "rotate-0"
                }`}
              />
            </button>
          </div>
        </div>
      </div>
      <div
        className={`grid gap-2 ml-1 py-1 2xl:ml-4 ${
          accordionState.includes(elementIndex) ? "grid items-start" : "hidden"
        }`}
      >
        {(formData as CompetenceFormData)["modules"] !== undefined &&
        (formData as CompetenceFormData)["modules"] !== null &&
        (formData as CompetenceFormData)["modules"].length > 0
          ? (formData as CompetenceFormData)["modules"].map((module, index) => (
              <ModuleSidebar
                setShowAddElementModal={setShowAddElementModal}
                formData={module as ModuleFormData}
                key={index}
                accordionState={accordionState}
                elementIndex={elementIndex + "_module_" + index}
                isEditable={isEditable}
                toggleAccordion={toggleAccordion}
                isFirstChildren={isFirstChildren + 1}
                handleAddChildren={handleAddChildren}
                handleOrderChange={handleOrderChange}
                pageCounter={
                  pageCounter !== undefined ? pageCounter + index : undefined
                }
                handleChangeVisibility={handleChangeVisibility}
                movementMaxLength={
                  (formData as CompetenceFormData)["modules"].length
                }
                canBeDeleted={actualFather == "competence" ? true : false}
                canBeMoved={actualFather == "competence" ? true : false}
                actualFather={actualFather}
                canBeHide={canBeHide}
                goToIndex={goToIndex}
              />
            ))
          : null}
      </div>
      {setShowAddElementModal !== undefined &&
      actualFather == "competence" &&
      isEditable ? (
        <AddSidebarElement
          id={(formData as CompetenceFormData)["id"]}
          type="competence"
          setShowAddElementModal={setShowAddElementModal}
          isActive={actualFather == "competence"}
        />
      ) : null}
    </div>
  );
}
