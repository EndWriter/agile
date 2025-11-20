"use client";
import { MdClose } from "react-icons/md";
import TableHeader from "../TableHeader/TableHeader";
import { Dispatch, SetStateAction } from "react";

import { findTypeOf } from "@/utils/typeHandler/findTypeOf";
import { toast } from "react-toastify";

export default function AddElementModal({
  type,
  isOpen,
  setIsOpen,
  handleAddChildren,
  selectedElement,
  setSelectedElement,
}: {
  type: string;
  isOpen: boolean;
  setIsOpen: Function;
  handleAddChildren?: (type: string, mode: string) => void;
  selectedElement: number[];
  setSelectedElement: Dispatch<SetStateAction<number[]>>;
}) {
  // Intermediate function to add element one by one in selected element array
  const addChildrenOneByOne = (id: number) => {
    setSelectedElement((prev: any) => {
      const exists = prev.includes(id);

      if (exists) {
        return prev.filter((element: number) => element !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  // Find the adapted request
  let request = `${process.env.NEXT_API_DOMAIN}api/${findTypeOf(
    type,
    true,
    true
  )}/view/valide`;

  // Specific cases
  if (type == "valideProduct") {
    request = `${process.env.NEXT_API_DOMAIN}api/products/view/valide`;
  } else if (type == "valideProductWithCommercials") {
    request = `${process.env.NEXT_API_DOMAIN}api/products/view/valide/commercial`;
  }
  return (
    <div
      className={` min-h-[calc(100vh+5rem)] h-full  w-screen  overflow-y-auto fixed items-center z-[999]  -top-8 left-0 justify-center bg-uimm-gray-1/70 ${
        isOpen ? "flex" : "hidden"
      }`}
    >
      <div
        className={`min-h-full fixed xl:translate-x-2 grid place-items-start !overflow-auto h-full py-16 w-full top-8 z-50`}
      >
        <div
          className={` grid fixed top-16 xl:top-8 inset-x-0 bg-uimm-white h-auto w-[95%] lg:w-[80%] mx-auto rounded-md  p-4 `}
        >
          <div className="flex flex-row mb-4 items-center justify-between w-full">
            <h2 className="text-lg font-semibold">
              Ajouter{" "}
              {type !== "competence" &&
              type !== "certification" &&
              type !== "fiche-commerciale"
                ? "un"
                : "une"}{" "}
              {type !== "competence" && type !== "valideProduct"
                ? type
                : type !== "valideProduct"
                ? "compétence"
                : "produit"}
            </h2>
            <button type="button" onClick={() => setIsOpen(false)}>
              <MdClose className="w-5 h-5" />
            </button>
          </div>

          <TableHeader
            activeTab={type !== "valideProduct" ? type : "produit-search"}
            mode="multiSelect"
            addChildren={addChildrenOneByOne}
            selectedElement={selectedElement}
            request={request}
          />
          <button
            type="submit"
            onClick={() => {
              // Need to select at least one element before closing the modal and add the children
              if (selectedElement.length > 0) {
                setIsOpen(false);
                handleAddChildren !== undefined
                  ? handleAddChildren(type, "add")
                  : null;
              } else {
                toast.info(
                  "Veuiller choisir au moins un élément pour continuer"
                );
              }
            }}
            className={`p-3 bg-uimm-blue-1 mt-4 w-52 mx-auto text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30 cursor-pointer ${
              selectedElement.length == 0
                ? "opacity-50 !cursor-default hover:shadow-none hover:bg-uimm-blue-1"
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
