import { KeyboardEvent } from "react";
import { FaArrowDown, FaArrowUp } from "react-icons/fa6";
import { MdKeyboardArrowUp } from "react-icons/md";
import { getTypeIcon } from "@/utils/iconsFunctions";
import iconSet from "@/../public/fonts/selection.json";

import { findTypeOf } from "@/utils/typeHandler/findTypeOf";
import IcomoonReact from "icomoon-react";
import { BiTrash } from "react-icons/bi";
import { usePathname } from "next/navigation";
import { PageChapterType } from "@/components/(dashboard)/TableKitCommercial/interfaceKit";
import { Open } from "../../../../../../public/icons/rowCrud/Open";
import { Hide } from "../../../../../../public/icons/editor/Hide";
import Tooltip from "@/utils/tooltip/tooltip";

export default function KitCommercialHeader({
  toggleAccordion,
  index,
  type,
  formData,
  showEdit,
  handleChange,
  accordionState,
  handleOpenEditModal,
  handleOrderChange,
  handleOpenPdf,
  canBeMoved,
  movementMaxLength,
  canBeDeleted,
  handleAddChildren,
  programIndex,
  handleChangeVisibility,
  isVisible,
  canBeHide,
}: {
  index: number;
  toggleAccordion: Function;
  type?: any;
  formData: PageChapterType<any>;
  showEdit?: boolean;
  handleChange?: any;
  accordionState?: any;
  handleOpenEditModal?: Function;
  handleAddChildren?: (
    type: string,
    mode: string,
    idToDelete?: number[]
  ) => void;
  handleChangeVisibility?: (type: string, id: string) => void;
  handleOrderChange?: (
    id: number,
    positif: boolean,
    isCommercialChapter?: boolean
  ) => void;
  handleOpenPdf?: (index: string) => void;
  canBeMoved?: boolean;
  movementMaxLength?: number;
  canBeDeleted?: boolean;
  programIndex?: string;
  isVisible?: boolean;
  canBeHide?: boolean;
}) {
  const pathname = usePathname();
  const actualTab = pathname.split("/")[2];
  const isEditor = pathname.split("/")[3] == "editor";

  let showElement = true;
  // If is visibleis set, we are in program and we need to verify if the page is hidden or not
  if (isVisible !== undefined) {
    showElement = isVisible;
  }
  return (
    <div
      tabIndex={0}
      onClick={() => toggleAccordion(programIndex || "page_" + index)}
      onKeyDown={(e: KeyboardEvent<HTMLDivElement>) =>
        e.key === "Enter" ? toggleAccordion(index) : null
      }
      className={` flex group justify-between cursor-pointer items-center w-full px-2 py-1 text-left font-medium text-uimm-gray-1 rounded-md bg-uimm-white`}
    >
      <div className="flex flex-row items-center max-w-[85%] truncate space-x-2">
        {type !== "program_product"
          ? getTypeIcon(type)
          : getTypeIcon(findTypeOf(formData["type"], false, false))}
        <span className="flex flex-row  items-center">
          {formData.page_title}
        </span>
      </div>

      <div className="flex flex-row items-center space-x-2">
        {/* Show all possibles actions is element is visible */}
        {showElement ? (
          <>
            <div className="hidden flex-row items-center space-x-2 group-hover:flex">
              {canBeMoved && typeof movementMaxLength == "number" ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation(),
                      handleOrderChange != undefined
                        ? handleOrderChange(
                            programIndex || (index as any),
                            false,
                            true
                          )
                        : console.log("une erreur est survenure");
                  }}
                >
                  <FaArrowUp className="w-4 h-4" />
                </button>
              ) : null}
              {canBeMoved && typeof movementMaxLength == "number" ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation(),
                      handleOrderChange != undefined
                        ? handleOrderChange(
                            (programIndex as any) || index,
                            true,
                            true
                          )
                        : console.log("une erreur est survenure");
                  }}
                >
                  <FaArrowDown className="w-4 h-4" />
                </button>
              ) : null}
              {!canBeDeleted && !canBeMoved && handleOpenPdf !== undefined ? (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOpenPdf !== undefined
                      ? handleOpenPdf(index as any)
                      : null;
                  }}
                  type="button"
                >
                  <IcomoonReact
                    icon="PDF-rempli"
                    iconSet={iconSet}
                    className="w-[17px] h-[17px] mb-0.5"
                  />
                </button>
              ) : null}
              {handleChangeVisibility !== undefined ? (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleChangeVisibility !== undefined
                      ? handleChangeVisibility(type, programIndex as string)
                      : null;
                  }}
                  type="button"
                >
                  <Hide className="w-4 h-4" fillcolor="black" />
                </button>
              ) : null}
              {canBeDeleted ? (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddChildren !== undefined
                      ? handleAddChildren("fiche-commerciale", "delete", [
                          programIndex || index - 2,
                        ] as any)
                      : null;
                  }}
                  type="button"
                >
                  <BiTrash className="w-4 h-4" />
                </button>
              ) : null}
            </div>
            <MdKeyboardArrowUp
              className={`${
                accordionState.includes(index) ? "rotate-0" : "rotate-180"
              } transition-transform w-5 h-5`}
            />
          </>
        ) : handleChangeVisibility !== undefined ? (
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleChangeVisibility !== undefined
                ? handleChangeVisibility(type, programIndex as string)
                : null;
            }}
          >
            <Open className="w-5 h-5" fillcolor="black" />
          </button>
        ) : null}
      </div>
    </div>
  );
}
