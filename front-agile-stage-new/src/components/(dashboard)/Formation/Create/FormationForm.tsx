import {
  ChangeEventHandler,
  Dispatch,
  SetStateAction,
  useEffect,
  useState,
} from "react";
import { DurationChapter } from "../../Modal/formsModal";
import { toast } from "react-toastify";
import { User } from "next-auth";
import { FieldsBuilder } from "@/utils/FieldsBuilder";
import GeneralParameters from "./Stepper/GeneralParameters";
import Pedagogie from "./Stepper/Pedagogie";
import Deploiement from "./Stepper/Deploiement";
import WorkAndPerspective from "./Stepper/WorkAndPerspective";
import { getHeader } from "@/utils/fetch/getHeader";

const FormationForm = ({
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
  formData: any;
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
  useEffect(() => {
    if (isEditable) {
      fetchForm(process.env.NEXT_API_DOMAIN as string, user);
    }
  }, [isEditable]);

  const fetchForm = async (url: string, user: User) => {
    try {
      const response = await fetch(`${url}api/formations/view/form/builder`, {
        headers: getHeader(user),
      });
      if (response.status === 404 || response.status === 500) {
        toast.error("Erreur lors de la récupération des sites de formation");
      }
      const data = await response.json();
      handleChange({ target: { name: "fields", value: data.content } } as any);
    } catch (err) {
      toast.error("Erreur lors de la récupération des sites de formation");
      throw new Error("Une erreur est survenue");
    }
  };
  if (formData.fields == undefined || formData.fields == null) {
    return null;
  }
  return (
    <div className="grid">
      <div className={step === 0 ? "" : "hidden"}>
        <GeneralParameters
          formData={formData}
          handleChange={handleChange}
          isEditable={isEditable}
          setBlockRequest={setBlockRequest}
        />
      </div>
      <div className={step === 1 ? "" : "hidden"}>
        <Pedagogie
          formData={formData}
          handleChange={handleChange}
          isEditable={isEditable}
          pedagogieForm={formData.fields.slice(0, 7) as any}
          setBlockRequest={setBlockRequest}
        />
      </div>
      <div className={step === 2 ? "" : "hidden"}>
        <Deploiement
          formData={formData}
          handleChange={handleChange}
          isEditable={isEditable}
          deploiementForm={formData.fields.slice(7, 14) as any}
          setBlockRequest={setBlockRequest}
        />
      </div>
      <div className={step === 3 ? "" : "hidden"}>
        <WorkAndPerspective
          formData={formData}
          handleChange={handleChange}
          isEditable={isEditable}
          workAndPerspectiveForm={formData.fields.slice(14, 22) as any}
          setBlockRequest={setBlockRequest}
        />
      </div>
    </div>
  );
};

export default FormationForm;
