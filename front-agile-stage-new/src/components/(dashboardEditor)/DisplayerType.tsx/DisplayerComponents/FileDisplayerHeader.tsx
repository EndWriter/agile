import InputModal from "@/components/(dashboard)/Modal/inputType/InputModal";
import { ChangeEventHandler, KeyboardEvent, useEffect, useState } from "react";
import { Edit } from "../../../../../public/icons/rowCrud/Edit";
import { FaArrowDown, FaArrowUp } from "react-icons/fa6";
import { MdKeyboardArrowUp } from "react-icons/md";
import { useAuth } from "@/context/AuthContext";
import { getIconByTypeAndPage, getTypeIcon } from "@/utils/iconsFunctions";
import iconSet from "@/../public/fonts/selection.json";

import { Hide } from "../../../../../public/icons/editor/Hide";
import { Open } from "../../../../../public/icons/rowCrud/Open";
import { findTypeOf } from "@/utils/typeHandler/findTypeOf";
import IcomoonReact from "icomoon-react";
import { BiTrash } from "react-icons/bi";
import { usePathname } from "next/navigation";
import {
  DurationChapter,
  DurationFormData,
} from "@/components/(dashboard)/Modal/formsModal";
import { findTypeByChildren } from "@/utils/findTypeByChildren";
import { findDurationToShow } from "@/utils/editor/page/findDurationToShow";

export default function FileDisplayerHeader({
  toggleAccordion,
  index,
  type,
  formData,
  showEdit,
  handleChange,
  accordionState,
  handleOpenEditModal,
  handleAddChildren,
  handleOrderChange,
  handleChangeVisibility,
  handleOpenPdf,
  canBeMoved,
  movementMaxLength,
  canBeDeleted,
  canBeHide,
}: {
  index: string;
  toggleAccordion: Function;
  type?: any;
  formData: any;
  showEdit?: boolean;
  handleChange?: any;
  accordionState?: any;
  handleOpenEditModal?: Function;
  handleAddChildren?: (
    type: string,
    mode: string,
    idToDelete?: number[]
  ) => void;
  handleOrderChange?: (
    id: number,
    positif: boolean,
    isCommercialChapter?: boolean
  ) => void;
  handleChangeVisibility?: (type: string, id: string) => void;
  handleOpenPdf?: (index: string, id: string) => void;
  canBeMoved?: boolean;
  movementMaxLength?: number;
  canBeDeleted?: boolean;
  canBeHide?: boolean;
}) {
  const pathname = usePathname();
  const actualTab = pathname.split("/")[2];
  const isEditor = pathname.split("/")[3] == "editor";

  return (
    <div
      tabIndex={0}
      onClick={() => toggleAccordion(index)}
      onKeyDown={(e: KeyboardEvent<HTMLDivElement>) =>
        e.key === "Enter" ? toggleAccordion(index) : null
      }
      className={` flex group justify-between cursor-pointer items-center w-auto px-2 py-1 text-left font-medium text-uimm-gray-1 rounded-md bg-uimm-white`}
    >
      <div className="flex flex-row items-center max-w-[85%] truncate space-x-2">
        <div>
          {type !== "program_product" &&
          type !== "product" &&
          type !== "formation"
            ? getTypeIcon(findTypeOf(type, false, false))
            : type == "product" || type == "formation"
            ? getIconByTypeAndPage(type, formData.type, formData.status)
            : getTypeIcon(
                findTypeOf(formData.link_object["type"], false, false)
              )}
        </div>
        <span className="flex flex-row truncate max-w-[calc(30vw)] xl:max-w-[calc(40vw)] items-center">
          {formData !== undefined &&
          formData["title"] !== undefined &&
          type !== "page"
            ? formData["title"]
            : type === "page"
            ? "Page " + index
            : "Module ajouté"}
        </span>
      </div>
      <div className="flex flex-row items-center space-x-2">
        {formData.is_visible !== undefined && formData.is_visible ? (
          <>
            <div className="hidden  flex-row items-center space-x-2 group-hover:flex">
              {canBeMoved && formData["section_order"] >= -1 ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation(),
                      handleOrderChange != undefined
                        ? handleOrderChange(
                            type === "file" ||
                              type == "program_product" ||
                              type == "fiche_commerciale"
                              ? index
                              : formData["id"],
                            false,
                            type == "fiche_commerciale"
                          )
                        : console.log("une erreur est survenure");
                  }}
                >
                  <FaArrowUp className="w-4 h-4" />
                </button>
              ) : null}
              {canBeMoved &&
              formData["section_order"] <= (movementMaxLength as number) ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation(),
                      handleOrderChange != undefined
                        ? handleOrderChange(
                            type === "file" ||
                              type == "program_product" ||
                              type == "fiche_commerciale"
                              ? index
                              : formData["id"],
                            true,
                            type == "fiche_commerciale"
                          )
                        : console.log("une erreur est survenure");
                  }}
                >
                  <FaArrowDown className="w-4 h-4" />
                </button>
              ) : null}
              {canBeHide ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleChangeVisibility !== undefined
                      ? handleChangeVisibility(type, index)
                      : null;
                  }}
                >
                  <Hide className="w-4 h-4" />
                </button>
              ) : null}
              {canBeDeleted ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddChildren !== undefined
                      ? handleAddChildren(type, "delete", [index as any])
                      : null;
                  }}
                >
                  <BiTrash className="w-4 h-4" />
                </button>
              ) : null}
            </div>
            {handleOpenPdf !== undefined ? (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleOpenPdf !== undefined
                    ? handleOpenPdf(index, "programProduct_" + formData["id"])
                    : null;
                }}
              >
                <IcomoonReact
                  icon="PDF-rempli"
                  iconSet={iconSet}
                  className="w-[17px] h-[17px] mb-0.5"
                />
              </button>
            ) : null}
            <MdKeyboardArrowUp
              className={`${
                accordionState[index] ? "rotate-0" : "rotate-180"
              } transition-transform w-5 h-5`}
            />
          </>
        ) : (
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleChangeVisibility !== undefined
                ? handleChangeVisibility(type, index)
                : null;
            }}
          >
            <Open className="w-6 h-6" fillcolor="black " />
          </button>
        )}
      </div>
    </div>
  );
}
