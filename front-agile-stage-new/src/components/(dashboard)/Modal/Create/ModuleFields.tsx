import { User } from "next-auth";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { ModuleFormData } from "../formsModal";
import { toast } from "react-toastify";
import { FieldsBuilder } from "@/utils/FieldsBuilder";
import { getHeader } from "@/utils/fetch/getHeader";

const ModuleFields = ({
  user,
  handleChange,
  formData,
  isEditable,
  setBlockRequest,
}: {
  user: User;
  formData: ModuleFormData;
  isEditable: boolean;
  handleChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  setBlockRequest: Dispatch<SetStateAction<boolean>>;
}) => {
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (isEditable && formData.fields.length == 0) {
      fetchForm(process.env.NEXT_API_DOMAIN as string, user);
    } else {
      setLoading(false);
    }
  }, [isEditable]);

  const fetchForm = async (url: string, user: User) => {
    try {
      const response = await fetch(`${url}api/modules/view/form/builder`, {
        headers: getHeader(user),
      });

      const data = await response.json();

      handleChange({ target: { name: "fields", value: data.content } } as any);
      setLoading(false);
    } catch (err) {
      toast.error(
        "Erreur lors de la récupération des champs complémentaires des modules"
      );
      throw new Error("Une erreur est survenue");
    }
  };
  return !loading ? (
    formData["fields"] !== undefined &&
    formData["fields"] !== null &&
    formData["fields"].length > 0 ? (
      formData["fields"].map((field: any, index: any) => {
        return (
          <FieldsBuilder
            field={field}
            type="module"
            index={index}
            key={index}
            handleChange={handleChange}
            isEditable={isEditable}
            setBlockRequest={setBlockRequest}
          />
        );
      })
    ) : null
  ) : (
    <div className="mb-4 ">
      {Array.from({
        length: 3,
      }).map((_, index) => (
        <div className="grid mb-4" key={index}>
          <div className="flex flex-row items-center w-40 bg-gray-300 z-0 animate-pulse text-uimm-gray-3 h-6 mb-2 px-2 py-1.5 rounded-lg"></div>
          <div className="flex flex-row items-center w-full bg-gray-300 z-0 animate-pulse text-uimm-gray-3 h-12 px-2 py-1.5 rounded-lg"></div>
        </div>
      ))}
    </div>
  );
};

export default ModuleFields;
