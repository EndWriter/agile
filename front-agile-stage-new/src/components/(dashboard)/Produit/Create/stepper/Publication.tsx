import AddElementModal from "@/components/(dashboard)/Modal/AddElementModal";
import AddSimilarProductModal from "@/components/(dashboard)/Modal/AddSimilarProductModal";
import ChildrenLoader from "@/components/(dashboard)/Modal/Create/Loader/ChildrenLoader";
import { ProduitFormData } from "@/components/(dashboard)/Modal/formsModal";
import { KitDataInterface } from "@/components/(dashboard)/TableKitCommercial/interfaceKit";
import ProduitDisplay from "@/components/(dashboardEditor)/DisplayerType.tsx/ProduitDisplay";
import CommercialDisplay from "@/components/(dashboardEditor)/ProgramEditor/display/CommercialDisplay";
import { findDurationByType } from "@/components/(dashboardEditor)/ProgramEditor/functions/BuildDurationForm";
import { Commercial } from "@/components/(dashboardEditor)/ProgramEditor/ProgramTypes";
import { fetchMultipleElements } from "@/utils/editor/page/handleAddChildrenEditorPage";
import { FieldsBuilder } from "@/utils/FieldsBuilder";
import { fetchSimilarProducts } from "@/utils/products/functionsProductEditor";
import { User } from "next-auth";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { CtaPlusIcon } from "../../../../../../public/icons/CtaPlusIcon";
import SelectModal from "@/components/(dashboard)/Modal/inputType/selectModal";
import Tooltip from "@/utils/tooltip/tooltip";

export default function Publication({
  handleChange,
  isEditable,
  formData,
  setBlockRequest,
  user,
  isSimilarProduct,
  isProgramProduct,
  handleChangeVisibility,
  handleAddChildren,
}: {
  handleChange: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => void;
  isEditable: boolean;
  formData: ProduitFormData;

  setBlockRequest: Dispatch<SetStateAction<boolean>>;
  user: User;
  isSimilarProduct?: boolean;
  isProgramProduct?: boolean;
  handleChangeVisibility?: (type: string, id: string) => void;
  handleAddChildren?: (
    type: string,
    mode: string,
    idToDelete?: number[]
  ) => void;
}) {
  // Use to open accordeon
  const [accordionState, setAccordionState] = useState<string[]>([
    "bloc",
    "competence",
    "module",
    "certification",
  ]);

  // Similar Products parts
  const [similarProducts, setSimilarProducts] = useState<
    ProduitFormData[] | null
  >(
    formData["similar_products_relation"] !== undefined &&
      formData["similar_products_relation"] !== null &&
      formData["similar_products_relation"].length > 0
      ? (formData["similar_products_relation"] as ProduitFormData[])
      : []
  );

  const [similarProductsLoading, setSimilarProductsLoading] =
    useState<boolean>(false);
  const [selectedElement, setSelectedElement] = useState<number[]>(
    formData["similar_products_relation"] !== undefined &&
      formData["similar_products_relation"] !== null &&
      formData["similar_products_relation"].length > 0
      ? (formData["similar_products_relation"] as any)
      : []
  );
  const [openSimilarRelationsModal, setOpenSimilarRelationsModal] =
    useState<boolean>(false);

  // Fiche commerciale parts
  const [imageSrc, setImageSrc] = useState<{ index: string; file: File }[]>([]);

  const [commercialProductsLoading, setCommercialProductsLoading] =
    useState<boolean>(false);
  const [selectedCommercial, setSelectedCommercial] = useState<number[]>(
    formData["commercial_chapters"] !== undefined &&
      formData["commercial_chapters"] !== null &&
      formData["commercial_chapters"].length > 0
      ? formData["commercial_chapters"].map((chapter: any) => chapter.id)
      : []
  );

  const [openCommercialModal, setOpenCommercialModal] =
    useState<boolean>(false);

  // Modify the similar products when the similarProducts update
  useEffect(() => {
    if (Array.isArray(similarProducts) && similarProducts.length > 0) {
      const prevValue = formData["similar_products_relation"] || [];
      if (JSON.stringify(prevValue) !== JSON.stringify(similarProducts)) {
        const timeoutId = setTimeout(() => {
          handleChange({
            target: {
              name: "similar_products_relation",
              value: similarProducts,
            },
          } as any);
        }, 500);
        return () => clearTimeout(timeoutId); // Cleanup the timeout if effect runs again
      }
    }
  }, [similarProducts]);

  // Handle the accordion state
  const toggleAccordion = (path: string) => {
    setAccordionState(
      (prevOpenItems) =>
        prevOpenItems.includes(path)
          ? prevOpenItems.filter((itemPath) => itemPath !== path) // Close
          : [...prevOpenItems, path] // Open
    );
  };

  // Fetch similar products
  const awaitFetchSimilarProducts = async () => {
    setSimilarProductsLoading(true);
    await fetchSimilarProducts(
      selectedElement,
      user as any,
      formData,
      setSimilarProducts
    );
    setTimeout(() => setSimilarProductsLoading(false), 500);
  };

  const handleAddSimilarProduct = () => {
    awaitFetchSimilarProducts();
  };

  const handleAddChildrenSimilarProducts = (
    tab: string,
    mode: string,
    idToDel?: number[]
  ) => {
    let idToDelete = (idToDel as any)[0];
    if (mode === "delete") {
      const newSimilarProductsIds = selectedElement.filter(
        (id) => id !== idToDelete
      );
      let newArray =
        similarProducts !== null
          ? similarProducts.filter(
              (item: ProduitFormData) => item.id !== idToDelete
            )
          : [];
      setSimilarProducts(newArray);
      handleChange({
        target: {
          name: "similar_products_relation",
          value: newArray,
        },
      } as any);
      setSelectedElement(newArray as any);
    }
  };

  // Function to add the commercials
  const handleCommercialElement = async (
    type: string,
    mode: string,
    idToDelete?: number[]
  ) => {
    let commercials: Commercial[] = [];
    if (mode !== "delete") {
      // Set loading to true then fetch with an array of ids
      setCommercialProductsLoading(true);
      const data = await fetchMultipleElements(
        selectedCommercial,
        "fiche-commerciale",
        user as User
      );
      // Transform the data into commercial elements
      commercials = data.map((item: KitDataInterface, index: number) => {
        const pages = JSON.parse(item.json).pages;
        return {
          id: item.id,
          is_visible: true,
          title: item.title,
          json: pages,
          section_order: index + 1,
          program_id: 0,
          section_id: 0,
          type: "Commercial",
          page_counter: pages.length,
        };
      });
    } else {
      commercials = (formData["commercial_chapters"] as any).filter(
        (item: any) => !idToDelete?.includes(item.id)
      ) as any;
    }
    // Apply the handle change with the transformation in Commercial
    handleChange({
      target: {
        name: "commercial_chapters",
        value: commercials,
      },
    } as any);
    setCommercialProductsLoading(false);
  };
  
  const handlePrimiaryPartner = (formData: ProduitFormData) => {    
    const primaryPartners = formData["partners"].filter(partner => partner.is_secondary === false);
    return primaryPartners;
  }

  const handleSecondaryPartner = (formData: ProduitFormData) => {    
    const secondaryPartners = formData["partners"].filter(partner => partner.is_secondary === true);
    return secondaryPartners;
  }

  const handlePrimaryPartnerChange = (partners: any[]) => {
    const currentSecondaryPartners = formData["partners"]?.filter(
      (partner: any) => partner.is_secondary === true
    ) || [];
    
    const primaryPartners = partners.map((partner: any) => ({
      name: partner['name'],
      is_secondary: false
    }));
    
    const allPartners = [...primaryPartners, ...currentSecondaryPartners];
    
    handleChange({
      target: {
        name: "partners",
        value: allPartners,
      },
    } as any);
  };

  const handleSecondaryPartnerChange = (partners: any[]) => {
    const currentPrimaryPartners = formData["partners"]?.filter(
      (partner: any) => partner.is_secondary === false
    ) || [];
    
    const secondaryPartners = partners.map((partner: any) => ({
      name: partner['name'],
      is_secondary: true
    }));
    
    const allPartners = [...currentPrimaryPartners, ...secondaryPartners];
    
    handleChange({
      target: {
        name: "partners",
        value: allPartners,
      },
    } as any);
  };
  return (
    <div className="grid space-y-4">
      <div
        id="product_publication"
        className="grid !text-uimm-gray-1 border border-uimm-gray-1 px-3 pt-2 pb-2 rounded-[4px]"
      >
        <h3 className="text-xl font-semibold pb-3">Publication</h3>
        <div className="grid 2xl:grid-cols-2 2xl:gap-4 w-full mb-5">
          <SelectModal
            name={"partners"}
            data={handlePrimiaryPartner(formData)}
            required={false}
            label={"Partenaires principaux"}
            handleChange={(e: any) => {
              if (e.target.name === "partners") {
                handlePrimaryPartnerChange(e.target.value);
              }
            }}
            isEditable={isEditable}
            multiSelect={true}
            request={true}
            placeholder=""
            options={[]}
          />

          <SelectModal
            name={"partners"}
            data={handleSecondaryPartner(formData)}
            required={false}
            label={"Partenaires secondaires"}
            handleChange={(e: any) => {
              if (e.target.name === "partners") {
                handleSecondaryPartnerChange(e.target.value);
              }
            }}
            isEditable={isEditable}
            multiSelect={true}
            request={true}
            placeholder=""
            options={[]}
          />
        </div>
        <SelectModal
          name={"access_level"}
          data={formData["access_level"]}
          required={false}
          label={"Niveau d'accès"}
          handleChange={
            handleChange
          }
          isEditable={isEditable}
          multiSelect={false}
          request={true}
          placeholder=""
          options={[]}
          textTooltip="Obligatoire pour site Nodevo"
        />
        {openCommercialModal && !isSimilarProduct ? (
          <AddElementModal
            setIsOpen={setOpenCommercialModal}
            isOpen={openCommercialModal}
            type={"fiche-commerciale"}
            selectedElement={selectedCommercial}
            setSelectedElement={setSelectedCommercial}
            handleAddChildren={handleCommercialElement}
          />
        ) : null}
        {openSimilarRelationsModal && !isSimilarProduct ? (
          <AddSimilarProductModal
            setIsOpen={setOpenSimilarRelationsModal}
            isOpen={openSimilarRelationsModal}
            selectedElement={selectedElement}
            formData={formData}
            setSelectedElement={setSelectedElement}
            handleAddSimilarProduct={handleAddSimilarProduct}
          />
        ) : null}
        {!isSimilarProduct ? (
          <p className="text-uimm-gray-1 font-semibold flex flex-row items-center">
            Fiches commerciales associées
          </p>
        ) : null}
        {!isSimilarProduct && !isProgramProduct ? (
          <div className="grid gap-2 my-2 mb-3 text-uimm-gray-1">
            {commercialProductsLoading ? (
              <ChildrenLoader />
            ) : !isSimilarProduct &&
              formData["commercial_chapters"] !== undefined &&
              formData["commercial_chapters"] !== null &&
              formData["commercial_chapters"].length > 0 ? (
              formData["commercial_chapters"].map(
                (chapter: any, index: number) => {
                  return (
                    <CommercialDisplay
                      key={chapter.id}
                      showValue={true}
                      toggleAccordion={toggleAccordion}
                      formData={chapter as Commercial}
                      handleChange={handleChange as any}
                      accordionState={accordionState}
                      elementIndex={index as any}
                      isEditable={false}
                      setBlockRequest={setBlockRequest}
                      handleAddChildren={handleCommercialElement}
                      imageSrc={imageSrc}
                      setImageSrc={setImageSrc}
                      handleChangeVisibility={handleChangeVisibility}
                      canBeMoved={false}
                      canBeDeleted={isEditable}
                      canBeHide={false}
                      programIndex={chapter.id as any}
                    />
                  );
                }
              )
            ) : (
              <p>Aucune fiche commerciale n&apos;a été trouvée.</p>
            )}
          </div>
        ) : null}
        {isEditable !== false ? (
          <button
            type="button"
            className="group px-3 py-3 max-w-[300px]  bg-uimm-white text-uimm-blue-1 font-semibold rounded-md border-2  self-start flex flex-row items-center justify-center gap-2 border-uimm-blue-1 hover:border-2 hover:shadow-md hover:shadow-uimm-gray-1/30"
            onClick={() => {
              setOpenCommercialModal !== undefined
                ? setOpenCommercialModal(true)
                : null;
            }}
          >
            <CtaPlusIcon className="w-3 h-3 group-hover:text-uimm-blue-1" />
            <span className="group-hover:text-uimm-blue-1 ">
              Ajouter une fiche commerciale
            </span>
          </button>
        ) : null}
        {isEditable ? (
          <div className="mt-4">
            <SelectModal
              name={"exports"}
              data={formData["exports"]}
              options={[]}
              required={false}
              label={"Publication"}
              handleChange={handleChange}
              isEditable={true}
              multiSelect={true}
              placeholder="..."
              request={true}
              textTooltip="Indiquez où ce produit doit être publié"
            />
          </div>
        ) : null}
      </div>
      <div
        id="product_publication"
        className="grid !text-uimm-gray-1 border border-uimm-gray-1 px-3 pt-2 pb-2 rounded-[4px]"
      >
        <Tooltip text={"Utilisé pour la solution BGF"}>
          <h3 className="text-xl font-semibold pb-3">Produits similaires</h3>
        </Tooltip>
        {!isSimilarProduct ? (
          <p className="text-uimm-gray-1  mb-2 font-semibold flex flex-row items-center">
            Produits similaires
          </p>
        ) : null}
        {!isSimilarProduct ? (
          <div className="grid gap-2 mb-3 text-uimm-gray-1">
            {similarProductsLoading ? (
              <ChildrenLoader />
            ) : !isSimilarProduct &&
              formData["similar_products_relation"] !== undefined &&
              formData["similar_products_relation"] !== null &&
              formData["similar_products_relation"].length > 0 ? (
              formData["similar_products_relation"].map((product, index) => (
                <ProduitDisplay
                  showValue={true}
                  key={index}
                  formData={product}
                  isEditable={false}
                  handleChange={handleChange}
                  accordionState={accordionState}
                  toggleAccordion={toggleAccordion}
                  indexProduit={"similar_product" + index}
                  handleAddChildren={handleAddChildrenSimilarProducts}
                  canBeDeleted={true}
                  isSimilarProduct={true}
                />
              ))
            ) : (
              <p>Aucun produit similaire n&apos;a été trouvée.</p>
            )}
          </div>
        ) : null}
        {isEditable !== false ? (
          <button
            type="button"
            className="group px-0 py-3  max-w-[300px] bg-uimm-white text-uimm-blue-1 font-semibold rounded-md border-2  self-start flex flex-row items-center justify-center gap-2 border-uimm-blue-1 hover:border-2 hover:shadow-md hover:shadow-uimm-gray-1/30"
            onClick={() => {
              setOpenSimilarRelationsModal !== undefined
                ? setOpenSimilarRelationsModal(true)
                : null;
            }}
          >
            <CtaPlusIcon className="w-3 h-3 group-hover:text-uimm-blue-1" />
            <span className="group-hover:text-uimm-blue-1 ">
              Ajouter un produit similaire
            </span>
          </button>
        ) : null}
      </div>
    </div>
  );
}
