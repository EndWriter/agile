import CertificationDisplay from "@/components/(dashboardEditor)/DisplayerType.tsx/CertificationDisplay";
import ChildrenLoader from "../../Modal/Create/Loader/ChildrenLoader";
import ModuleDisplay from "@/components/(dashboardEditor)/DisplayerType.tsx/ModuleDisplay";
import { findTypeOf } from "@/utils/typeHandler/findTypeOf";
import {
  BlocFormData,
  CertificationFormData,
  CompetenceFormData,
  DurationChapter,
  ModuleFormData,
} from "../../Modal/formsModal";
import { ChangeEvent } from "react";
import CompetenceDisplay from "@/components/(dashboardEditor)/DisplayerType.tsx/CompetenceDisplay";
import BlocDisplay from "@/components/(dashboardEditor)/DisplayerType.tsx/BlocDisplay";

export default function LinkObjectDisplayer({
  itemLoading,
  type,
  showValue,
  toggleAccordion,
  linkObject,
  accordionState,
  handleChange,
  handleChangeVisibility,
  indexFormation,
  durationFormData,
  isProgramProduct,
  canBeHide,
}: {
  itemLoading: boolean;
  linkObject: any;
  type: string;
  showValue: boolean;
  handleChangeVisibility?: (type: string, id: string) => void;
  accordionState: string[];
  toggleAccordion: Function;
  handleChange: (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
    id?: string
  ) => void;
  indexFormation: string;
  durationFormData?: DurationChapter<
    "certification" | "block" | "skill" | "module"
  >;
  isProgramProduct?: boolean;
  canBeHide?: boolean;
}) {
  return (
    <>
      {itemLoading !== undefined && !itemLoading ? (
        <div className="pb-4 mt-6">
          <p className="pb-1 font-semibold">Formation rattachée : </p>
          {linkObject !== null && linkObject !== undefined ? (
            findTypeOf(type as string, false, false) === "module" ? (
              <ModuleDisplay
                showValue={showValue}
                toggleAccordion={toggleAccordion}
                formData={linkObject as ModuleFormData}
                handleChange={handleChange}
                accordionState={accordionState}
                elementIndex={indexFormation}
                isEditable={false}
                durationFormData={durationFormData as DurationChapter<"module">}
                handleChangeVisibility={handleChangeVisibility}
                actualFather={isProgramProduct ? "program-product" : "produit"}
                canBeDeleted={false}
                canBeMoved={false}
                canBeHide={canBeHide}
              />
            ) : findTypeOf(type as string, false, false) === "competence" ? (
              <CompetenceDisplay
                showValue={showValue}
                toggleAccordion={toggleAccordion}
                formData={linkObject as CompetenceFormData}
                handleChange={handleChange}
                accordionState={accordionState}
                elementIndex={indexFormation}
                isEditable={false}
                durationFormData={durationFormData as DurationChapter<"skill">}
                handleChangeVisibility={handleChangeVisibility}
                actualFather={isProgramProduct ? "program-product" : "produit"}
                canBeDeleted={false}
                canBeMoved={false}
                canBeHide={canBeHide}
              />
            ) : findTypeOf(type as string, false, false) === "bloc" ? (
              <BlocDisplay
                showValue={showValue}
                toggleAccordion={toggleAccordion}
                formData={linkObject as BlocFormData}
                handleChange={handleChange}
                accordionState={accordionState}
                elementIndex={indexFormation}
                isEditable={false}
                durationFormData={durationFormData as DurationChapter<"block">}
                handleChangeVisibility={handleChangeVisibility}
                actualFather={isProgramProduct ? "program-product" : "produit"}
                canBeDeleted={false}
                canBeMoved={false}
                canBeHide={canBeHide}
              />
            ) : findTypeOf(type as string, false, false) === "certification" ? (
              <CertificationDisplay
                showValue={showValue}
                toggleAccordion={toggleAccordion}
                formData={linkObject as CertificationFormData}
                handleChange={handleChange}
                accordionState={accordionState}
                elementIndex={indexFormation}
                isEditable={false}
                durationFormData={
                  durationFormData as DurationChapter<"certification">
                }
                handleChangeVisibility={handleChangeVisibility}
                actualFather={isProgramProduct ? "program-product" : "produit"}
                canBeDeleted={false}
                canBeMoved={false}
                canBeHide={canBeHide}
              />
            ) : null
          ) : (
            <p>
              Une erreur est survenue, impossible de relier l&apos;élément lié.
            </p>
          )}
        </div>
      ) : true ? (
        <ChildrenLoader />
      ) : null}
    </>
  );
}
