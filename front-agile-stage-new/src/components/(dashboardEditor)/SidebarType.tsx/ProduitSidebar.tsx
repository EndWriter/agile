import { CertificationIcon } from "../../../../public/icons/fiches/CertificationIcon";
import BlocSidebar from "./BlocSidebar";
import { MdKeyboardArrowDown } from "react-icons/md";
import AddSidebarElement from "./AddSidebarElement";
import {
  BlocFormData,
  CertificationFormData,
  FormationFormData,
} from "@/components/(dashboard)/Modal/formsModal";
import { ProduitSidebarProps } from "@/interfaces/DisplayInterface";
import { HoverElementsSidebar } from "./HoverElementsSidebar";
import IcomoonReact from "icomoon-react";
import iconSet from "@/../../public/fonts/selection.json";
import { renderContentSidebar } from "../MultipleEditorSidebar";
import FormationDisplay from "@/components/(dashboard)/Formation/Edit/FormationDisplay";
import FormationSidebar from "./FormationSidebar";
import { getIconByTypeAndPage } from "@/utils/iconsFunctions";

export default function ProduitSidebar({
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
}: ProduitSidebarProps) {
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
          <div className="w-5 ">
            {getIconByTypeAndPage(
              "produit",
              formData.type,
              "publie",
              "h-5 w-5"
            )}
          </div>
          <a
            href={`#${elementIndex}`}
            className={` ${
              isFirstChildren == 1 ? "   group-hover:delay-200" : null
            } line-clamp-1  `}
          >
            {/* {formData["title"].length >= 15
              ? formData["title"].substring(0, 15) + "..."
              : formData["title"]} */}
            {formData["title"]}
          </a>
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
        className={` space-y-2 ml-1 2xl:ml-4 ${
          accordionState.includes(elementIndex) !== undefined &&
          accordionState.includes(elementIndex)
            ? "max-h-[10000px] grid"
            : " max-h-6 hidden"
        }`}
      >
        <button
          onClick={() => goToIndex("product_general_parameters")}
          className={`  line-clamp-1 mt-2 text-left`}
        >
          Paramètres généraux
        </button>
        <button
          onClick={() => goToIndex("product_price")}
          className={` line-clamp-1 text-left `}
        >
          Prix et financement
        </button>
        <button
          onClick={() => goToIndex("product_description")}
          className={`  line-clamp-1 text-left`}
        >
          Description du produit
        </button>
        <button
          onClick={() => goToIndex("product_publication")}
          className={`  line-clamp-1 text-left `}
        >
          Publication
        </button>
        <FormationSidebar
          formData={formData.link_object as FormationFormData}
          accordionState={accordionState}
          elementIndex={(elementIndex + "_formation_0") as any}
          toggleAccordion={toggleAccordion}
          isFirstChildren={0}
          handleAddChildren={handleAddChildren}
          handleOrderChange={handleOrderChange}
          pageCounter={pageCounter}
          key={elementIndex}
          handleOpenPdf={handleOpenPdf}
          canBeDeleted={pageCounter !== undefined ? true : false}
          canBeMoved={pageCounter !== undefined ? true : false}
          actualFather={isProgramProduct ? "program_product" : "produit"}
          movementMaxLength={isProgramProduct ? 35 : 0}
          isEditable={isEditable}
          isProgramProduct={isProgramProduct}
          goToIndex={goToIndex}
        />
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
