"use client";
import { MdClose } from "react-icons/md";
import TableBody from "../TableBody/TableBody";
import TableHeader from "../TableHeader/TableHeader";
import { Dispatch, SetStateAction, useState } from "react";
import { ProductDataInterface } from "@/interfaces/dataInterface";
import { ProduitFormData } from "./formsModal";

export default function AddSimilarProductModal({
  isOpen,
  setIsOpen,
  handleAddSimilarProduct,
  formData,
  selectedElement,
  setSelectedElement,
}: {
  isOpen: boolean;
  setIsOpen: Function;
  formData: ProduitFormData;
  handleAddSimilarProduct: () => void;
  selectedElement: number[];
  setSelectedElement: Dispatch<SetStateAction<number[]>>;
}) {
  let request = `${process.env.NEXT_API_DOMAIN}api/products/view`;

  if (formData.link_object == null) {
    return;
  }
  if (
    formData["id"] !== undefined &&
    formData["id"] !== null &&
    (formData["id"] as any) !== ""
  ) {
    request = `${process.env.NEXT_API_DOMAIN}api/similar/products/exclude/${
      formData["id"]
    }/${formData.link_object.domain ?? "Technologie"}/${
      formData.link_object.level ?? 0
    }`;
  } else {
    request = `${
      process.env.NEXT_API_DOMAIN
    }api/similar/products/exclude/${0}/${
      formData.link_object.domain ?? "Technologie"
    }/${formData.link_object.level ?? 0}`;
  }
  // }
  const addChildrenOneByOne = (id: number) => {
    setSelectedElement((prev: any) => {
      const exists = prev.some((element: number) => element === id);
      if (exists) {
        return prev.filter((element: number) => element !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  return (
    <div
      className={` min-h-[calc(300vh+5rem)] h-full  w-screen  overflow-y-auto !fixed items-center z-[999]  -top-8 left-0 justify-center bg-uimm-gray-1/70 ${
        isOpen ? "flex" : "hidden"
      }`}
    >
      <div
        className={`min-h-full !fixed  grid place-items-start !overflow-auto h-full py-16 w-full top-8 z-50`}
      >
        <div
          className={` grid !fixed top-16 xl:top-8 inset-x-0 bg-uimm-white h-auto w-[95%] lg:w-[80%] mx-auto rounded-md  p-4 `}
        >
          <div className="flex flex-row mb-4 items-center justify-between w-full">
            <h2 className="text-lg font-semibold">Ajouter </h2>
            <button type="button" onClick={() => setIsOpen(false)}>
              <MdClose className="w-5 h-5" />
            </button>
          </div>
          <p className="mb-2">
            Choisir une formation similaire à d&apos;autres liera
            automatiquement toutes les formations similaires.
          </p>
          <TableHeader
            activeTab={"similar"}
            mode="multiSelect"
            request={request}
            selectedElement={selectedElement}
            addChildren={addChildrenOneByOne as any}
          />
          <button
            type="submit"
            onClick={() => {
              handleAddSimilarProduct !== undefined
                ? handleAddSimilarProduct()
                : null;
              setIsOpen(false);
            }}
            className={`p-3 bg-uimm-blue-1 mt-4 w-52 mx-auto text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30 cursor-pointer ${
              false
                ? "opacity-50 cursor-default hover:shadow-none hover:bg-uimm-blue-1"
                : ""
            }`}
          >
            Ajouter
          </button>
        </div>
      </div>
    </div>
  );
}
