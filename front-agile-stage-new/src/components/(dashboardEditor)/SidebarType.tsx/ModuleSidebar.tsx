import { FaArrowDown, FaArrowUp } from "react-icons/fa";
import { ModulesIcon } from "../../../../public/icons/fiches/ModulesIcon";
import { BiTrash } from "react-icons/bi";
import AddSidebarElement from "./AddSidebarElement";
import { ModuleFormData } from "@/components/(dashboard)/Modal/formsModal";
import { Dispatch, SetStateAction } from "react";
import iconSet from "@/../public/fonts/selection.json";

import IcomoonReact from "icomoon-react";
import { SidebarProps } from "@/interfaces/DisplayInterface";
import { HoverElementsSidebar } from "./HoverElementsSidebar";

export default function ModuleSidebar({
  formData,
  isFirstChildren,
  handleAddChildren,
  setShowAddElementModal,
  toggleAccordion,
  handleOrderChange,
  pageCounter,
  elementIndex,
  handleChangeVisibility,
  handleOpenPdf,
  canBeMoved,
  canBeDeleted,
  actualFather,
  movementMaxLength,
  isEditable,
  canBeHide,
  goToIndex,
}: SidebarProps) {
  const moduleForm: ModuleFormData = formData as ModuleFormData;

  const duration =
    moduleForm.hours_duration !== undefined &&
    typeof moduleForm.hours_duration == "number"
      ? moduleForm.hours_duration
      : moduleForm.quarter_day_duration !== undefined &&
        typeof moduleForm.quarter_day_duration == "number"
      ? moduleForm.quarter_day_duration * 1.75
      : 0;
  return (
    <div
      className={` ${
        actualFather === "competence" || actualFather == "program_product"
          ? "group/under"
          : null
      } relative mt-0`}
    >
      <div
        className={`flex justify-between `}
        onClick={() => toggleAccordion(elementIndex)}
      >
        <div className="flex space-x-2 text-white items-center">
          <IcomoonReact
            iconSet={iconSet}
            icon={
              actualFather !== "program_product" ? "module" : "produit-module"
            }
            className=" w-5 h-5 flex-shrink-0"
            color="#ffff"
          />
          <button
            onClick={(e) => {
              goToIndex(elementIndex);
            }}
            className={` ${
              isFirstChildren == 1 ? "   group-hover:delay-200" : null
            } line-clamp-1 ml-0 text-left`}
          >
            {/* {formData["title"].length >= 15
              ? formData["title"].substring(0, 15) + "..."
              : formData["title"]} */}
            {formData["title"]}
          </button>
        </div>
        <div className="flex flex-row ml-auto">
          {actualFather == "competence" || actualFather == "program_product" ? (
            <HoverElementsSidebar
              handleChangeVisibility={handleChangeVisibility}
              handleOrderChange={handleOrderChange}
              canBeDeleted={isEditable ? canBeDeleted : false}
              canBeMoved={isEditable ? canBeMoved : false}
              handleAddChildren={handleAddChildren}
              handleOpenPdf={handleOpenPdf}
              formData={formData as ModuleFormData}
              elementIndex={elementIndex}
              movementMaxLength={movementMaxLength}
              pageCounter={pageCounter}
              canBeHide={canBeHide}
            />
          ) : null}
          <p
            className={` ${
              actualFather == "competence" ? "group-hover/under:hidden" : null
            }  text-white`}
          >
            {setShowAddElementModal !== undefined ? duration + "h" : null}
          </p>
        </div>
      </div>
      {setShowAddElementModal !== undefined && isEditable ? (
        <AddSidebarElement
          id={(formData as ModuleFormData)["id"]}
          type="module"
          setShowAddElementModal={setShowAddElementModal}
          isActive={isFirstChildren == 1}
        />
      ) : null}
    </div>
  );
}
