"use client";
import { MdClose } from "react-icons/md";
import InputModal from "../inputType/InputModal";
import PageSelector from "./PageSelector.tsx/PageSelector";
import { Dispatch, SetStateAction, useState } from "react";
import PageInputs from "./PageSelector.tsx/PageInputs";
import IcomoonReact from "icomoon-react";
import iconSet from "../../../../../public/fonts/selection.json";
import { showPlaceholder } from "ckeditor5";
import { toast } from "react-toastify";
import {
  createFormModalKit,
  formModalKit,
  PageChapterType,
  PageChapterType1,
  PageChapterType2,
  PageChapterType3,
  PageChapterType4,
} from "../../TableKitContractual/interfaceKit";
import TableFiches from "../../TableFiches/TableFiches";
import { useSession } from "next-auth/react";
import { User } from "next-auth";
import { KitFormData } from "../formsModal";
import MultiCheck from "../inputType/MultiCheck";
import SelectModal from "../inputType/selectModal";
import handleAddChildrenEditorPage from "@/utils/editor/page/handleAddChildrenEditorPage";
import { CustomSimpleLoader } from "./Loader/CustomSimpleLoader";
import { formatDataToSendFiche } from "@/utils/fiche-contractuelle/formatDataToSendFiche";
import { getHeader } from "@/utils/fetch/getHeader";

export default function ContractualKitCreate({
  handleChange,
  isOpen,
  setIsOpen,
  formData,
  setFormData,
  setData,
}: {
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isOpen: boolean;
  setIsOpen: Function;
  formData: formModalKit;
  setFormData: Dispatch<SetStateAction<formModalKit>>;
  setData: Dispatch<SetStateAction<any>>;
}) {
  const { data } = useSession();
  const user: User = (data as any).user;
  const [imageSrc, setImageSrc] = useState<{ index: string; file: File }[]>([]);
  const [pagesSelected, setPagesSelected] = useState<number[]>([]);
  const [pageType, setPageType] = useState<number>();
  const [step, setStep] = useState<number>(0);
  const [accordionState, setAccordionState] = useState<string[]>([]);
  const [blockRequest, setBlockRequest] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const toggleAccordion = (path: string) => {
    setAccordionState(
      (prevOpenItems) =>
        prevOpenItems.includes(path)
          ? prevOpenItems.filter((itemPath) => itemPath !== path) // Close item
          : [...prevOpenItems, path] // Open item
    );
  };

  const handleAddPage = (index: number) => {
    pagesSelected[index] = pageType !== undefined ? pageType : 0;
    setPagesSelected([...pagesSelected]);
    const previousPages = formData.pages;
    let pageToAdd: PageChapterType<any> =
      pageType == 0
        ? PageChapterType1
        : pageType == 1
        ? PageChapterType2
        : pageType == 2
        ? PageChapterType3
        : PageChapterType4;

    previousPages.push(pageToAdd);
    setFormData((prev: formModalKit) => ({ ...prev, pages: previousPages }));
  };

  const createKit = async () => {
    setIsLoading(true);
    const sendFormData = formatDataToSendFiche(formData, imageSrc);
    const response = await fetch(
      process.env.NEXT_API_DOMAIN + "api/fiche-contractuelle/create",
      {
        method: "POST",
        headers: getHeader(user),
        body: sendFormData,
      }
    );
    const data = await response.json();
    if (
      data.error == undefined &&
      response.ok &&
      (response.status == 201 || response.status == 200)
    ) {
      toast.success(data.message);
      setData((prev: formModalKit[]) => [data.content, ...prev]);
      setFormData(createFormModalKit());
      setIsLoading(false);
      setIsOpen(false);
    } else {
      if (data.error !== undefined) {
        toast.error(data.error);
      } else {
        toast.error("Une erreur est survenue");
      }
      setIsLoading(false);

      return;
    }
  };

  const handleAddChildren = async (
    type: string,
    mode: string,
    idToDelete?: number[]
  ) => {
    handleAddChildrenEditorPage(
      [],
      type,
      mode,
      "fiche-contractuelle",
      formData,
      () => {
        console.log();
      },
      () => {
        console.log();
      },
      setFormData,
      user,
      idToDelete as any
    );
  };

  const handleOrderChange = (id: number, up: boolean) => {
    const numberToAdd = up ? 1 : -1;
    let prevFormData = formData;
    let knowChildren = "pages";
    // Get the childrens
    const childrens = (prevFormData as any)[knowChildren];
    // Find the children index
    const index = id;
    // Define the new position
    const newPosition = index + numberToAdd;

    // Remove child from the array
    const [children] = childrens.splice(index, 1);
    // Add child to the new position
    childrens.splice(newPosition, 0, children);
    // Update order of all children to match new position in db
    childrens.forEach((child: any, idx: number) => {
      child.order = idx;
    });
    // Actualize formData
    setFormData((prevFormData: any) => ({
      ...prevFormData,
      [knowChildren]: childrens,
    }));
  };
  return (
    <div
      className={` min-h-[calc(100vh+5rem)] h-full  w-screen  overflow-y-auto fixed items-center z-20  -top-8 left-0 justify-center bg-uimm-gray-1/70 ${
        isOpen ? "flex" : "hidden"
      }`}
    >
      <div
        className={`min-h-full translate-x-2 grid place-items-start !overflow-auto h-full py-16 w-full relative z-50`}
      >
        <div
          className={` grid  bg-uimm-white h-auto w-[80%] mx-auto rounded-md  p-4 `}
        >
          <div className="flex flex-row items-center justify-between w-full">
            <h2 className="text-lg font-semibold">Nouveau document</h2>
            <button type="button" onClick={() => setIsOpen(false)}>
              <MdClose className="w-5 h-5" />
            </button>
          </div>
          <div className="flex flex-row space-x-4 w-full">
            <InputModal
              showValue={false}
              name={"title"}
              value={formData["title"]}
              formData={formData}
              required={true}
              label={"Nom du document"}
              handleChange={handleChange}
              type="text"
              isEditable={true}
              placeholder="..."
            />
          </div>
          <div className="mb-2 2xl:flex justify-center">
            <div className="w-full mr-5">
              <SelectModal
                name={"certif_type"}
                data={formData["certif_type"]}
                handleChange={handleChange}
                options={[]}
                placeholder=""
                label="Type de certification"
                required={false}
                isEditable={true}
                multiSelect={false}
                request={true}
              />
            </div>
            <div className="w-full">
              <SelectModal
                name={"public_type"}
                data={formData["public_type"]}
                showRequired={false}
                required={false}
                label={"Public"}
                handleChange={handleChange}
                isEditable={true}
                multiSelect={false}
                request={true}
                placeholder=""
                options={[]}
              />
            </div>
          </div>
          <div className="flex flex-row space-x-4 w-full"></div>

          {step === 0 ? (
            <>
              <p className="my-2 mb-4 text-lg">
                {" "}
                Choisissez un modèle pour votre première page :
                <span className="text-uimm-red ml-2">*</span>
              </p>
              <PageSelector
                setPageType={setPageType}
                index={0}
                pageType={pageType}
              />
              <button
                onClick={() => {
                  if (
                    formData["title"] !== undefined &&
                    formData["title"].length > 0 &&
                    pageType !== undefined
                  ) {
                    setStep(1);
                    handleAddPage(0);
                  } else {
                    toast.error(
                      formData["title"] == undefined ||
                        formData["title"].length == 0
                        ? "Merci de sélectionner un nom pour votre document avant de continuer"
                        : "Merci de sélectionner une page avant de continuer"
                    );
                  }
                }}
                className={`p-3 mt-4 bg-uimm-blue-1 w-52 mx-auto text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30  ${
                  pageType === undefined
                    ? " hover:shadow-none cursor-default bg-uimm-greydisable !text-uimm-gray-2 hover:bg-uimm-greydisable"
                    : "cursor-pointer"
                }`}
                disabled={pageType === undefined}
              >
                Ajouter la page
              </button>
            </>
          ) : (
            <>
              <p className="my-2 mb-4 text-lg">
                {" "}
                Remplissez chaque champ du formulaire que vous souhaitez voir
                apparaitre dans le document. Les champs laissés vides ne seront
                pas visibles.
              </p>
              <div className="grid mb-6 space-y-4">
                {formData.pages.length > 0 ? (
                  formData.pages.map((page, index) => (
                    <PageInputs
                      index={index + 2}
                      toggleAccordion={toggleAccordion}
                      handleChange={handleChange as any}
                      setBlockRequest={setBlockRequest}
                      accordionState={accordionState}
                      formData={formData.pages[index]}
                      type={page.type}
                      isEditable={true}
                      imageSrc={imageSrc}
                      setImageSrc={setImageSrc}
                      movementMaxLength={formData.pages.length}
                      pageIndex={index + 2}
                      key={index}
                      handleAddChildren={handleAddChildren}
                      handleOrderChange={handleOrderChange}
                    />
                  ))
                ) : (
                  <p>
                    Un problème est survenu, aucune page n&apos;a été
                    séléctionnée
                  </p>
                )}
              </div>
              <p className="mb-4">Ajouter une autre page</p>
              <div className="flex justify-center gap-2 flex-col items-center">
                <PageSelector
                  setPageType={setPageType}
                  pageType={pageType}
                  index={pagesSelected.length + 1}
                />
                <div>
                  <button
                    onClick={() => {
                      setStep(1);
                      handleAddPage(pagesSelected.length);
                    }}
                    className={`p-3 mt-4 bg-uimm-blue-1 w-52 h-auto max-h-16 mx-auto text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30  ${
                      pagesSelected[0] === undefined
                        ? " hover:shadow-none cursor-default bg-uimm-greydisable !text-uimm-gray-2 hover:bg-uimm-greydisable"
                        : "cursor-pointer"
                    }`}
                    disabled={pagesSelected[0] === undefined}
                  >
                    Ajouter une page
                  </button>
                </div>
              </div>
              <div className="flex flex-row mt-4 justify-center space-x-6 items-center">
                {/* <button
                  onClick={() => {
                    setStep(1);
                  }}
                  className={`p-3 mt-4 px-5 bg-uimm-blue-1 h-auto  text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30  ${
                    pagesSelected[0] === undefined
                      ? " hover:shadow-none cursor-default bg-uimm-greydisable !text-uimm-gray-2 hover:bg-uimm-greydisable"
                      : "cursor-pointer"
                  }`}
                  disabled={pagesSelected[0] === undefined}
                >
                  <div className="flex flex-row items-center space-x-2">
                    <IcomoonReact
                      icon="open_in_new"
                      iconSet={iconSet}
                      color="white"
                      className="h-5 w-5 "
                    />
                    <p>Voir un apercu du document</p>
                  </div>
                </button> */}
                <button
                  onClick={() => {
                    createKit();
                    setStep(1);
                  }}
                  className={`p-3 mt-4 px-5 bg-uimm-blue-1 h-auto  text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30  ${
                    pagesSelected[0] === undefined
                      ? " hover:shadow-none cursor-default bg-uimm-greydisable !text-uimm-gray-2 hover:bg-uimm-greydisable"
                      : "cursor-pointer"
                  }`}
                  disabled={pagesSelected[0] === undefined || isLoading}
                >
                  {isLoading ? (
                    <p className="flex items-center gap-2 justify-center -ml-2">
                      <CustomSimpleLoader className="fill-uimm-white !text-uimm-gray-1 !w-6 !h-6" />
                      Ajout en cours..
                    </p>
                  ) : (
                    "Enregistrer"
                  )}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
