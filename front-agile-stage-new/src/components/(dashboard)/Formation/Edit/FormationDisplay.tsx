import {
  ChangeEventHandler,
  Dispatch,
  MouseEvent,
  SetStateAction,
  useState,
} from "react";
import { DurationChapter, FormationFormData } from "../../Modal/formsModal";
import ElementsDisplayerHeader from "@/components/(dashboardEditor)/DisplayerType.tsx/DisplayerComponents/ElementsDisplayerHeader";
import FormationForm from "../Create/FormationForm";
import { useSession } from "next-auth/react";
import { User } from "next-auth";
import GeneralParameters from "../Create/Stepper/GeneralParameters";
import Pedagogie from "../Create/Stepper/Pedagogie";
import Deploiement from "../Create/Stepper/Deploiement";
import WorkAndPerspective from "../Create/Stepper/WorkAndPerspective";
import LinkObjectDisplayer from "../Create/LinkObjectDisplayer";

export default function FormationDisplay({
  toggleAccordion,
  formData,
  handleChange,
  accordionState,
  indexProduit,
  isEditable,
  handleAddChildren,
  isProgramProduct,
  handleOrderChange,
  handleChangeVisibility,
  handleOpenPdf,
  durationFormData,
  handleChangeDurationForm,
  setBlockRequest,
  canBeDeleted,
  isSimilarProduct,
  movementMaxLength,
  showValue,
}: {
  toggleAccordion: Function;
  formData: FormationFormData;
  handleChange: ChangeEventHandler<
    HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
  >;
  accordionState: string[];
  indexProduit: string;
  isEditable: boolean;
  durationFormData?: DurationChapter<any>;
  handleAddChildren?: (
    type: string,
    mode: string,
    idToDelete?: number[]
  ) => void;
  isProgramProduct?: boolean;
  handleOrderChange?: (id: number, positif: boolean) => void;
  handleChangeVisibility?: (type: string, id: string) => void;
  handleOpenPdf?: (index: string) => void;
  handleChangeDurationForm?: ChangeEventHandler<HTMLInputElement>;
  mode?: string;
  setBlockRequest?: Dispatch<SetStateAction<boolean>>;
  canBeDeleted?: boolean;
  isSimilarProduct?: boolean;
  movementMaxLength?: number;
  showValue: boolean;
}) {
  const [isOpenEditModal, setIsOpenEditModal] = useState(false);
  const handleOpenEditModal = (
    e: MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    e.stopPropagation();
    setIsOpenEditModal(true);
  };
  const session = useSession();
  const user = session?.data?.user;
  // ${(formData as any).is_visible !== undefined && (formData as any).is_visible == false ? 'opacity-50' : ''}

  // Determine visibility to apply visual modifications, apply only in product in program
  let isVisible = true;
  if (isProgramProduct) {
    isVisible =
      (formData as any).is_visible !== undefined
        ? (formData as any).is_visible
        : true;
    (formData as any)["section_order"] = (formData as any)["order"];
  }
  return (
    <div
      id={indexProduit}
      className={` ${
        isVisible ? "" : "opacity-50"
      } border border-uimm-gray-1 transition-all w-full bg-uimm-white text-black rounded-md list-none px-2 py-1`}
    >
      <ElementsDisplayerHeader
        index={indexProduit}
        toggleAccordion={toggleAccordion}
        accordionState={accordionState}
        handleChange={handleChange}
        type={isProgramProduct ? "program_product" : "formation"}
        formData={formData}
        handleOpenEditModal={handleOpenEditModal}
        handleAddChildren={handleAddChildren}
        handleOrderChange={handleOrderChange}
        handleChangeVisibility={handleChangeVisibility}
        handleOpenPdf={handleOpenPdf}
        canBeDeleted={
          (isProgramProduct && isEditable) || isSimilarProduct || canBeDeleted
            ? true
            : false
        }
        canBeMoved={isProgramProduct && isEditable ? true : false}
        canBeHide={isProgramProduct && isEditable ? true : false}
        movementMaxLength={movementMaxLength}
        durationFormData={durationFormData as any}
      />
      <div
        className={`px-2 transition-all linear ${
          accordionState.includes(indexProduit) && isVisible
            ? "max-h-[30000px]"
            : " max-h-6"
        }`}
      >
        <div
          className={`space-y-4 pb-4 transition-all ${
            accordionState.includes(indexProduit) && isVisible
              ? "opacity-100 block"
              : "opacity-0 hidden"
          }`}
        >
          <div className="grid space-y-4 mt-4">
            <GeneralParameters
              formData={formData}
              handleChange={handleChange}
              isEditable={isEditable}
              setBlockRequest={setBlockRequest as any}
            />
            <Pedagogie
              formData={formData}
              handleChange={handleChange}
              isEditable={isEditable}
              pedagogieForm={formData.fields.slice(0, 7) as any}
              setBlockRequest={setBlockRequest as any}
            />
            <Deploiement
              formData={formData}
              handleChange={handleChange}
              isEditable={isEditable}
              deploiementForm={formData.fields.slice(7, 14) as any}
              setBlockRequest={setBlockRequest as any}
            />
            <WorkAndPerspective
              formData={formData}
              handleChange={handleChange}
              isEditable={isEditable}
              workAndPerspectiveForm={formData.fields.slice(14, 22) as any}
              setBlockRequest={setBlockRequest as any}
            />
            <LinkObjectDisplayer
              itemLoading={false}
              type={formData["type"]}
              showValue={showValue}
              toggleAccordion={toggleAccordion}
              linkObject={formData["link_object"]}
              accordionState={accordionState}
              handleChange={handleChange}
              handleChangeVisibility={handleChangeVisibility}
              indexFormation={indexProduit + "_link_object"}
              durationFormData={durationFormData as any}
              isProgramProduct={isProgramProduct}
              canBeHide={isProgramProduct ? true : false}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
