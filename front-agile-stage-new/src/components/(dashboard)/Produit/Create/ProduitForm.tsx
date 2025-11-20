import {
  ChangeEventHandler,
  Dispatch,
  SetStateAction,
  useEffect,
  useState,
} from "react";
import {
  DurationChapter,
  ModuleFormData,
  ProduitFormData,
} from "../../Modal/formsModal";
import { toast } from "react-toastify";
import { User } from "next-auth";
import { FieldsBuilder } from "@/utils/FieldsBuilder";
import ProductGeneralParameters from "./stepper/ProductGeneralParameters";
import Price from "./stepper/Price";
import Description from "./stepper/Description";
import Publication from "./stepper/Publication";
import { getHeader } from "@/utils/fetch/getHeader";
import checkErrorAfterFetch from "@/utils/errorHandler/checkErrorAfterFetch";

const ProduitForm = ({
  formData,
  user,
  handleChange,
  isEditable,
  itemLoading,
  durationFormData,
  handleChangeDurationForm,
  mode,
  handleChangeVisibility,
  indexProduit,
  setBlockRequest,
  canBeDeleted,
  isCreate,
  isProgramProduct,
  canBeHide,
  showValue,
  step,
}: {
  handleChange: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => void;
  user: User;
  formData: ProduitFormData;
  isEditable: boolean;
  itemLoading?: boolean;
  durationFormData?: DurationChapter<any>;
  handleChangeDurationForm?: ChangeEventHandler<HTMLInputElement>;
  mode?: string;
  handleChangeVisibility?: (type: string, id: string) => void;
  indexProduit?: string;
  setBlockRequest: Dispatch<SetStateAction<boolean>>;
  canBeDeleted?: boolean;
  isCreate?: boolean;
  isProgramProduct?: boolean;
  canBeHide?: boolean;
  showValue: boolean;
  step?: number;
}) => {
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
  // If element is editable fetch the form
  useEffect(() => {
    if (isEditable) {
      fetchForm(process.env.NEXT_API_DOMAIN as string, user);
    }
  }, [isEditable]);

  // Get the fields of the product
  const fetchForm = async (url: string, user: User) => {
    try {
      const response = await fetch(`${url}api/products/view/form/builder`, {
        headers: getHeader(user),
      });
      const data = await response.json();

      const containAnyError = checkErrorAfterFetch(response, data);
      if (!containAnyError) {
        toast.error("Erreur lors de la récupération des champs du formulaire");
        return;
      }

      handleChange({ target: { name: "fields", value: data.content } } as any);
    } catch (err) {
      toast.error("Erreur lors de la récupération des champs du formulaire");
      throw new Error("Une erreur est survenue");
    }
  };
  return (
    <div className={`grid ${!isCreate ? "gap-4" : ""}`}>
      <div className={step === 0 ? "" : "hidden"}>
        <ProductGeneralParameters
          formData={formData}
          handleChange={handleChange}
          isEditable={isEditable}
          setBlockRequest={setBlockRequest}
        />
      </div>
      <div className={step === 1 ? "" : "hidden"}>
        <Price
          handleChange={handleChange}
          formData={formData}
          isEditable={isEditable}
          priceForm={formData.fields.slice(0, 2) as any}
          setBlockRequest={setBlockRequest}
          customOffer={customOffer}
        />
      </div>
      <div className={step === 2 ? "" : "hidden"}>
        <Description
          handleChange={handleChange}
          formData={formData}
          isEditable={isEditable}
          descriptionForm={formData.fields.slice(2, 35) as any}
          setBlockRequest={setBlockRequest}
        />
      </div>
      <div className={step === 3 ? "" : "hidden"}>
        <Publication
          formData={formData}
          handleChange={handleChange}
          isEditable={isEditable}
          setBlockRequest={setBlockRequest}
          user={user}
        />
      </div>
    </div>
  );
};

export default ProduitForm;
