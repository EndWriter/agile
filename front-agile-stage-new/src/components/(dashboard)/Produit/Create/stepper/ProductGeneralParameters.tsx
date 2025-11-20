import {
  FormationFormData,
  ProduitFormData,
} from "@/components/(dashboard)/Modal/formsModal";
import InputModal from "@/components/(dashboard)/Modal/inputType/InputModal";
import MultiCheck from "@/components/(dashboard)/Modal/inputType/MultiCheck";
import ProductTextareaModal from "@/components/(dashboard)/Modal/inputType/ProductTextareaModal";
import SelectModal from "@/components/(dashboard)/Modal/inputType/selectModal";
import TextareaModal from "@/components/(dashboard)/Modal/inputType/TextareaModal";
import qualificationData from "@/lib/qualification_level.json";
import { Dispatch, SetStateAction } from "react";

export default function ProductGeneralParameters({
  handleChange,
  formData,
  isEditable,
  setBlockRequest,
  actualFather,
}: {
  handleChange: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => void;
  formData: ProduitFormData;
  isEditable: boolean;
  setBlockRequest: Dispatch<SetStateAction<boolean>>;
  actualFather?: string;
}) {
  return (
    <div
      id="product_general_parameters"
      className="grid !text-uimm-gray-1 border border-uimm-gray-1 px-3 pt-2 pb-2 rounded-[4px]"
    >
      <h3 className="text-xl font-semibold pb-3">Paramètres généraux</h3>
      <InputModal
        showValue={true}
        name={"title"}
        value={formData["title"]}
        formData={formData}
        required={false}
        label={"Titre"}
        handleChange={handleChange}
        type="text"
        isEditable={actualFather == "program-product" ? true : isEditable}
        showRequired={isEditable ? true : false}
      />
      <InputModal
        showValue={true}
        name={"short_title"}
        value={formData["short_title"]}
        formData={formData}
        required={false}
        label={"Titre abrégé"}
        handleChange={handleChange}
        type="text"
        isEditable={isEditable}
      />
    </div>
  );
}
