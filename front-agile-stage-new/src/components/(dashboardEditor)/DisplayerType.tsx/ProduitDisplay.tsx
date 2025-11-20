"use client";
import {
  ChangeEventHandler,
  Dispatch,
  MouseEvent,
  SetStateAction,
  useState,
} from "react";

import ElementsDisplayerHeader from "./DisplayerComponents/ElementsDisplayerHeader";
import {
  DurationChapter,
  FormationFormData,
  ModuleFormData,
  ProduitFormData,
} from "@/components/(dashboard)/Modal/formsModal";
import ProduitEditor from "@/components/(dashboard)/Produit/Create/ProduitEditor";
import { useSession } from "next-auth/react";
import { User } from "next-auth";
import ProductGeneralParameters from "@/components/(dashboard)/Produit/Create/stepper/ProductGeneralParameters";
import Price from "@/components/(dashboard)/Produit/Create/stepper/Price";
import Description from "@/components/(dashboard)/Produit/Create/stepper/Description";
import Publication from "@/components/(dashboard)/Produit/Create/stepper/Publication";
import FormationDisplay from "@/components/(dashboard)/Formation/Edit/FormationDisplay";
import ProduitViewer from "@/components/(dashboard)/Modal/Create/ProduitSteps/ProduitViewer";

export default function ProduitDisplay({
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
  actualFather,
}: {
  toggleAccordion: Function;
  formData: ProduitFormData;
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
  actualFather?: string;
  showValue: boolean;
}) {
  const [isOpenEditModal, setIsOpenEditModal] = useState(false);
  const handleOpenEditModal = (
    e: MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    e.stopPropagation();
    setIsOpenEditModal(true);
  };
  // boolean to active the custom offer
  let customOffer = false;

  // Check if the conditions are complete to active the custom_offer check
  // Required : element linked of type object and hour_duration contain a value
  if (formData.link_object?.type == "MODULE") {
    const module_element = formData.link_object.link_object as ModuleFormData;
    if (
      module_element.hours_duration !== undefined &&
      typeof module_element.hours_duration == "number" &&
      module_element.hours_duration > 0
    ) {
      customOffer = true;
    }
  }
  const session = useSession();
  const user: User = session?.data?.user as User;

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
        type={isProgramProduct ? "program_product" : "product"}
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
        className={`px-2  transition-all linear ${
          accordionState.includes(indexProduit) && isVisible
            ? "max-h-[30000px]"
            : " max-h-6"
        }`}
      >
        <div
          className={`space-y-4 mt-2 pb-4 transition-all ${
            accordionState.includes(indexProduit) && isVisible
              ? "opacity-100 block"
              : "opacity-0 hidden"
          }`}
        >
          {isProgramProduct ? (
            <ProduitViewer
              key={indexProduit}
              formData={formData}
              toggleAccordion={toggleAccordion}
              accordionState={accordionState}
              handleChange={handleChange}
              indexProduit={indexProduit}
              isEditable={isEditable}
              isProgramProduct={true}
              handleChangeVisibility={
                isEditable ? handleChangeVisibility : undefined
              }
              similarProductsLoading={false}
              itemLoading={false}
              handleOpenPdf={handleOpenPdf}
              handleAddChildren={handleAddChildren}
              durationFormData={durationFormData as any}
              user={user}
            />
          ) : (
            <>
              <div className="grid gap-4">
                <ProductGeneralParameters
                  formData={formData as ProduitFormData}
                  handleChange={handleChange}
                  isEditable={isEditable}
                  setBlockRequest={
                    setBlockRequest as Dispatch<SetStateAction<boolean>>
                  }
                  actualFather={actualFather}
                />
                <Price
                  handleChange={handleChange}
                  formData={formData}
                  isEditable={isEditable}
                  priceForm={formData.fields.slice(0, 4) as any}
                  setBlockRequest={
                    setBlockRequest as Dispatch<SetStateAction<boolean>>
                  }
                  customOffer={customOffer}
                />
                <Description
                  handleChange={handleChange}
                  formData={formData}
                  isEditable={isEditable}
                  descriptionForm={formData.fields.slice(4, 14) as any}
                  setBlockRequest={
                    setBlockRequest as Dispatch<SetStateAction<boolean>>
                  }
                />
              </div>
              {!isSimilarProduct && !isProgramProduct ? (
                <Publication
                  formData={formData}
                  handleChange={handleChange}
                  isEditable={isEditable}
                  setBlockRequest={
                    setBlockRequest as Dispatch<SetStateAction<boolean>>
                  }
                  user={user}
                />
              ) : null}
              <div className="mt-4">
                {formData["link_object"] !== null ? (
                  <FormationDisplay
                    showValue={true}
                    toggleAccordion={toggleAccordion}
                    formData={formData["link_object"] as FormationFormData}
                    handleChange={handleChange}
                    accordionState={accordionState}
                    indexProduit={indexProduit + "_formation_0"}
                    isEditable={false}
                    setBlockRequest={setBlockRequest}
                    isProgramProduct={isProgramProduct}
                    handleChangeVisibility={handleChangeVisibility}
                    handleOpenPdf={handleOpenPdf}
                  />
                ) : null}
              </div>{" "}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
