import { ProduitFormData } from "@/components/(dashboard)/Modal/formsModal";
import { ProductDataInterface } from "@/interfaces/dataInterface";
import { User } from "next-auth";
import { populateProduitFormData } from "../populate/populateFormData";
import { Dispatch, SetStateAction } from "react";
import { toast } from "react-toastify";
import { getHeader } from "../fetch/getHeader";

export const fetchSimilarProducts = async (
  selectedElement: number[],
  user: User,
  formData: ProduitFormData,
  setSimilarProducts: Dispatch<SetStateAction<ProduitFormData[] | null>>
) => {
  let sendData = selectedElement;
  const response = await fetch(
    `${process.env.NEXT_API_DOMAIN}api/similar/products`,
    {
      headers: getHeader(user),
      method: "PUT",
      body: JSON.stringify({ ids: sendData.map((item) => item) }),
    }
  );
  if (response.ok) {
    const data = await response.json();
    let array: ProduitFormData[] = [];
    if (
      data.content !== undefined &&
      data.content !== null &&
      data.content.length !== 0
    ) {
      data.content.map((item: ProductDataInterface) => {
        if (item.id !== formData["id"]) {
          array.push(populateProduitFormData(item));
        }
      });
      setSimilarProducts((prev: any) => {
        const existingIds = new Set(prev.map((item: any) => item.id));
        const newElements = array.filter(
          (item: any) => !existingIds.has(item.id)
        );
        return [...prev, ...newElements];
      });
    }
  } else {
    toast.error(
      "Une erreur est survenue lors de la récupération des formations similaires"
    );
  }
};
