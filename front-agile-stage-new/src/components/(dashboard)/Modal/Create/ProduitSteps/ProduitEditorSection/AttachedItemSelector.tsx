import BlocDisplay from "@/components/(dashboardEditor)/DisplayerType.tsx/BlocDisplay";
import CertificationDisplay from "@/components/(dashboardEditor)/DisplayerType.tsx/CertificationDisplay";
import CompetenceDisplay from "@/components/(dashboardEditor)/DisplayerType.tsx/CompetenceDisplay";
import ModuleDisplay from "@/components/(dashboardEditor)/DisplayerType.tsx/ModuleDisplay";
import {
  BlocFormData,
  CertificationFormData,
  CompetenceFormData,
  DurationChapter,
  FormationFormData,
  ModuleFormData,
  ProduitFormData,
} from "../../../formsModal";
import { findTypeOf } from "@/utils/typeHandler/findTypeOf";
import ChildrenLoader from "../../Loader/ChildrenLoader";
import {
  BlocDataInterface,
  CertificationDataInterface,
  CompetenceDataInterface,
} from "@/interfaces/dataInterface";

const AttachedItemSelector = ({
  formData,
  handleChange,
  isEditable,
  toggleAccordion,
  accordionState,

  similarProductsLoading,
  isSimilarProduct,
  isProgramProduct,
  user,
  itemLoading,
  indexProduit,
  handleAddChildren,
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
  formData: FormationFormData;
  isEditable: boolean;
  toggleAccordion: Function;
  accordionState: string[];
  similarProductsLoading: boolean;
  isSimilarProduct?: boolean;
  isProgramProduct?: boolean;
  user: any;
  itemLoading: boolean;
  indexProduit: string;
  handleAddChildren?: (
    type: string,
    mode: string,
    idToDelete?: number[]
  ) => void;
  handleChangeVisibility?: (type: string, id: string) => void;
  handleOpenPdf?: (index: string, id: string) => void;
  durationFormData?: DurationChapter<
    "certification" | "block" | "skill" | "module"
  >;
}) => {
  return (
    <>
      {!isSimilarProduct &&
      (itemLoading == undefined ||
        (itemLoading !== undefined && !itemLoading)) ? (
        <div className="pb-4 mt-6">
          <p className="pb-1 text-uimm-gray-1 font-semibold">
            Formation rattachée :{" "}
          </p>
          {formData["link_object"] !== null &&
          formData["link_object"] !== undefined ? (
            findTypeOf(formData["type"] as string, false, false) ===
            "module" ? (
              <ModuleDisplay
                showValue={false}
                toggleAccordion={toggleAccordion}
                formData={formData["link_object"] as ModuleFormData}
                handleChange={handleChange}
                accordionState={accordionState}
                elementIndex={indexProduit + "module_0"}
                isEditable={false}
                actualFather="program-product"
                canBeDeleted={false}
                canBeMoved={false}
                canBeHide={isEditable}
                handleAddChildren={handleAddChildren}
                handleChangeVisibility={handleChangeVisibility}
                durationFormData={durationFormData as any}
              />
            ) : findTypeOf(formData["type"] as string, false, false) ===
              "competence" ? (
              <CompetenceDisplay
                showValue={false}
                toggleAccordion={toggleAccordion}
                formData={formData["link_object"] as CompetenceDataInterface}
                handleChange={handleChange}
                accordionState={accordionState}
                elementIndex={indexProduit + "skill_0"}
                isEditable={false}
                actualFather="program-product"
                canBeDeleted={false}
                canBeMoved={false}
                canBeHide={isEditable}
                handleAddChildren={handleAddChildren}
                handleChangeVisibility={handleChangeVisibility}
                durationFormData={durationFormData as any}
              />
            ) : findTypeOf(formData["type"] as string, false, false) ===
              "bloc" ? (
              <BlocDisplay
                showValue={false}
                toggleAccordion={toggleAccordion}
                formData={formData["link_object"] as BlocDataInterface}
                handleChange={handleChange}
                accordionState={accordionState}
                elementIndex={indexProduit + "block_0"}
                isEditable={false}
                actualFather="program-product"
                canBeDeleted={false}
                canBeMoved={false}
                canBeHide={isEditable}
                handleAddChildren={handleAddChildren}
                handleChangeVisibility={handleChangeVisibility}
                durationFormData={durationFormData as any}
              />
            ) : findTypeOf(formData["type"] as string, false, false) ===
              "certification" ? (
              <CertificationDisplay
                showValue={false}
                toggleAccordion={toggleAccordion}
                formData={formData["link_object"] as CertificationDataInterface}
                handleChange={handleChange}
                accordionState={accordionState}
                elementIndex={indexProduit + "certification_0"}
                isEditable={false}
                actualFather="program-product"
                canBeDeleted={false}
                canBeMoved={false}
                canBeHide={isEditable}
                handleAddChildren={handleAddChildren}
                handleChangeVisibility={handleChangeVisibility}
                durationFormData={durationFormData as any}
              />
            ) : null
          ) : (
            <p>
              Une erreur est survenue, impossible de relier l&apos;élément lié.
            </p>
          )}
        </div>
      ) : !isSimilarProduct ? (
        <ChildrenLoader />
      ) : null}
    </>
  );
};
export default AttachedItemSelector;
