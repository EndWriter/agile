import {
  FormationFormData,
  ProduitFormData,
} from "@/components/(dashboard)/Modal/formsModal";
import SelectModal from "@/components/(dashboard)/Modal/inputType/selectModal";
import { FieldsBuilder } from "@/utils/FieldsBuilder";
import { Dispatch, SetStateAction } from "react";

export default function Description({
  handleChange,
  isEditable,
  formData,
  descriptionForm,
  setBlockRequest,
}: {
  handleChange: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => void;
  isEditable: boolean;
  formData: ProduitFormData;
  descriptionForm: {
    id: number;
    title: string;
    content: string | number;
    input_type: string;
    default_content: string;
    max_length: number;
    name: string;
    displayed_title: string;
  }[];
  setBlockRequest: Dispatch<SetStateAction<boolean>>;
}) {
  return (
    <div
      id="product_description"
      className="grid !text-uimm-gray-1 border border-uimm-gray-1 px-3 pt-2 pb-2 rounded-[4px]"
    >
      <h3 className="text-xl font-semibold pb-3">Description du produit</h3>
      {descriptionForm.length > 0
        ? descriptionForm.map((field, index) => {
            if (index == descriptionForm.length - 4) {
              return (
                <div className="" key={index}>
                  <SelectModal
                    name={"teaching_modalities"}
                    data={formData.teaching_modalities}
                    required={false}
                    label={"Modalités d'enseignement"}
                    handleChange={handleChange}
                    isEditable={isEditable}
                    multiSelect={true}
                    request={true}
                    placeholder=""
                    options={[]}
                  />
                  <FieldsBuilder
                    key={index}
                    field={field}
                    handleChange={handleChange}
                    isEditable={isEditable}
                    setBlockRequest={setBlockRequest}
                    index={index}
                    type={field.input_type}
                  />
                </div>
              );
            } else {
              return (
                <FieldsBuilder
                  key={index}
                  field={field}
                  handleChange={handleChange}
                  isEditable={isEditable}
                  setBlockRequest={setBlockRequest}
                  index={index}
                  type={field.input_type}
                />
              );
            }
          })
        : null}
    </div>
  );
}
