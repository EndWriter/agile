import { MdKeyboardArrowDown } from "react-icons/md";
import {
  BlocFormData,
  CertificationFormData,
  CompetenceFormData,
  ModuleFormData,
  ProduitFormData,
} from "@/components/(dashboard)/Modal/formsModal";
import { getTypeIcon } from "@/utils/iconsFunctions";
import { HandlerBreak } from "@/utils/pdf/HandlerBreak";
import Tooltip from "@/utils/tooltip/tooltip";

export default function PdfProductSidebar({
  formData,
  toggleAccordion,
  elementIndex,
  accordionState,
  activePageBreaks,
  sectionIndex,
  chapterIndex,
  setHasUnappliedChanges,
  hasClickedApply
}: {
  formData: ProduitFormData;
  toggleAccordion: (string: string) => void;
  accordionState: string[];
  elementIndex: string;
  activePageBreaks: boolean;
  sectionIndex: number;
  chapterIndex: number;
  setHasUnappliedChanges: React.Dispatch<React.SetStateAction<boolean>>;
  hasClickedApply: boolean;
}) {
  return (
    <div key={elementIndex} className={`grid relative space-y-2 w-[100%]`}>
      {renderContentSidebar(
        formData.link_object?.type as string,
        formData.link_object?.link_object as any,
        elementIndex,
        toggleAccordion,
        accordionState,
        true,
        activePageBreaks,
        setHasUnappliedChanges,
        hasClickedApply
      )}
    </div>
  );
}

const renderContentSidebar = (
  type: string,
  formData:
    | CertificationFormData
    | BlocFormData
    | CompetenceFormData
    | ModuleFormData,
  elementIndex: string,
  toggleAccordion: (string: string) => void,
  accordionState: string[],
  firstElement: boolean,
  activePageBreaks: boolean,
  setHasUnappliedChanges: React.Dispatch<React.SetStateAction<boolean>>,
  hasClickedApply: boolean,
) => {
  switch (type.toLowerCase()) {
    case "certification":
      return (
        <PdfProductCertificationSidebar
          hasClickedApply={hasClickedApply}
          setHasUnappliedChanges={setHasUnappliedChanges}
          formData={formData as CertificationFormData}
          toggleAccordion={toggleAccordion}
          accordionState={accordionState}
          elementIndex={
            firstElement ? elementIndex : elementIndex + "_certification_0"
          }
          activePageBreaks={activePageBreaks}
        />
      );

    case "block":
      return (
        <PdfProductBlocSidebar
          hasClickedApply={hasClickedApply}
          setHasUnappliedChanges={setHasUnappliedChanges}
          formData={formData as BlocFormData}
          toggleAccordion={toggleAccordion}
          accordionState={accordionState}
          elementIndex={firstElement ? elementIndex : elementIndex + "_bloc_0"}
          activePageBreaks={activePageBreaks}
        />
      );

    case "skill":
      return (
        <PdfProductCompetenceSidebar
          hasClickedApply={hasClickedApply}
          setHasUnappliedChanges={setHasUnappliedChanges}
          formData={formData as CompetenceFormData}
          toggleAccordion={toggleAccordion}
          accordionState={accordionState}
          elementIndex={
            firstElement ? elementIndex : elementIndex + "_competence_0"
          }
          activePageBreaks={activePageBreaks}
        />
      );

    case "module":
      return (
        <PdfProductModuleSidebar
          hasClickedApply={hasClickedApply}
          setHasUnappliedChanges={setHasUnappliedChanges}
          formData={formData as ModuleFormData}
          elementIndex={
            firstElement ? elementIndex : elementIndex + "_module_0"
          }
          activePageBreaks={activePageBreaks}
        />
      );
  }
};

function PdfProductCertificationSidebar({
  formData,
  toggleAccordion,
  elementIndex,
  accordionState,
  activePageBreaks,
  setHasUnappliedChanges,
  hasClickedApply,
}: {
  formData: CertificationFormData;
  toggleAccordion: (string: string) => void;
  accordionState: string[];
  elementIndex: string;
  activePageBreaks: boolean;
  setHasUnappliedChanges: React.Dispatch<React.SetStateAction<boolean>>;
  hasClickedApply: boolean;
}) {
  const hasBlocs = formData.blocs && Array.isArray(formData.blocs) && formData.blocs.length > 0;

  return (
    <div key={elementIndex} className={`grid relative w-[100%]`}>
      <HandlerBreak
        hasClickedApply={hasClickedApply}
        setHasUnappliedChanges={setHasUnappliedChanges}
        dataContent={formData}
        activePageBreaks={(formData as any).page_break}
      />
      <div
        className={`flex justify-between group ${hasBlocs ? "cursor-pointer" : ""}`}
        onClick={() => toggleAccordion(elementIndex)}
      >
        <div className="flex gap-2 items-center justify-start">
          <div className="w-5 ">{getTypeIcon("certification")}</div>
          {formData.title.length > 30 ? (
            <Tooltip text={formData.title}>
              <p className={`line-clamp-1 text-left`}>{formData.title}</p>
            </Tooltip>
          ):( 
            <p className={`line-clamp-1 text-left`}>{formData.title}</p>
          )}        </div>
        {hasBlocs ? (
          <div className="flex flex-row">
            <button>
              <MdKeyboardArrowDown
                className={`w-6 transition-transform h-6 ${
                  accordionState.includes(elementIndex)
                    ? "rotate-180"
                    : "rotate-0"
                }`}
              />
            </button>
          </div>
        ): null}
      </div>

      <div
        className={`space-y-2 ml-1 2xl:ml-4 ${
          accordionState.includes(elementIndex) !== undefined &&
          accordionState.includes(elementIndex)
            ? "max-h-[10000px] mt-2 grid"
            : "max-h-6 hidden"
        }`}
      >
        {formData.blocs.map((bloc, blocIndex) => {
          const key = elementIndex + "_bloc_" + blocIndex;
          return (
            <div key={key}>
              {renderContentSidebar(
                "block",
                bloc as any,
                key,
                toggleAccordion,
                accordionState,
                false,
                activePageBreaks,
                setHasUnappliedChanges,
                hasClickedApply
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PdfProductBlocSidebar({
  formData,
  toggleAccordion,
  elementIndex,
  accordionState,
  activePageBreaks,
  setHasUnappliedChanges,
  hasClickedApply
}: {
  formData: BlocFormData;
  toggleAccordion: (string: string) => void;
  accordionState: string[];
  elementIndex: string;
  activePageBreaks: boolean;
  setHasUnappliedChanges: React.Dispatch<React.SetStateAction<boolean>>;
  hasClickedApply: boolean;
}) {
  const hasCompetences = formData.competences && Array.isArray(formData.competences) && formData.competences.length > 0;

  return (
    <div key={elementIndex} className={`grid relative w-[100%]`}>
      <HandlerBreak
        hasClickedApply={hasClickedApply}
        setHasUnappliedChanges={setHasUnappliedChanges}
        dataContent={formData}
        activePageBreaks={activePageBreaks}
      />
      <div
        className={`flex justify-between group ${hasCompetences ? "cursor-pointer" : ""}`}
        onClick={() => toggleAccordion(elementIndex)}
      >
        <div className="flex gap-2 items-center">
          <div className="w-5">{getTypeIcon("bloc")}</div>
          {formData.title.length > 30 ? (
            <Tooltip text={formData.title}>
              <p className={`line-clamp-1 text-left`}>{formData.title}</p>
            </Tooltip>
          ):( 
            <p className={`line-clamp-1 text-left`}>{formData.title}</p>
          )}        </div>
        {hasCompetences ? (
          <div className="flex flex-row">
            <button>
              <MdKeyboardArrowDown
                className={`w-6 transition-transform h-6 ${
                  accordionState.includes(elementIndex)
                    ? "rotate-180"
                    : "rotate-0"
                }`}
              />
            </button>
          </div>
        ): null}
      </div>
      <div
        className={`space-y-2 ml-1 2xl:ml-4 ${
          accordionState.includes(elementIndex) !== undefined &&
          accordionState.includes(elementIndex)
            ? "max-h-[10000px] mt-2 grid"
            : "max-h-6 hidden"
        }`}
      >
        {formData.competences.map((competence, competenceIndex) => {
          const key = elementIndex + "_competence_" + competenceIndex;
          return (
            <div key={key}>
              {renderContentSidebar(
                "skill",
                competence as any,
                key,
                toggleAccordion,
                accordionState,
                false,
                activePageBreaks,
                setHasUnappliedChanges,
                hasClickedApply
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PdfProductCompetenceSidebar({
  formData,
  toggleAccordion,
  elementIndex,
  accordionState,
  activePageBreaks,
  setHasUnappliedChanges,
  hasClickedApply,
}: {
  formData: CompetenceFormData;
  toggleAccordion: (string: string) => void;
  accordionState: string[];
  elementIndex: string;
  activePageBreaks: boolean;
  setHasUnappliedChanges: React.Dispatch<React.SetStateAction<boolean>>;
  hasClickedApply: boolean;
}) {
  const hasModules = formData.modules && Array.isArray(formData.modules) && formData.modules.length > 0;
  return (
    <div key={elementIndex} className={`grid relative w-[100%]`}>
      <HandlerBreak
        hasClickedApply={hasClickedApply}
        setHasUnappliedChanges={setHasUnappliedChanges}
        dataContent={formData}
        activePageBreaks={activePageBreaks}
      />
      <div
        className={`flex justify-between group ${hasModules ? "cursor-pointer" : ""}`}
        onClick={() => toggleAccordion(elementIndex)}
      >
        <div className="flex gap-2 items-center">
          <div className="w-5">{getTypeIcon("competence")}</div>
          {formData.title.length > 30 ? (
            <Tooltip text={formData.title}>
              <p className="line-clamp-1 text-left">{formData.title}</p>
            </Tooltip>
          ) : ( 
            <p className="line-clamp-1 text-left">{formData.title}</p>
          )}
        </div>

        {hasModules ? (
          <div className="flex flex-row">
            <button>
              <MdKeyboardArrowDown
                className={`w-6 transition-transform h-6 ${
                  accordionState.includes(elementIndex)
                    ? "rotate-180"
                    : "rotate-0"
                }`}
              />
            </button>
          </div>
        ): null}
      </div>

      <div
        className={`space-y-2 ml-1 2xl:ml-4 ${
          accordionState.includes(elementIndex) !== undefined &&
          accordionState.includes(elementIndex)
            ? "max-h-[10000px] mt-2 grid"
            : "max-h-6 hidden"
        }`}
      >
        {formData.modules.map((module, moduleIndex) => {
          const key = elementIndex + "_module_" + moduleIndex;
          return (
            <div key={key}>
              {renderContentSidebar(
                "module",
                module as any,
                key,
                toggleAccordion,
                accordionState,
                false,
                activePageBreaks,
                setHasUnappliedChanges,
                hasClickedApply
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PdfProductModuleSidebar({
  formData,
  elementIndex,
  activePageBreaks,
  setHasUnappliedChanges,
  hasClickedApply
}: {
  formData: ModuleFormData;
  elementIndex: string;
  activePageBreaks: boolean;
  setHasUnappliedChanges: React.Dispatch<React.SetStateAction<boolean>>;
  hasClickedApply: boolean;
}) {
  return (
    <div key={elementIndex} className={`grid relative w-[100%]`}>
      <HandlerBreak
        hasClickedApply={hasClickedApply}
        setHasUnappliedChanges={setHasUnappliedChanges}
        dataContent={formData}
        activePageBreaks={activePageBreaks}
      />
      <div className="flex justify-between group">
        <div className="flex gap-2 items-center">
          <div className="w-5">{getTypeIcon("module")}</div>
          {formData.title.length > 30 ? (
            <Tooltip text={formData.title}>
              <p className={`line-clamp-1 text-left`}>{formData.title}</p>
            </Tooltip>
          ):( 
            <p className={`line-clamp-1 text-left`}>{formData.title}</p>
          )}
        </div>
      </div>
    </div>
  );
}
