import { Dispatch, SetStateAction, useState } from "react";
import { MdClose } from "react-icons/md";
import HandleValidateProductModal from "../../Modal/validation/handleValidateProductModal";
import { CustomSimpleLoader } from "../../Modal/Create/Loader/CustomSimpleLoader";
import { DurationChapter, FormationFormData } from "../../Modal/formsModal";
import { User } from "next-auth";
import { toast } from "react-toastify";
import { findTypeOf } from "@/utils/typeHandler/findTypeOf";
import FormationForm from "./FormationForm";
import ProgressSteps from "./Stepper/ProgressSteps";
import LinkObjectDisplayer from "./LinkObjectDisplayer";
import { populateFormData } from "@/utils/populate/populateFormData";
import FormationChoose from "./FormationChoose";
import { getHeader } from "@/utils/fetch/getHeader";

const FormationCreate = ({
  isOpen,
  setIsOpen,
  formData,
  handleChange,
  modalAddingLoading,
  addElement,
  showValue,
  user,
  durationFormData,
  handleChangeVisibility,
  isProgramProduct,
  canBeHide,
  setFormData,
}: {
  isOpen: boolean;
  setIsOpen: Function;
  formData: FormationFormData;
  handleChange: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => void;
  addElement: (type: string) => void;

  modalAddingLoading: boolean;
  showValue: boolean;
  user: User;
  durationFormData?: DurationChapter<any>;
  handleChangeVisibility?: (type: string, id: string) => void;
  isProgramProduct?: boolean;
  canBeHide?: boolean;
  setFormData: Dispatch<SetStateAction<FormationFormData>>;
}) => {
  // Use to open accordeon
  const [accordionState, setAccordionState] = useState<string[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [currentStepper, setCurrentStepper] = useState(0);
  const [itemLoading, setItemLoading] = useState<boolean>(false);
  const [productElement, setProductElement] = useState<{
    id: number;
    type: string;
  }>({ id: 0, type: "" });
  const [blockRequest, setBlockRequest] = useState<boolean>(false);
  const [openValidateModal, setOpenValidateModal] = useState<boolean>(false);

  const addElementAndGoNext = async () => {
    setItemLoading(true);
    const linkElementResponse = await fetchProductElement();
    if (linkElementResponse !== undefined) {
      // Assign certain values and the children to the formData
      setFormData((prev) => {
        for (const [key, value] of Object.entries(prev)) {
          if (key == "type") {
            prev[key] = productElement.type;
          } else if (key == "link_object") {
            prev[key] = linkElementResponse;
          } else if (key == "level" || key == "level_description") {
            prev[key] =
              linkElementResponse.level !== undefined
                ? linkElementResponse.level.toString()
                : null;
          }
        }
        return { ...prev };
      });

      setCurrentStep(currentStep + 1);
      setItemLoading(false);
    }
  };

  const fetchProductElement = async () => {
    if (productElement == undefined || productElement == null) {
      toast.error("Merci de séléctionner un élément");
      return;
    }
    const typeToFetch = findTypeOf(productElement?.type as string, true, true);
    const response = await fetch(
      `${process.env.NEXT_API_DOMAIN}api/${typeToFetch}/view/${productElement.id}`,
      {
        headers: getHeader(user),
        method: "GET",
      }
    );
    const data = await response.json();
    const populatedData = populateFormData(
      data.content,
      findTypeOf(productElement.type, false, false)
    );

    return populatedData;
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
  return (
    <div
      className={` min-h-[calc(100vh+5rem)] h-full  w-screen  overflow-y-auto fixed items-center z-20  -top-8 left-0 justify-center bg-uimm-gray-1/70 ${
        isOpen ? "flex" : "hidden"
      }`}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (currentStep == 1 && currentStepper === 3) {
            if (blockRequest) {
              setOpenValidateModal(true);
            } else {
              addElement("formations");
            }
          }
        }}
        className={`min-h-full  grid place-items-start !overflow-auto h-full pb-24 py-16 w-full relative z-[100]`}
      >
        <div className="grid bg-uimm-white p-4 px-6 w-[95%] md:w-[90%] 2xl:w-[80%] max-w-full x mx-auto rounded-md">
          <div className="flex flex-row mb-4 items-center justify-between w-full">
            <h2 className="text-lg font-semibold">Créer une formation</h2>
            <button type="button" onClick={() => setIsOpen(false)}>
              <MdClose className="w-5 h-5" />
            </button>
          </div>
          {currentStep == 0 ? (
            <div className="p-2  text-left">
              <p>
                Pour créer une formation qui sera visible par les utilisateurs,
                vous devez commencer par choisir une formation associée validée
                (certification, bloc, compétence ou module).
              </p>
            </div>
          ) : (
            <>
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
                      "Pédagogie",
                      "Déploiement",
                      "Métier et perspectives",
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
                        "Créer la formation"
                      )}
                    </button>
                  ) : (
                    <div
                      tabIndex={0}
                      onClick={() => setCurrentStepper(currentStepper + 1)}
                      className={`p-3 bg-uimm-blue-1 text-center w-32 md:w-40  text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30 cursor-pointer ${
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
              <div className="p-2 pl-2 mt-2">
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
          <div className="mt-2 mb-4 w-[98%] mx-auto h-[2px] bg-uimm-gray-3"></div>
          {currentStep === 0 && isOpen ? (
            <FormationChoose setFormationElement={setProductElement} />
          ) : productElement !== null && isOpen && currentStep === 1 ? (
            <FormationForm
              showValue={showValue}
              formData={formData}
              user={user}
              handleChange={handleChange}
              isEditable={true}
              itemLoading={itemLoading}
              setBlockRequest={setBlockRequest}
              step={currentStepper}
              isCreate={true}
            />
          ) : null}
          {openValidateModal ? (
            <HandleValidateProductModal
              setIsOpen={setOpenValidateModal}
              setBlockRequest={setBlockRequest}
              addElement={addElement}
            />
          ) : null}
          {currentStep > 0 ? (
            <LinkObjectDisplayer
              itemLoading={itemLoading}
              type={productElement["type"]}
              showValue={showValue}
              toggleAccordion={toggleAccordion}
              linkObject={formData["link_object"]}
              accordionState={accordionState}
              handleChange={handleChange}
              handleChangeVisibility={handleChangeVisibility}
              indexFormation={""}
              durationFormData={durationFormData as any}
              isProgramProduct={isProgramProduct}
              canBeHide={canBeHide}
            />
          ) : null}
          <div className="flex flex-row w-full mt-3 justify-between">
            {currentStep === 0 ? (
              <>
                <div
                  onClick={(e) => {
                    productElement !== null && !itemLoading
                      ? addElementAndGoNext()
                      : null;
                  }}
                  className={`p-3 bg-uimm-blue-1 text-center w-32 md:w-40 ml-auto text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30 cursor-pointer ${
                    productElement == null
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
        </div>
      </form>
    </div>
  );
};

export default FormationCreate;
