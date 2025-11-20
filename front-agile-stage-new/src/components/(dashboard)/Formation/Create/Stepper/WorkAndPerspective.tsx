import { FormationFormData } from "@/components/(dashboard)/Modal/formsModal";
import { FieldsBuilder } from "@/utils/FieldsBuilder";
import { Dispatch, SetStateAction } from "react";

export default function WorkAndPerspective({
  handleChange,
  formData,
  isEditable,
  workAndPerspectiveForm,
  setBlockRequest,
}: {
  handleChange: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => void;
  formData: FormationFormData;
  isEditable: boolean;
  workAndPerspectiveForm: {
    id: number;
    title: string;
    content: string | number;
    input_type: string;
    default_content: string;
    max_length: number;
    name: string;
    displayed_title:string;
  }[];
  setBlockRequest: Dispatch<SetStateAction<boolean>>;
}) {
  return (
    <div
      id="formation_perspective"
      className="grid !text-uimm-gray-1 border border-uimm-gray-1 px-3 pt-4 pb-2 rounded-[4px]"
    >
      <h3 className="text-xl font-semibold pb-3">Métier et perspectives</h3>
      {workAndPerspectiveForm.length > 0
        ? workAndPerspectiveForm.map((field, index) => {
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
          })
        : null}
    </div>
  );
}
