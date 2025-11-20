"use client";
import { MdClose } from "react-icons/md";
import { useEffect, useState } from "react";
import { populateFormData } from "@/utils/populate/populateFormData";
import { findTypeOf } from "@/utils/typeHandler/findTypeOf";

import { findTypeByChildren } from "@/utils/findTypeByChildren";
import { useSession } from "next-auth/react";
import { toast } from "react-toastify";
import ProgressSteps from "../../Formation/Create/Stepper/ProgressSteps";
import { CustomSimpleLoader } from "../../Modal/Create/Loader/CustomSimpleLoader";
import HandleValidateProductModal from "../../Modal/validation/handleValidateProductModal";
import ProduitChoose from "../../Modal/Create/ProduitSteps/ProduitChoose";
import ProduitEditor from "./ProduitEditor";
import { User } from "next-auth";
import { FormationFormData, ProduitFormData } from "../../Modal/formsModal";
import FormationDisplay from "../../Formation/Edit/FormationDisplay";
import { getHeader } from "@/utils/fetch/getHeader";

export default function ProduitCreate({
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
  formData: ProduitFormData;
  handleChange: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => void;
  addElement: (type: string) => void;
  modalAddingLoading: boolean;
  showValue: boolean;
}) {
  const [currentStep, setCurrentStep] = useState(0);
  const [itemLoading, setItemLoading] = useState<boolean>(false);
  const [formationElement, setFormationElement] = useState<{
    id: number;
    type: string;
  }>({ id: 0, type: "" });
  const [blockRequest, setBlockRequest] = useState<boolean>(false);
  const [openValidateModal, setOpenValidateModal] = useState<boolean>(false);
  const [currentStepper, setCurrentStepper] = useState(0);
  // Use to open accordeon
  const [accordionState, setAccordionState] = useState<string[]>([
    "bloc",
    "competence",
    "module",
    "certification",
  ]);
  const [linkElement, setLinkElement] = useState<FormationFormData>();

  const { data } = useSession();
  const user = data?.user;
  const addElementAndGoNext = async () => {
    setItemLoading(true);
    const linkElementResponse = await fetchformationElement();
    if (linkElementResponse !== undefined) {
      handleChange({
        target: {
          name: "link_object",
          value: populateFormData(linkElementResponse, "formation"),
        },
      } as any);
      handleChange({
        target: {
          name: "type",
          value: findTypeByChildren(linkElementResponse).toUpperCase(),
        },
      } as any);
      setItemLoading(false);
      setCurrentStep(currentStep + 1);
    }
  };
  // Refaire la logique pour remplir le form avec tout les éléments déja présent
  const addObjectivesProgramMethodIfModule = () => {
    if (formationElement == null) {
      return;
    }
    let programData = (formationElement as any).fields.filter(
      (field: any) => field.field_type == "program"
    )[0]?.content;
    let methodData = (formationElement as any).fields.filter(
      (field: any) => field.field_type == "method"
    )[0]?.content;
    let objectivesData = (formationElement as any).fields.filter(
      (field: any) => field.field_type == "goals"
    )[0]?.content;
    handleChange({
      target: {
        name: "multiple",
        value: {
          program: programData,
          method: methodData,
          objectives: objectivesData,
        },
      },
    } as any);
  };
  // Handle the accordion state
  const toggleAccordion = (path: string) => {
    setAccordionState(
      (prevOpenItems) =>
        prevOpenItems.includes(path)
          ? prevOpenItems.filter((itemPath) => itemPath !== path) // Close
          : [...prevOpenItems, path] // Open
    );
  };

  const fetchformationElement = async () => {
    if (formationElement == undefined || formationElement == null) {
      toast.error("Merci de séléctionner un élément");
      return;
    }

    const response = await fetch(
      `${process.env.NEXT_API_DOMAIN}api/formations/view/${formationElement.id}`,
      {
        headers: getHeader(user !== undefined ? user : (null as any)),
        method: "GET",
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
      <form
        onSubmit={(e) => {
          e.preventDefault();

          if (formData.title == "" && currentStepper == 4) {
            toast.error("Merci d'ajouter un titre à votre produit", {
              toastId: "Erreur de titre",
            });
            return;
          }
          if (
            currentStep == 1 &&
            formData.title !== "" &&
            currentStepper == 3
          ) {
            if (blockRequest) {
              setOpenValidateModal(true);
            } else {
              addElement("products");
            }
          }
        }}
        className={`min-h-full  grid place-items-start !overflow-auto h-full pb-24 py-16  w-full relative z-[100]`}
      >
        <div className="grid bg-uimm-white p-4 px-6 w-[95%] md:w-[90%] 2xl:w-[80%] max-w-full x mx-auto rounded-md">
          <div className="flex flex-row mb-4 items-center justify-between w-full">
            <h2 className="text-lg font-semibold">Créer un produit</h2>
            <button type="button" onClick={() => setIsOpen(false)}>
              <MdClose className="w-5 h-5" />
            </button>
          </div>
          {currentStep == 0 ? (
            <div className="p-2  text-left">
              <p>
                Pour créer un produit qui sera visible par les utilisateurs,
                vous devez commencer par choisir une formation associée validée
                (certification, bloc, compétence ou module).
              </p>
            </div>
          ) : (
            <>
              <div className="flex flex-row w-full mt-3 justify-between">
                {currentStep > 0 && currentStepper < 4 ? (
                  <div className="flex flex-row justify-between items-center w-full">
                    <button
                      type="button"
                      onClick={() =>
                        currentStepper - 1 >= 0
                          ? setCurrentStepper(currentStepper - 1)
                          : setCurrentStep(0)
                      }
                      className={`p-3 bg-uimm-blue-1 w-32 md:w-40  text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30 cursor-pointer ${
                        false
                          ? "opacity-50 cursor-default hover:shadow-none hover:bg-uimm-blue-1"
                          : ""
                      }`}
                    >
                      Précédent
                    </button>
                    <ProgressSteps
                      isOpenStep={currentStepper}
                      numberOfSteps={4}
                      setCurrentStep={setCurrentStepper}
                      labels={[
                        "Paramètres ",
                        "Prix et financement",
                        "Description du produit",
                        "Publication",
                      ]}
                    />
                    {currentStepper == 3 ? (
                      <button
                        type="submit"
                        disabled={modalAddingLoading}
                        className={`p-3 bg-uimm-blue-1 w-32 md:w-40  text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30 cursor-pointer 
                      ${
                        modalAddingLoading
                          ? "cursor-default"
                          : "cursor-pointer "
                      }
                            
                            `}
                      >
                        {modalAddingLoading ? (
                          <p className="flex items-center gap-2 justify-center -ml-2">
                            <CustomSimpleLoader className="fill-uimm-white !text-uimm-gray-1 !w-6 !h-6" />
                            Ajout en cours..
                          </p>
                        ) : (
                          "Créer le produit"
                        )}
                      </button>
                    ) : (
                      <div
                        tabIndex={0}
                        onClick={() => setCurrentStepper(currentStepper + 1)}
                        className={`p-3 bg-uimm-blue-1 w-32 md:w-40 text-center text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30 cursor-pointer ${
                          false
                            ? "opacity-50 cursor-default hover:shadow-none hover:bg-uimm-blue-1"
                            : ""
                        }`}
                      >
                        Suivant
                      </div>
                    )}
                  </div>
                ) : null}
              </div>
              <div className="p-2 pl-2">
                <p className="font-semibold">Formation rattachée :</p>
                <p>
                  {formData["link_object"] !== undefined &&
                  formData["link_object"] !== null
                    ? (formData["link_object"] as any).title
                    : null}
                </p>
              </div>
            </>
          )}
          <div className="mt-2 mb-4 w-[99%] mx-auto h-[2px] bg-uimm-gray-3"></div>
          {currentStep === 0 && isOpen ? (
            <ProduitChoose setFormationElement={setFormationElement} />
          ) : formationElement !== null && isOpen && currentStep === 1 ? (
            <ProduitEditor
              showValue={showValue}
              formData={formData}
              handleChange={handleChange}
              isEditable={true}
              itemLoading={itemLoading}
              setBlockRequest={setBlockRequest}
              isCreate={true}
              user={user as User}
              currentStepper={currentStepper}
            />
          ) : null}
          {openValidateModal ? (
            <HandleValidateProductModal
              setIsOpen={setOpenValidateModal}
              setBlockRequest={setBlockRequest}
              addElement={addElement}
            />
          ) : null}
          <div className="mt-4">
            {currentStep > 0 && formData["link_object"] !== null ? (
              <FormationDisplay
                showValue={true}
                toggleAccordion={toggleAccordion}
                formData={formData["link_object"] as FormationFormData}
                handleChange={handleChange}
                accordionState={accordionState}
                indexProduit={"formation"}
                isEditable={false}
                setBlockRequest={setBlockRequest}
              />
            ) : null}
          </div>
          {currentStep === 0 ? (
            <>
              <div
                onClick={(e) => {
                  formationElement !== null && !itemLoading
                    ? addElementAndGoNext()
                    : null;
                }}
                className={`p-3 bg-uimm-blue-1 text-center w-32 md:w-40 ml-auto text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30 cursor-pointer ${
                  formationElement == null
                    ? "opacity-50 cursor-default hover:shadow-none hover:bg-uimm-blue-1"
                    : ""
                }`}
              >
                {itemLoading ? (
                  <p className="flex items-center gap-2 justify-center -ml-2">
                    <CustomSimpleLoader className="fill-uimm-white !text-uimm-gray-1 !w-6 !h-6" />
                    Chargement..
                  </p>
                ) : (
                  "Suite"
                )}
              </div>
            </>
          ) : null}
        </div>
      </form>
    </div>
  );
}
