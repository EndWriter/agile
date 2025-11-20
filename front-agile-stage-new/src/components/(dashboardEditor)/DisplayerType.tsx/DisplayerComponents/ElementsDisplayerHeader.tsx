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

export default function ElementsDisplayerHeader({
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
  durationFormData,
  handleChangeDurationForm,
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
  durationFormData?: DurationChapter<"module">;
  handleChangeDurationForm?: any;
  canBeMoved?: boolean;
  movementMaxLength?: number;
  canBeDeleted?: boolean;
  canBeHide?: boolean;
}) {
  const pathname = usePathname();
  const actualTab = pathname.split("/")[2];
  const isEditor = pathname.split("/")[3] == "editor";
  const [calculateDurationToShow, setCalculateDurationToShow] =
    useState<string>(
      findDurationToShow(type, actualTab, formData, durationFormData)
    );

  useEffect(() => {
    const result = findDurationToShow(
      type,
      actualTab,
      formData,
      durationFormData
    );
    setCalculateDurationToShow(result);
  }, [
    durationFormData,
    durationFormData?.value,
    formData["quarter_day_duration"],
    formData["hours_duration"],
    formData["duration"],
  ]);
  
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
            ? getIconByTypeAndPage(type, formData.link_object.type, formData.status)
            : type == "program_product"
            ? getIconByTypeAndPage("produit", formData.link_object.type, "valide")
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
        <span className="flex flex-row  items-center mr-10">
          {type !== "page" &&
          type == "programme" &&
          actualTab !== "certification" &&
          type === "page"
            ? "Page " + index
            : ""}
          {formData["link_object"] !== undefined &&
          formData["link_object"] !== null &&
          formData["link_object"]["link_object"] !== undefined &&
          formData["link_object"]["link_object"] !== null &&
          typeof formData["link_object"]["link_object"]["type"] == "string" &&
          (formData["link_object"]["type"].toUpperCase() == "CERTIFICATION" ||
            formData["link_object"]["type"].toUpperCase() == "BLOC") &&
          typeof formData["link_object"]["link_object"]["external_code"] ==
            "string"
            ? formData["link_object"]["link_object"]["external_code"]
            : null}
        </span>
        {typeof formData["external_code"] == "string"
            ? formData["external_code"]
        : null}
        {actualTab == "module" ||
        actualTab == "competence" ||
        actualTab == "bloc" ||
        actualTab == "certification" ? (
          <p className="font-semibold max-w-[150px] xl:max-w-[300px] truncate">
            {typeof formData["internal_code"] == "string"
              ? formData["internal_code"]
              : ""}
          </p>
        ) : null}
        <div></div>
        {/* Show the element duration only if the type is not  */}
        {
          <p className="font-semibold">
            {calculateDurationToShow ?? "0 heure"}
          </p>
        }
        <div>
          {(actualTab == "programme" && formData.is_visible) || true ? (
            <div className="flex flex-row items-center space-x-2">
              {type !== "file" &&
              type !== "stage" &&
              type !== "program_product" &&
              type !== "fiche_commerciale" ? (
                <>
                  <div className="hidden  flex-row items-center space-x-2 group-hover:flex">
                    {showEdit ? (
                      <button
                        type="button"
                        onClick={(e) =>
                          handleOpenEditModal !== undefined
                            ? handleOpenEditModal(e)
                            : null
                        }
                      >
                        <Edit className="w-5 h-5" />
                      </button>
                    ) : null}
                    {canBeMoved && formData["order"] >= -1 ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation(),
                            handleOrderChange != undefined
                              ? handleOrderChange(
                                  formData["id"],
                                  false,
                                  type == "fiche_commerciale"
                                )
                              : console.log("une erreur est survenue");
                        }}
                      >
                        <FaArrowUp className="w-4 h-4" />
                      </button>
                    ) : null}
                    {canBeMoved &&
                    formData["order"] <= (movementMaxLength as number) ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation(),
                            handleOrderChange != undefined
                              ? handleOrderChange(
                                  type === "file" || type == "program_product"
                                    ? index
                                    : formData["id"],
                                  true,
                                  type == "fiche_commerciale"
                                )
                              : console.log("une erreur est survenue");
                        }}
                      >
                        <FaArrowDown className="w-4 h-4" />
                      </button>
                    ) : null}
                    {actualTab === "programme" && canBeHide ? (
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
                            ? handleAddChildren(actualTab, "delete", [
                                formData["id"],
                              ])
                            : null;
                        }}
                      >
                        <BiTrash className="w-4 h-4" />
                      </button>
                    ) : null}
                  </div>
                  <MdKeyboardArrowUp
                    className={`${
                      accordionState[index] ? "rotate-0" : "rotate-180"
                    } transition-transform w-5 h-5`}
                  />
                </>
              ) : null}

              {type == "file" ||
              type == "stage" ||
              type == "program_product" ||
              type == "fiche_commerciale" ? (
                formData.is_visible !== undefined && formData.is_visible ? (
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
                      formData["section_order"] <=
                        (movementMaxLength as number) ? (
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
                              ? handleAddChildren(type, "delete", [
                                  index as any,
                                ])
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
                            ? handleOpenPdf(
                                index,
                                "programProduct_" + formData["id"]
                              )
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
                )
              ) : null}
            </div>
          ) : actualTab === "programme" &&
            isEditor &&
            type !== "program_product" ? (
            <div className="flex flex-row items-center space-x-2">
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
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
