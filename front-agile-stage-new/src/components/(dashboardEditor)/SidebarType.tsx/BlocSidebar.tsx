import { BlocIcon } from "../../../../public/icons/fiches/BlocIcon";
import CompetenceSidebar from "./CompetenceSidebar";
import { FaArrowDown, FaArrowUp } from "react-icons/fa";
import { BiTrash } from "react-icons/bi";
import { Bloc } from "../DisplayerType.tsx/DisplayerInterfaces";
import { MdKeyboardArrowDown } from "react-icons/md";
import AddSidebarElement from "./AddSidebarElement";
import { BlocDataInterface } from "@/interfaces/dataInterface";

import { Dispatch, SetStateAction } from "react";
import IcomoonReact from "icomoon-react";
import iconSet from "@/../public/fonts/selection.json";
import { SidebarProps } from "@/interfaces/DisplayInterface";
import { BlocFormData } from "@/components/(dashboard)/Modal/formsModal";
import { HoverElementsSidebar } from "./HoverElementsSidebar";

export default function BlocSidebar({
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
      className={`grid ${
        actualFather == "bloc"
          ? "group/father"
          : actualFather == "certification" || actualFather == "program_product"
          ? "group/under"
          : null
      }  relative space-y-2 max-w-[100%]`}
    >
      <div className={`  relative`}>
        <div
          className="flex  cursor-pointer"
          onClick={() => toggleAccordion(elementIndex)}
        >
          <div className="flex space-x-2 items-center">
            <IcomoonReact
              iconSet={iconSet}
              icon={
                actualFather !== "program_product" ? "bloc" : "produit-bloc"
              }
              className=" w-5 h-5 flex-shrink-0"
              color="#ffff"
            />
            <button
              onClick={(e) => {
                goToIndex(elementIndex);
              }}
              className={` ${
                isFirstChildren == 1
                  ? "group-hover:truncate flex-shrink group-hover/under:w-auto  group-hover:delay-200"
                  : null
              } line-clamp-1 text-left `}
            >
              {/* {(formData as BlocFormData)["title"].length >= 15
                ? (formData as BlocFormData)["title"].substring(0, 15) + "..."
                : (formData as BlocFormData)["title"]} */}
              {formData["title"]}
            </button>
          </div>
          <div className="flex flex-row ml-auto">
            {(actualFather == "certification" && isEditable) ||
            (actualFather == "program_product" && isEditable) ? (
              <HoverElementsSidebar
                handleChangeVisibility={handleChangeVisibility}
                handleOrderChange={handleOrderChange}
                canBeDeleted={canBeDeleted}
                canBeMoved={canBeMoved}
                handleAddChildren={handleAddChildren}
                handleOpenPdf={handleOpenPdf}
                formData={formData as BlocFormData}
                elementIndex={elementIndex}
                movementMaxLength={movementMaxLength}
                pageCounter={pageCounter}
                canBeHide={canBeHide}
              />
            ) : null}
            <p
              className={` ${
                actualFather == "certification"
                  ? "group-hover/under:hidden"
                  : null
              } line-clamp-1 block text-white`}
            >
              {setShowAddElementModal !== undefined
                ? ((formData as BlocFormData)["hours_duration"] as number) + "h"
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
        className={` gap-2 ml-1 my-1 2xl:ml-4 ${
          accordionState.includes(elementIndex) !== undefined &&
          accordionState.includes(elementIndex)
            ? "max-h-[10000px] grid"
            : "max-h-8 hidden"
        }`}
      >
        {(formData as BlocFormData)["competences"] !== undefined &&
        (formData as BlocFormData)["competences"] !== null &&
        (formData as BlocFormData)["competences"].length > 0
          ? (formData as BlocFormData)["competences"].map((skill, index) => (
              <CompetenceSidebar
                setShowAddElementModal={setShowAddElementModal}
                formData={skill}
                key={index}
                accordionState={accordionState}
                elementIndex={elementIndex + "_skill_" + index}
                toggleAccordion={toggleAccordion}
                isEditable={isEditable}
                isFirstChildren={isFirstChildren + 1}
                handleAddChildren={handleAddChildren}
                handleOrderChange={handleOrderChange}
                pageCounter={
                  pageCounter !== undefined ? pageCounter + index : undefined
                }
                handleChangeVisibility={handleChangeVisibility}
                movementMaxLength={
                  (formData as BlocFormData)["competences"].length
                }
                canBeDeleted={actualFather == "bloc" ? true : false}
                canBeMoved={actualFather == "bloc" ? true : false}
                actualFather={actualFather}
                canBeHide={canBeHide}
                goToIndex={goToIndex}
              />
            ))
          : null}
      </div>{" "}
      {setShowAddElementModal !== undefined && isEditable ? (
        <AddSidebarElement
          id={(formData as BlocFormData)["id"]}
          type="bloc"
          setShowAddElementModal={setShowAddElementModal}
          isActive={actualFather === "bloc"}
        />
      ) : null}
    </div>
  );
}
