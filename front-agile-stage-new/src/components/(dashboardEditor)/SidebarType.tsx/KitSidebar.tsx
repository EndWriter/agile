import { FaArrowDown, FaArrowUp } from "react-icons/fa6";
import { KitExamples } from "../DisplayerType.tsx/DisplayerInterfaces";
import { BiTrash } from "react-icons/bi";
import { MdKeyboardArrowDown } from "react-icons/md";
import IcomoonReact from "icomoon-react";
import iconSet from "../../../../public/fonts/selection.json";
import { SidebarProps } from "@/interfaces/DisplayInterface";
import { formModalKit } from "@/components/(dashboard)/TableKitCommercial/interfaceKit";
import AddSidebarElement from "./AddSidebarElement";
import { KitFormData } from "@/components/(dashboard)/Modal/formsModal";

export default function KitSidebar({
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
}: SidebarProps) {
  return (
    <div
      className={`grid relative  ${
        actualFather === "fiche-commerciale" ? "group/father" : "group/under"
      } `}
    >
      <div
        className={` space-y-2
         
          ${
            accordionState.includes(elementIndex)
              ? "max-h-[10000px]"
              : " max-h-6"
          }`}
      >
        <div className="flex group justify-between">
          <div className="flex space-x-2 items-center">
            <IcomoonReact
              icon="folder"
              iconSet={iconSet}
              className="w-5 h-5"
              color="white"
            />
            <p
              className={` ${
                isFirstChildren == 1
                  ? "group-hover:truncate group-hover:w-6 xl:group-hover:w-12 2xl:group-hover:w-16"
                  : null
              } `}
            >
              {formData.title.length >= 15
                ? formData.title.substring(0, 15) + "..."
                : formData.title}
            </p>
          </div>
          <div className="flex flex-row items-center">
            {elementIndex ? (
              <div className="group-hover:flex hidden flex-row items-center space-x-1 xl:space-x-2">
                <button>
                  <FaArrowUp className="w-4 h-4" />
                </button>
                <button>
                  <FaArrowDown className="w-4 h-4" />
                </button>
              </div>
            ) : null}
            <button onClick={() => toggleAccordion(elementIndex)}>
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
          className={` space-y-2 ml-2 2xl:ml-4 ${
            accordionState.includes(elementIndex) ? "grid " : "hidden"
          }`}
        >
          {(formData as KitFormData).pages.map((page, index) => (
            <div key={index} className="flex-row justify-between flex">
              <div className="flex flex-row space-x-2 items-center">
                <IcomoonReact
                  icon="text-box-outline"
                  iconSet={iconSet}
                  className="w-5 h-5"
                  color="white"
                />
                <p>{page.page_title || "Titre non défini"}</p>
              </div>
              <p>{index + 1}</p>
            </div>
          ))}
        </div>
        {setShowAddElementModal !== undefined && isEditable ? (
          <AddSidebarElement
            id={0}
            type="fiche-commerciale"
            setShowAddElementModal={setShowAddElementModal}
            isActive={actualFather == "fiche-commerciale"}
          />
        ) : null}
      </div>
    </div>
  );
}
