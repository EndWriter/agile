"use client";
import { MdClose, MdKeyboardArrowUp } from "react-icons/md";
import { useEffect, useState } from "react";

import ProgramChoose from "./ProgrammeStep.tsx/ProgramChoose";
import ProgramEditor from "./ProgrammeStep.tsx/ProgramEditor";
import { ProductDataInterface } from "@/interfaces/dataInterface";
import { populateProduitFormData } from "@/utils/populate/populateFormData";
import { ProduitFormData, ProgrammeFormData } from "../formsModal";
import { CustomSimpleLoader } from "./Loader/CustomSimpleLoader";
import { toast } from "react-toastify";
import { useSession } from "next-auth/react";
import { getHeader } from "@/utils/fetch/getHeader";

export default function ProgrammeCreate({
  isOpen,
  setIsOpen,
  formData,
  handleChange,
  modalAddingLoading,
  addElement,
  showValue,
}: {
  isOpen: boolean;
  setIsOpen: Function;
  formData: ProgrammeFormData;
  handleChange: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => void;
  modalAddingLoading: boolean;
  addElement: (type: string) => void;
  showValue: boolean;
}) {
  const [programElements, setProgramElements] = useState<number[]>([]);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [itemLoading, setItemLoading] = useState<number>(0);
  const [addLoading, setAddLoading] = useState<boolean>(false);
  const [linkedElements, setLinkedElements] = useState<ProduitFormData[]>([]);
  const session = useSession();
  const user = session?.data?.user;

  useEffect(() => {
    const formProducts =
      linkedElements !== null && linkedElements.length > 0
        ? linkedElements.map((product: any) => populateProduitFormData(product))
        : [];
    handleChange({
      target: {
        name: "linked_products",
        value: formProducts,
      },
    } as any);

    setItemLoading(0);
  }, [linkedElements]);

  const addElementAndGoNext = async () => {
    if (programElements.length == 0) {
      setCurrentStep(currentStep + 1);

      return;
    }
    setItemLoading(programElements.length);
    setCurrentStep(currentStep + 1);
    const linkElementResponse = await fetchProgramElements();
    if (linkElementResponse !== undefined) {
      setLinkedElements(linkElementResponse);
      setItemLoading(0);
    } else {
      setCurrentStep(0);
      toast.error(
        "Une erreur est survenue lors de la récupération des produits"
      );
      setItemLoading(0);
    }
  };

  const fetchProgramElements = async () => {
    if (programElements == undefined || programElements == null) {
      toast.error("Merci de séléctionner au moins un élément");
      return;
    }
    const response = await fetch(
      `${process.env.NEXT_API_DOMAIN}api/products/view/multiple`,
      {
        headers: getHeader(user !== undefined ? user : (null as any)),
        method: "POST",
        body: JSON.stringify({ ids: programElements }),
      }
    );
    const data = await response.json();
    return data.content;
  };

  return (
    <div
      className={` min-h-[calc(100vh+5rem)] h-full  w-screen  overflow-y-auto fixed items-center z-20  -top-8 left-0 justify-center bg-uimm-gray-1/70 ${
        isOpen ? "flex" : "hidden"
      }`}
    >
      <div
        className={`min-h-full top-6 xl:top-0  place-items-start justify-center !overflow-auto h-full py-16 w-full relative z-50`}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setAddLoading(true);
            addElement("programs");
            setAddLoading(false);
          }}
          className={` grid  bg-uimm-white h-auto w-[95%] xl:w-[80%] mx-auto inset-x-0 rounded-md  p-4 `}
        >
          <div className="flex flex-row mb-2 items-center justify-between w-full">
            <h2 className="text-lg font-semibold">Créer un programme</h2>
            <button type="button" onClick={() => setIsOpen(false)}>
              <MdClose className="w-5 h-5" />
            </button>
          </div>
          <div className="py-2  text-left">
            {currentStep == 0 ? (
              <p>
                Choisissez un ou plusieurs produits (vous pourrez toujours en
                associer d’autres à ce programme ensuite).
              </p>
            ) : null}
          </div>
          {currentStep === 0 ? (
            <ProgramChoose
              setProgramElements={setProgramElements}
              programElements={programElements}
            />
          ) : currentStep === 1 ? (
            <ProgramEditor
              showValue={false}
              isEditable={true}
              itemLoading={itemLoading}
              handleChange={handleChange}
              formData={formData}
            />
          ) : null}
          <div className="flex flex-row w-full mt-3 justify-between">
            {currentStep === 0 ? (
              <>
                <div></div>
                <div
                  onClick={(e) => {
                    !addLoading ? addElementAndGoNext() : null;
                  }}
                  className={`p-3 bg-uimm-blue-1 text-center w-32 md:w-52  text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30 cursor-pointer ${
                    programElements == null
                      ? "opacity-50 cursor-default hover:shadow-none hover:bg-uimm-blue-1"
                      : ""
                  }`}
                >
                  {addLoading ? (
                    <p className="flex items-center gap-2 justify-center -ml-2">
                      <CustomSimpleLoader className="fill-uimm-white !text-uimm-gray-1 !w-6 !h-6" />
                      Chargement..
                    </p>
                  ) : (
                    "Suite"
                  )}
                </div>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setCurrentStep(currentStep - 1)}
                  className={`p-3 bg-uimm-blue-1 w-32 md:w-52  text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30 cursor-pointer ${
                    false
                      ? "opacity-50 cursor-default hover:shadow-none hover:bg-uimm-blue-1"
                      : ""
                  }`}
                >
                  Précédent
                </button>
                <button
                  type="submit"
                  disabled={modalAddingLoading}
                  className={`p-3 bg-uimm-blue-1 w-32 md:w-52  text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30 cursor-pointer `}
                >
                  {modalAddingLoading ? (
                    <p className="flex items-center gap-2 justify-center -ml-2">
                      <CustomSimpleLoader className="fill-uimm-white !text-uimm-gray-1 !w-6 !h-6" />
                      Ajout en cours..
                    </p>
                  ) : (
                    "Créer le programme"
                  )}
                </button>
              </>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
