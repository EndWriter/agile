import { CertificationIcon } from "../../../../public/icons/fiches/CertificationIcon";
import BlocSidebar from "./BlocSidebar";
import { MdKeyboardArrowDown } from "react-icons/md";
import AddSidebarElement from "./AddSidebarElement";
import {
  BlocFormData,
  CertificationFormData,
} from "@/components/(dashboard)/Modal/formsModal";
import { SidebarProps } from "@/interfaces/DisplayInterface";
import { HoverElementsSidebar } from "./HoverElementsSidebar";
import IcomoonReact from "icomoon-react";
import iconSet from "@/../../public/fonts/selection.json";

export default function CertificationSidebar({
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
  canBeHide,
  goToIndex,
}: SidebarProps) {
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
          <IcomoonReact
            iconSet={iconSet}
            icon={
              actualFather !== "program_product"
                ? "certification"
                : "produit-certification"
            }
            className=" w-5 h-5 flex-shrink-0"
            color="#ffff"
          />
          <button
            onClick={(e) => {
              goToIndex(elementIndex);
            }}
            className={` ${
              isFirstChildren == 1 ? "   group-hover:delay-200" : ""
            } line-clamp-1 text-left `}
          >
            {/* {formData["title"].length >= 15
              ? formData["title"].substring(0, 15) + "..."
              : formData["title"]} */}
            {formData["title"]}
          </button>
        </div>
        <div className="flex flex-row ml-auto">
          {(actualFather == "produit" && isEditable) ||
          (actualFather == "program_product" && isEditable) ? (
            <HoverElementsSidebar
              handleChangeVisibility={handleChangeVisibility}
              handleOrderChange={handleOrderChange}
              canBeDeleted={canBeDeleted}
              canBeMoved={canBeMoved}
              handleAddChildren={handleAddChildren}
              handleOpenPdf={handleOpenPdf}
              formData={formData as CertificationFormData}
              elementIndex={elementIndex}
              pageCounter={pageCounter}
              canBeHide={canBeHide}
            />
          ) : null}
          <p
            className={` ${
              isFirstChildren == 1 ? "group-hover:hidden" : null
            } line-clamp-1  text-white`}
          >
            {/* Provisoire */}
            {setShowAddElementModal !== undefined
              ? ((formData as CertificationFormData)[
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
      <div
        className={` space-y-2 ml-1 2xl:ml-4 ${
          accordionState.includes(elementIndex) !== undefined &&
          accordionState.includes(elementIndex)
            ? "max-h-[10000px] grid"
            : " max-h-6 hidden"
        }`}
      >
        <div className="grid gap-2 py-1">
          {(formData as CertificationFormData)["blocs"] !== undefined &&
          (formData as CertificationFormData)["blocs"] !== null &&
          (formData as CertificationFormData)["blocs"].length > 0
            ? (formData as CertificationFormData)["blocs"].map(
                (bloc, index) => (
                  <BlocSidebar
                    setShowAddElementModal={setShowAddElementModal}
                    formData={bloc as BlocFormData}
                    key={index}
                    toggleAccordion={toggleAccordion}
                    accordionState={accordionState}
                    elementIndex={elementIndex + "_block_" + index}
                    isFirstChildren={isFirstChildren + 1}
                    handleAddChildren={handleAddChildren}
                    handleOrderChange={handleOrderChange}
                    isEditable={isEditable}
                    pageCounter={
                      pageCounter !== undefined
                        ? pageCounter + index
                        : undefined
                    }
                    handleChangeVisibility={handleChangeVisibility}
                    movementMaxLength={
                      (formData as CertificationFormData)["blocs"].length
                    }
                    canBeDeleted={
                      actualFather == "certification" ? true : false
                    }
                    canBeMoved={actualFather == "certification" ? true : false}
                    actualFather={actualFather}
                    canBeHide={canBeHide}
                    goToIndex={goToIndex}
                  />
                )
              )
            : null}
        </div>
      </div>
      {setShowAddElementModal !== undefined && isEditable ? (
        <AddSidebarElement
          id={(formData as CertificationFormData)["id"]}
          type="certification"
          setShowAddElementModal={setShowAddElementModal}
          isActive={actualFather == "certification"}
        />
      ) : null}
    </div>
  );
}
