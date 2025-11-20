import IcomoonReact from "icomoon-react";
import { BiTrash } from "react-icons/bi";
import { FaArrowDown, FaArrowUp } from "react-icons/fa6";
import iconSet from "@/../public/fonts/selection.json";
import { SidebarProps } from "@/interfaces/DisplayInterface";
import {
  BlocFormData,
  CertificationFormData,
  CompetenceFormData,
  FormationFormData,
  ModuleFormData,
  ProduitFormData,
} from "@/components/(dashboard)/Modal/formsModal";
import Tooltip from "@/utils/tooltip/tooltip";
import { Hide } from "../../../../public/icons/editor/Hide";
import { findTypeByChildren } from "@/utils/findTypeByChildren";

export const HoverElementsSidebar = ({
  formData,
  handleOrderChange,
  pageCounter,
  elementIndex,
  movementMaxLength,
  handleOpenPdf,
  canBeDeleted,
  canBeMoved,
  handleAddChildren,
  canBeHide,
  handleChangeVisibility,
}: {
  formData:
    | CompetenceFormData
    | BlocFormData
    | CertificationFormData
    | ModuleFormData
    | FormationFormData
    | ProduitFormData;
  elementIndex: string;
  handleAddChildren?: (
    type: string,
    mode: string,
    idToDelete?: number[]
  ) => void;
  handleOrderChange: (id: number, positif: boolean) => void;
  pageCounter?: number;
  handleChangeVisibility?: (type: string, id: string) => void;
  handleOpenPdf?: (index: string, id: string) => void;
  canBeMoved?: boolean;
  movementMaxLength?: number;
  canBeDeleted?: boolean;
  canBeHide?: boolean;
}) => {
  return (
    <div className="group-hover/under:flex hidden flex-row items-center space-x-1 xl:space-x-2">
      {canBeMoved &&
      ((formData as any)["order"] >= -1 || handleOpenPdf !== undefined) ? (
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleOrderChange(
              pageCounter == undefined
                ? (formData as any)["id"]
                : (elementIndex as any),
              false
            );
          }}
        >
          <FaArrowUp className="w-4 h-4" />
        </button>
      ) : null}
      {canBeMoved &&
      ((formData as any)["order"] <= (movementMaxLength as number) ||
        handleOpenPdf !== undefined) ? (
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleOrderChange(
              pageCounter == undefined
                ? (formData as any)["id"]
                : (elementIndex as any),
              true
            );
          }}
        >
          <FaArrowDown className="w-4 h-4" />
        </button>
      ) : null}
      {handleOpenPdf !== undefined ? (
        <Tooltip text="Afficher le pdf">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleOpenPdf !== undefined
                ? handleOpenPdf(
                    elementIndex,
                    "programProduct_" + formData["id"]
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
        </Tooltip>
      ) : null}
      {canBeDeleted ? (
        <Tooltip text="Supprimer">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleAddChildren !== undefined
                ? handleAddChildren("type", "delete", [
                    pageCounter == undefined
                      ? (formData as any)["id"]
                      : elementIndex,
                  ] as any)
                : null;
            }}
          >
            <BiTrash className="w-4 h-4" />
          </button>
        </Tooltip>
      ) : null}
      {/* {canBeHide ? (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleChangeVisibility !== undefined
              ? handleChangeVisibility(
                  findTypeByChildren(formData),
                  elementIndex
                )
              : null;
          }}
        >
          <Hide className="w-4 h-4" fillcolor="white" />
        </button>
      ) : null} */}
    </div>
  );
};
