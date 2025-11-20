import { Dispatch, SetStateAction } from "react";
import {
  DurationChapter,
  FormationFormData,
  ModuleFormData,
  ProduitFormData,
} from "../../formsModal";
import AttachedItemSelector from "./ProduitEditorSection/AttachedItemSelector";
import ProduitDisplay from "@/components/(dashboardEditor)/DisplayerType.tsx/ProduitDisplay";
import ChildrenLoader from "../Loader/ChildrenLoader";
import { FieldsBuilder } from "@/utils/FieldsBuilder";
import { ModuleDataInterface } from "@/interfaces/dataInterface";

const ProduitViewer = ({
  formData,
  handleChange,
  isEditable,
  toggleAccordion,
  accordionState,
  handleAddChildren,
  itemLoading,
  similarProductsLoading,
  isSimilarProduct,
  isProgramProduct,
  user,
  indexProduit,
  handleChangeVisibility,
  handleOpenPdf,
  durationFormData,
}: {
  handleChange: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
    id?: string
  ) => void;
  formData: ProduitFormData;
  isEditable: boolean;
  setOpenSimilarRelationsModal?: Dispatch<SetStateAction<boolean>>;
  toggleAccordion: Function;
  accordionState: string[];
  handleAddChildren?: (
    type: string,
    mode: string,
    idToDelete?: number[]
  ) => void;
  similarProductsLoading: boolean;
  isSimilarProduct?: boolean;
  isProgramProduct?: boolean;
  user: any;
  itemLoading: boolean;
  indexProduit: string;
  handleChangeVisibility?: (type: string, id: string) => void;
  handleOpenPdf?: (index: string, id: string) => void;
  durationFormData?: DurationChapter<
    "certification" | "block" | "skill" | "module"
  >;
}) => {
  // Create a unified field extraction function to handle data from multiple sources
  const getFieldContent = (fieldName: string): any => {
    // First try to find the field in the product's fields
    if (formData.fields && Array.isArray(formData.fields)) {
      const productField = formData.fields.find(
        (field) => field.name === fieldName
      );
      if (productField && productField.content) {
        return productField.content;
      }
    }

    // Then try to find in the link_object.fields (formation fields)
    if (
      formData.link_object?.fields &&
      Array.isArray(formData.link_object.fields)
    ) {
      const formationField = formData.link_object.fields.find(
        (field) => field.name === fieldName || field.name === fieldName
      );
      if (formationField && formationField.content) {
        return formationField.content;
      }
    }

    // If there's another level (link_object.link_object.fields - for module)
    if (
      (formData.link_object?.link_object as ModuleDataInterface)?.fields &&
      Array.isArray(
        (formData.link_object?.link_object as ModuleDataInterface).fields
      )
    ) {
      const moduleField = (
        formData.link_object?.link_object as ModuleDataInterface
      ).fields.find((field) => field.name === fieldName);
      if (moduleField && moduleField.content) {
        return moduleField.content;
      }
    }

    // Direct properties on the product
    if (fieldName in formData) {
      return formData[fieldName as keyof ProduitFormData];
    }

    // Direct properties on the link_object (formation)
    if (formData.link_object && fieldName in formData.link_object) {
      return formData.link_object[
        fieldName as keyof typeof formData.link_object
      ];
    }

    return null;
  };

  // Map of field names to their respective sources
  const fieldMappings = {
    // Product fields
    product_margin: "product_margin",
    product_tva: "product_tva",
    product_contacts: "product_contacts",
    product_funders_description: "product_funders_description",
    product_long_public: "product_long_public",
    product_public: "product_public",
    product_long_prerequisites: "product_long_prerequisites",
    product_prerequisites: "product_prerequisites",
    product_cost: "product_cost",
    product_access: "product_access",
    product_success_rate: "product_success_rate",
    product_professionnal_integration_rate:
      "product_professionnal_integration_rate",

    // Formation fields
    long_objectives: "formation_long_objectives",
    objectives: "formation_objectives",
    long_program: "formation_long_program",
    program: "formation_program",
    long_public: "formation_long_public",
    long_prerequisites: "formation_long_prerequisites",
    prerequisites: "formation_prerequisites",
    handicap: "formation_handicap",
    long_method: "formation_long_method",
    method: "formation_method",
    delay: "formation_delay",
    long_evaluation: "formation_long_evaluation",
    evaluation: "formation_evaluation",
    validation: "formation_validation",
    price: "product_cost", // Use product cost for price
    access: "product_access",
    long_job_description: "formation_long_job_description",
    job_description: "formation_job_description",
    long_practical_applications: "formation_long_practical_applications",
    practical_applications: "formation_practical_applications",
    duration: "formation_duration",
    training_pace: "formation_duration", // May need adjustment
    career_opportunities: "formation_career_opportunities",
    further_study: "formation_further_study",
    training_benefits: "formation_training_benefits",

    // Module fields (if needed)
    module_method: "module_method",
    module_program: "module_program",
    module_goals: "module_goals",
  };

  // Get the field contents using our mappings
  const fields = Object.entries(fieldMappings).reduce(
    (acc, [key, mappedName]) => {
      acc[key] = getFieldContent(mappedName);
      return acc;
    },
    {} as Record<string, any>
  );

  // Extract remaining fields that weren't part of our mapping
  const extractedKeys = new Set(Object.keys(fieldMappings));

  // Helper function to get admin sites
  const getAdminSite = () => {
    if (formData.admin_site) {
      return formData.admin_site;
    }
    return "Pas de données";
  };

  // Helper function to get sites
  const getSites = () => {
    if (
      formData.link_object?.sites &&
      Array.isArray(formData.link_object.sites)
    ) {
      return formData.link_object.sites;
    }
    return [];
  };

  // Helper function to safely render HTML content
  const renderHtml = (content: any) => {
    if (typeof content === "string" && content.length > 0) {
      return (
        <p
          dangerouslySetInnerHTML={{ __html: content }}
          className="w-full bg-uimm-grey-3 rounded-md focus:outline-none text-uimm-gray-1"
        ></p>
      );
    }
    return (
      <p className="w-full bg-uimm-grey-3 rounded-md focus:outline-none text-uimm-gray-1">
        Pas de données
      </p>
    );
  };

  // Some elements are commented in case they need to reappear at one point
  return (
    <div className="px-5">
      <div className={`grid 2xl:grid-cols-3 w-full `}>
        <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Titre abrégé
            </label>
          </div>
          <p className="w-full bg-uimm-grey-3 rounded-md focus:outline-none text-uimm-gray-1">
            {formData.title || formData.short_title || "Pas de données"}
          </p>
        </div>
        <div className={`mb-2 relative w-full`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Code interne
            </label>
          </div>
          <p className="w-full bg-uimm-grey-3 rounded-md focus:outline-none text-uimm-gray-1">
            {formData.internal_code || "Pas de données"}
          </p>
        </div>
        {typeof formData.link_object?.is_custom == "boolean" ? (
          <div className={`mb-2 relative w-full`}>
            <div className="flex flex-row justify-between">
              <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
                Produit sur mesure
              </label>
            </div>
            <p className="w-full bg-uimm-grey-3 rounded-md focus:outline-none text-uimm-gray-1">
              {formData.link_object?.is_custom ? "Oui" : "Non"}
            </p>
          </div>
        ) : null}
      </div>
      <div className="grid xl:grid-cols-3 w-full">
        <div className={`mb-2 relative w-full`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Durée de validité (en mois)
            </label>
          </div>
          <p className="w-full bg-uimm-grey-3 rounded-md focus:outline-none text-uimm-gray-1">
            {formData.link_object?.accreditation_month_duration ||
              "Pas de données"}
          </p>
        </div>
        <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Public
            </label>
          </div>
          <p className="w-full bg-uimm-grey-3 rounded-md focus:outline-none text-uimm-gray-1">
            {formData.public_type || "Pas de données"}
          </p>
        </div>
        <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Domaine
            </label>
          </div>
          <p className="w-full bg-uimm-grey-3 rounded-md focus:outline-none text-uimm-gray-1">
            {formData.link_object?.domain || "Pas de données"}
          </p>
        </div>
      </div>
      <div className="grid 2xl:grid-cols-3 w-full">
        <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Sous domaine
            </label>
          </div>
          <p className="w-full bg-uimm-grey-3 rounded-md focus:outline-none text-uimm-gray-1">
            {formData.link_object?.subdomain || "Pas de données"}
          </p>
        </div>
        <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Niveau affiché au public
            </label>
          </div>
          <p className="w-full bg-uimm-grey-3 rounded-md focus:outline-none text-uimm-gray-1">
            {formData.link_object?.level_description || "Pas de données"}
          </p>
        </div>
        <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Contact public
            </label>
          </div>
          <p className="w-full bg-uimm-grey-3 rounded-md focus:outline-none text-uimm-gray-1">
            {fields.product_contacts || "Pas de données"}
          </p>
        </div>
        <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Niveau de qualification
            </label>
          </div>
          <p className="w-full bg-uimm-grey-3 rounded-md focus:outline-none text-uimm-gray-1">
            {formData.link_object?.level || "Pas de données"}
          </p>
        </div>
        <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Site gestionnaire
            </label>
          </div>
          <p className="w-full bg-uimm-grey-3 rounded-md focus:outline-none text-uimm-gray-1">
            {getAdminSite()}
          </p>
        </div>

        <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Lieux de formation
            </label>
          </div>
          <ul className="w-full list-disc bg-uimm-grey-3 ml-4 rounded-md focus:outline-none text-uimm-gray-1">
            {getSites().length > 0
              ? getSites().map((item: any, index: number) => (
                  <li key={index}>
                    {item.name !== undefined && item.name !== null
                      ? item.name
                      : item}
                  </li>
                ))
              : "Pas de données"}
          </ul>
        </div>
      </div>
      <div className={`w-[100%] mx-auto h-[4px] bg-uimm-blue-1 my-4`}></div>
      <div className="grid w-full">
        <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Objectifs de la formation
            </label>
          </div>
          {renderHtml(fields.long_objectives)}
        </div>
        {/* <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Récapitulatif des objectifs
            </label>
          </div>
          {renderHtml(fields.objectives)}
        </div> */}
        <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Programme de la formation
            </label>
          </div>
          {renderHtml(fields.long_program || getFieldContent("module_program"))}
        </div>
        {/* <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Résumé du programme
            </label>
          </div>
          {renderHtml(fields.program || getFieldContent("module_program"))}
        </div> */}
        <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Description du public (Pour offre commerciale)
            </label>
          </div>
          {renderHtml(
            fields.long_public ||
              fields.product_long_public ||
              fields.product_public
          )}
        </div>
        {/* <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Description résumé du public (Pour site web)
            </label>
          </div>
          {renderHtml(fields.product_public)}
        </div> */}
        <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Prérequis
            </label>
          </div>
          {renderHtml(
            fields.long_prerequisites ||
              fields.product_long_prerequisites ||
              fields.product_prerequisites
          )}
        </div>
        {/* <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Récapitulatif des prérequis
            </label>
          </div>
          {renderHtml(
            fields.prerequisites ||
              fields.product_prerequisites ||
              fields.product_prerequisites
          )}
        </div> */}
      </div>
      <div className={`w-[100%] mx-auto h-[4px] bg-uimm-cloud mt-4`}></div>

      <div className="grid w-full">
        <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Handicap
            </label>
          </div>
          {renderHtml(fields.handicap)}
        </div>
        <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Méthodes mobilisées
            </label>
          </div>
          {renderHtml(fields.long_method || getFieldContent("module_method"))}
        </div>
        {/* <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Récapitulatif des méthodes mobilisées
            </label>
          </div>
          {renderHtml(fields.method || getFieldContent("module_method"))}
        </div> */}
        <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Délai d&apos;accès
            </label>
          </div>
          {renderHtml(fields.delay)}
        </div>
        <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Modalités d&apos;évaluation
            </label>
          </div>
          {renderHtml(fields.long_evaluation)}
        </div>
        {/* <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Recapitulatif des modalités d&apos;évaluation
            </label>
          </div>
          {renderHtml(fields.evaluation)}
        </div> */}
        <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Validation
            </label>
          </div>
          {renderHtml(fields.validation)}
        </div>
        <div className={`w-[100%] mx-auto h-[4px] bg-uimm-green my-4`}></div>

        <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Financements possibles
            </label>
          </div>
          <div className="w-full bg-uimm-grey-3 rounded-md focus:outline-none text-uimm-gray-1">
            {formData.funders && formData.funders.length > 0
              ? formData.funders.map((item: any, index: number) => (
                  <span key={index} className="mr-2">
                    {item.name || item}
                  </span>
                ))
              : renderHtml(fields.product_funders_description)}
          </div>
        </div>
        <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Modalités d&apos;accès
            </label>
          </div>
          {renderHtml(fields.access || fields.product_access)}
        </div>
        <div className={`w-[100%] mx-auto h-[4px] bg-uimm-forum my-4`}></div>
      </div>
      <div className="grid w-full">
        {/* <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Description du métier
            </label>
          </div>
          {renderHtml(fields.long_job_description)}
        </div> */}
        {/* <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Récapitulatif de la description du métier
            </label>
          </div>
          {renderHtml(fields.job_description)}
        </div> */}
        {/* <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Applications pratiques
            </label>
          </div>
          {renderHtml(fields.long_practical_applications)}
        </div>
        <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Récapitulatif des applications pratiques
            </label>
          </div>
          {renderHtml(fields.practical_applications)}
        </div> */}

        <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Rythme de formation
            </label>
          </div>
          {renderHtml(fields.training_pace)}
        </div>
        {/* <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Perspectives de carrière
            </label>
          </div>
          {renderHtml(fields.career_opportunities)}
        </div>
        <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Poursuite d&apos;études
            </label>
          </div>
          {renderHtml(fields.further_study)}
        </div>
        <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Les plus de la formation
            </label>
          </div>
          {renderHtml(fields.training_benefits)}
        </div> */}
        <div className={`mb-2 relative w-full mx-auto`}>
          <div className="flex flex-row justify-between">
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              Durée affichée
            </label>
          </div>
          <div className="w-full bg-uimm-grey-3 rounded-md focus:outline-none text-uimm-gray-1">
            {formData.hours_duration ? (
              <p>{formData.hours_duration} heures</p>
            ) : (
              renderHtml(fields.duration)
            )}
          </div>
        </div>
        <div className="grid w-full">
          <AttachedItemSelector
            formData={formData.link_object as FormationFormData}
            handleChange={handleChange}
            isEditable={isEditable}
            accordionState={accordionState}
            toggleAccordion={toggleAccordion}
            similarProductsLoading={similarProductsLoading}
            isSimilarProduct={isSimilarProduct}
            isProgramProduct={isProgramProduct}
            itemLoading={itemLoading}
            user={user}
            indexProduit={indexProduit + "_"}
            handleAddChildren={handleAddChildren}
            handleChangeVisibility={handleChangeVisibility}
            durationFormData={durationFormData}
          />
          <div className={`w-[100%] mx-auto h-[4px] bg-uimm-orange my-4`}></div>
        </div>
        {/* <div className="grid gap-2 text-uimm-gray-1">
          <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
            Formations similaires
          </label>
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
                handleAddChildren={handleAddChildren}
                canBeDeleted={true}
                isSimilarProduct={true}
              />
            ))
          ) : (
            <p>Aucune formation similaire n&apos;a été trouvée.</p>
          )}
        </div> */}
        {/* <div className={`w-[100%] mx-auto h-[4px] bg-uimm-blue-1 my-4`}></div> */}
      </div>
    </div>
  );
};

export default ProduitViewer;
