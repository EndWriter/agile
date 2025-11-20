import {
  BlocFormData,
  CertificationFormData,
  CompetenceFormData,
  ModuleFormData,
  ProduitFormData,
  ProgrammeFormData,
} from "@/components/(dashboard)/Modal/formsModal";
import { getHeader } from "@/utils/fetch/getHeader";
import { findTypeOf } from "@/utils/typeHandler/findTypeOf";
import { User } from "next-auth";
import { Dispatch, SetStateAction } from "react";
import { toast } from "react-toastify";

export const addElementTableBody = async (
  type: string,
  setModalAddingLoading: Dispatch<SetStateAction<boolean>>,
  formData: any,
  setData: Dispatch<SetStateAction<any>>,
  setIsModalOpen: Dispatch<SetStateAction<boolean>>,
  user: User,
  setFormData: Dispatch<SetStateAction<any>>
) => {
  setModalAddingLoading(true);
  const sendData = formData;
  sendData.idUser = user.id;
  const response = await fetch(
    `${process.env.NEXT_API_DOMAIN}api/${findTypeOf(type, true, true)}/create`,
    {
      headers: getHeader(user),
      method: "POST",
      body: JSON.stringify(sendData),
    }
  );
  const data = await response.json();
  if (
    data.error == undefined &&
    response.ok &&
    (response.status == 201 || response.status == 200)
  ) {
    toast.success(data.message);
  } else {
    if (data.error !== undefined) {
      toast.error(data.error);
    } else {
      toast.error("Une erreur est survenue");
    }
    setModalAddingLoading(false);

    return;
  }

  setData((prev: any) => {
    if (prev.length < 15) {
      return [data.content, ...prev];
    }
    return [data.content, ...prev];
  });
  const updatedType = findTypeOf(type, false, false);
  let newFormData =
    updatedType === "module"
      ? ModuleFormData
      : updatedType === "competence"
      ? CompetenceFormData
      : updatedType === "bloc"
      ? BlocFormData
      : updatedType === "certification"
      ? CertificationFormData
      : updatedType === "produit"
      ? ProduitFormData
      : updatedType == "programme"
      ? ProgrammeFormData
      : null;
  setFormData({ ...newFormData });
  setModalAddingLoading(false);
  setIsModalOpen(false);
};
