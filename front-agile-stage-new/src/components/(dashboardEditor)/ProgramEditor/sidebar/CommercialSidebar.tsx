import { FaArrowDown, FaArrowUp } from "react-icons/fa";
import { BiTrash } from "react-icons/bi";
import { ModuleFormData } from "@/components/(dashboard)/Modal/formsModal";
import { Dispatch, SetStateAction } from "react";
import { File } from "../../../../../public/icons/editor/File";
import {
  Commercial,
  EditorProgrammeFormData,
  FreePage1,
  FreePage2,
  FreePage3,
} from "../ProgramTypes";
import { Hide } from "../../../../../public/icons/editor/Hide";
import { Open } from "../../../../../public/icons/rowCrud/Open";
import iconSet from "@/../public/fonts/selection.json";
import IcomoonReact from "icomoon-react";
import Tooltip from "@/utils/tooltip/tooltip";

export default function CommercialSidebar({
  formData,
  sectionIndex,
  toggleAccordion,
  handleOrderChange,
  handleChangeVisibility,
  pageCounter,
  handleOpenPdf,
  isEditable,
  handleAddChildren,
  canBeDeleted,
  goToIndex,
}: {
  formData: FreePage1 | FreePage2 | FreePage3 | Commercial;
  sectionIndex: string;
  toggleAccordion: (path: string) => void;
  handleOrderChange: (id: number, positif: boolean) => void;
  handleChangeVisibility: (type: string, id: string) => void;
  pageCounter: number;
  handleOpenPdf: (index: string, id?: number) => void;
  isEditable: boolean;
  handleAddChildren: (
    type: string,
    mode: string,
    idToDelete?: number[]
  ) => void;
  canBeDeleted?: boolean;
  goToIndex: (path: string) => void;
}) {
  return (
    <div
      // style={{ order: formData["order"] }}
      className={` ${
        !formData.is_visible ? "opacity-50" : null
      } group relative mt-0`}
    >
      <div className={`flex justify-between `}>
        <div className="flex space-x-2 text-white items-center">
          <IcomoonReact
            icon="fiche-commerciale"
            iconSet={iconSet}
            className="w-5 h-5 flex-shrink-0"
            color="white"
          />

          <button
            onClick={(e) => {
              goToIndex !== undefined ? goToIndex(sectionIndex) : null;
            }}
            className={` line-clamp-1 group-hover:truncate group-hover:w-6 xl:group-hover:w-12 2xl:group-hover:w-16 group-hover:delay-200 text-left`}
          >
            {/* {formData["title"].length >= 15
              ? formData["title"].substring(0, 15) + "..."
              : formData["title"]} */}
            {formData["title"]}
          </button>
        </div>
        {formData.is_visible ? (
          <div className="flex flex-row ">
            <div className="group-hover:flex hidden mr-1 2xl:mr-2 flex-row items-center space-x-1 2xl:space-x-2">
              {isEditable ? (
                <>
                  <button
                    onClick={() =>
                      handleOrderChange(sectionIndex as any, false)
                    }
                  >
                    <FaArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleOrderChange(sectionIndex as any, true)}
                  >
                    <FaArrowDown className="w-4 h-4" />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleChangeVisibility !== undefined
                        ? handleChangeVisibility(
                            "fiche_commerciale",
                            sectionIndex
                          )
                        : null;
                    }}
                  >
                    <Hide className="w-4 h-4" fillcolor="white" />
                  </button>
                  {canBeDeleted ? (
                    <Tooltip text="Supprimer">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddChildren !== undefined
                            ? handleAddChildren("commercial", "delete", [
                                sectionIndex,
                              ] as any)
                            : null;
                        }}
                      >
                        <BiTrash className="w-4 h-4" />
                      </button>
                    </Tooltip>
                  ) : null}
                </>
              ) : null}
              {/* <Tooltip text="Afficher le pdf">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOpenPdf !== undefined
                      ? handleOpenPdf(
                          sectionIndex,
                          ("commercial_" + (formData as any).id) as any
                        )
                      : null;
                  }}
                >
                  <IcomoonReact
                    icon="PDF-rempli"
                    color="white"
                    iconSet={iconSet}
                    className="w-[17px] h-[17px] mb-0.5 !text-uimm-white"
                  />
                </button>
              </Tooltip> */}
            </div>
            {/* <p className={` text-white`}>{pageCounter}</p> */}
          </div>
        ) : (
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleChangeVisibility !== undefined
                ? handleChangeVisibility("fiche_commerciale", sectionIndex)
                : null;
            }}
          >
            <Open className="w-5 h-5" fillcolor="white" />
          </button>
        )}
      </div>
    </div>
  );
}
