"use client";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { MdClose } from "react-icons/md";
import iconSet from "@/../public/fonts/selection.json";
import IcomoonReact from "icomoon-react";
import AddElementModal from "@/components/(dashboard)/Modal/AddElementModal";
import CreateNewPageInProgram from "./CreateNewPageInProgram";

const ProgrammeAddModal = ({
  isOpen,
  setIsOpen,
  handleAddChildren,
  selectedElement,
  setSelectedElement,
}: {
  isOpen: boolean;
  setIsOpen: Function;
  handleAddChildren?: (type: string, mode: string) => void;
  selectedElement: number[];
  setSelectedElement: Dispatch<SetStateAction<number[]>>;
}) => {
  // Define which type of element we want to add
  const [choosenType, setChoosenType] = useState<
    "PRODUCT" | "FICHE" | "PAGE" | null
  >(null);

  // Actualize to null each time the modal close or open
  useEffect(() => {
    setChoosenType(null);
  }, [isOpen]);

  // Handle adding one page
  const handleAddPage = () => {
    handleAddChildren?.("PAGE", "create");
    setChoosenType(null);
    setIsOpen(false);
  };

  // Specific modal to see all active products
  if (choosenType === "PRODUCT") {
    return (
      <AddElementModal
        type={"valideProduct"}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        handleAddChildren={handleAddChildren}
        selectedElement={selectedElement}
        setSelectedElement={setSelectedElement as any}
      />
    );
  }

  // Specific modal to see all active fiches
  if (choosenType === "FICHE") {
    return (
      <AddElementModal
        type={"fiche-commerciale"}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        handleAddChildren={handleAddChildren}
        selectedElement={selectedElement}
        setSelectedElement={setSelectedElement as any}
      />
    );
  }

  if (choosenType == "PAGE") {
    return (
      <CreateNewPageInProgram
        isOpen={isOpen}
        setIsOpen={setIsOpen as any}
        handleAddPage={handleAddChildren as any}
      />
    );
  }
  if (choosenType == null) {
    // default modal to chose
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
            className={` grid fixed top-16 xl:top-1/4 inset-x-0 bg-uimm-white h-auto w-[95%] xl:w-[900px] mx-auto rounded-md  p-4 `}
          >
            <div className="flex flex-row mb-4 items-center justify-between w-full">
              <h2 className="text-lg font-semibold">Produit ou page libre </h2>
              <button type="button" onClick={() => setIsOpen(false)}>
                <MdClose className="w-5 h-5" />
              </button>
            </div>
            <p>Quel type d&apos;élément souhaitez-vous ajouter ?</p>
            <div className="grid  md:grid-cols-3 gap-2 lg:gap-6">
              <button
                type="submit"
                onClick={() => setChoosenType("PRODUCT")}
                className={`p-3  bg-uimm-blue-1 w-full mx-auto text-uimm-gray-3  rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30 mt-5`}
              >
                <IcomoonReact
                  icon="produit"
                  iconSet={iconSet}
                  color={"#fff"}
                  className="h-5 w-5 "
                />
                <span className="ml-2">Ajouter un produit</span>
              </button>
              <button
                type="submit"
                onClick={() => setChoosenType("FICHE")}
                className={`p-3  bg-uimm-blue-1 w-full mx-auto text-uimm-gray-3  rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30 mt-5`}
              >
                <IcomoonReact
                  icon="fiche-commerciale"
                  iconSet={iconSet}
                  color={"#fff"}
                  className="h-5 w-5 "
                />
                <span className="ml-2">Ajouter une fiche-commerciale</span>
              </button>
              <button
                type="submit"
                onClick={() => setChoosenType("PAGE")}
                className={`p-3 relative bg-uimm-blue-1 w-full mx-auto text-uimm-gray-3  rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30 mt-5`}
              >
                <IcomoonReact
                  icon="text-box-outline"
                  iconSet={iconSet}
                  color={"#fff"}
                  className="h-5 w-5 "
                />
                <span className="ml-2">Ajouter une page libre</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }
};

export default ProgrammeAddModal;
