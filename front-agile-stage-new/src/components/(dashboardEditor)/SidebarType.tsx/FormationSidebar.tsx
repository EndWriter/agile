import { CertificationIcon } from "../../../../public/icons/fiches/CertificationIcon";
import BlocSidebar from "./BlocSidebar";
import { MdKeyboardArrowDown } from "react-icons/md";
import AddSidebarElement from "./AddSidebarElement";
import {
  BlocFormData,
  CertificationFormData,
} from "@/components/(dashboard)/Modal/formsModal";
import {
  FormationSidebarProps,
  SidebarProps,
} from "@/interfaces/DisplayInterface";
import { HoverElementsSidebar } from "./HoverElementsSidebar";
import IcomoonReact from "icomoon-react";
import iconSet from "@/../../public/fonts/selection.json";
import { renderContentSidebar } from "../MultipleEditorSidebar";
import { getIconByTypeAndPage } from "@/utils/iconsFunctions";

export default function FormationSidebar({
  formData,
  accordionState,
  elementIndex,
  toggleAccordion,
  isFirstChildren,
  handleAddChildren,
  setShowAddElementModal,
  handleOrderChange,
  handleChangeVisibility,
  pageCounter,
  handleOpenPdf,
  canBeDeleted,
  canBeMoved,
  actualFather,
  isEditable,
  isProgramProduct,
  goToIndex,
}: FormationSidebarProps) {
  return (
    <div
      className={`grid relative ${
        actualFather === "produit" || actualFather == "program_product"
          ? "group/under"
          : "group/father"
      } w-[100%]`}
    >
      <div
        className="flex justify-between group cursor-pointer"
        onClick={() => toggleAccordion(elementIndex)}
      >
        <div className="flex gap-2 items-center">
          <div className="w-5">
            {getIconByTypeAndPage(
              "formation",
              formData.type,
              "publie",
              "h-5 w-5"
            )}
          </div>
          <button
            onClick={(e) => {
              goToIndex(elementIndex);
            }}
            className={` ${
              isFirstChildren == 1 ? "   group-hover:delay-200" : null
            } line-clamp-1  `}
          >
            {/* {formData["title"].length >= 15
              ? formData["title"].substring(0, 15) + "..."
              : formData["title"]} */}
            {formData["title"]}
          </button>
        </div>
        <div className="flex flex-row">
          {(actualFather == "produit" && isEditable) ||
          (actualFather == "program_product" && isEditable) ? (
            <HoverElementsSidebar
              handleChangeVisibility={handleChangeVisibility}
              handleOrderChange={handleOrderChange}
              canBeDeleted={canBeDeleted}
              canBeMoved={canBeMoved}
              handleAddChildren={handleAddChildren}
              handleOpenPdf={handleOpenPdf}
              formData={formData}
              elementIndex={elementIndex}
              pageCounter={pageCounter}
            />
          ) : null}
          <p
            className={` ${
              isFirstChildren == 1 ? "group-hover:hidden" : null
            } line-clamp-1  text-white`}
          >
            {/* Provisoire */}
            {setShowAddElementModal !== undefined
              ? formData.hours_duration + "h"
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
      <div
        className={` space-y-2 ml-1  2xl:ml-4 ${
          accordionState.includes(elementIndex) !== undefined &&
          accordionState.includes(elementIndex)
            ? "max-h-[10000px] grid"
            : " max-h-6 hidden"
        }`}
      >
        <button
          onClick={() => goToIndex("formation_general_parameters")}
          className={`  line-clamp-1 mt-2 text-left`}
        >
          Paramètres généraux
        </button>
        <button
          onClick={() => goToIndex("formation_pedagogie")}
          className={`  line-clamp-1  text-left`}
        >
          Pédagogie
        </button>
        <button
          onClick={() => goToIndex("formation_deploiement")}
          className={`  line-clamp-1 text-left `}
        >
          Déploiement
        </button>
        <button
          onClick={() => goToIndex("formation_perspective")}
          className={` line-clamp-1 text-left `}
        >
          Métiers et perspectives
        </button>
        {renderContentSidebar(
          formData.type.toLowerCase(),
          formData.link_object as any,
          isEditable,
          handleOrderChange,
          accordionState,
          toggleAccordion as any,
          elementIndex + "_link_object",
          true,
          isProgramProduct,
          goToIndex,
          setShowAddElementModal,
          handleAddChildren
        )}
      </div>
      {setShowAddElementModal !== undefined && isEditable ? (
        <AddSidebarElement
          id={formData["id"]}
          type="certification"
          setShowAddElementModal={setShowAddElementModal}
          isActive={actualFather == "certification"}
        />
      ) : null}
    </div>
  );
}
