import { ChangeEventHandler } from "react";
import ElementsDisplayerHeader from "../../DisplayerType.tsx/DisplayerComponents/ElementsDisplayerHeader";
import { EditorProgrammeFormData, Summary } from "../ProgramTypes";
import { File } from "../../../../../public/icons/editor/File";
import iconSet from "@/../public/fonts/selection.json";
import IcomoonReact from "icomoon-react";
import { Folder } from "../../../../../public/icons/editor/Folder";
import { ProductDataInterface } from "@/interfaces/dataInterface";
import { ProduitFormData } from "@/components/(dashboard)/Modal/formsModal";
import FileDisplayerHeader from "../../DisplayerType.tsx/DisplayerComponents/FileDisplayerHeader";

export default function SummaryDisplay({
  formData,
  toggleAccordion,
  accordionState,
  handleChange,
  indexSummary,
  isEditable,
  handleOrderChange,
  handleChangeVisibility,
  handleOpenPdf,
}: {
  toggleAccordion: Function;
  formData: EditorProgrammeFormData;
  handleChange: ChangeEventHandler<HTMLInputElement>;
  accordionState: string[];
  indexSummary: string;
  isEditable: boolean;
  handleOrderChange?: (id: number, positif: boolean) => void;
  handleChangeVisibility: (type: string, id: string) => void;
  handleOpenPdf?: (index: string) => void;
}) {
  let pageCounter = 0;
  const findSummaryIndex = formData["sections"][0]["chapters"].findIndex(
    (chapter) => chapter.type === "Summary"
  );
  const summaryFormData: Summary = formData["sections"][0]["chapters"][
    findSummaryIndex
  ] as Summary;
  return (
    <div
      id={indexSummary}
      className={`${
        !summaryFormData.is_visible ? "opacity-50" : ""
      }  border border-uimm-gray-1 transition-all w-full  bg-uimm-white text-black rounded-md list-none px-2 py-1`}
    >
      <FileDisplayerHeader
        index={indexSummary}
        toggleAccordion={toggleAccordion}
        accordionState={accordionState}
        handleChange={handleChange}
        type="file"
        formData={summaryFormData}
        handleOrderChange={handleOrderChange}
        handleChangeVisibility={handleChangeVisibility}
        handleOpenPdf={handleOpenPdf}
        canBeMoved={isEditable ? true : false}
        canBeHide={isEditable ? true : false}
        canBeDeleted={false}
        movementMaxLength={3}
      />
      <div
        className={`px-2 transition-all linear ${
          accordionState.includes(indexSummary) && summaryFormData.is_visible
            ? "max-h-[10000px]"
            : " max-h-6"
        }`}
      >
        <div
          className={`space-y-4  pb-4 transition-all ${
            accordionState.includes(indexSummary) && summaryFormData.is_visible
              ? "opacity-100 block"
              : "opacity-0 hidden"
          }`}
        >
          {formData.sections !== undefined && formData.sections.length > 0
            ? formData.sections.map((section, index) => {
                if (section.section.is_visible) {
                  return null;
                }
                if (section.section.name === "Pages de garde") {
                  return section.chapters.map((chapter, chapterIndex) => {
                    pageCounter += chapter.is_visible ? 1 : 0;
                    return (
                      <div
                        className="flex mt-2  flex-row flex-nowrap gap-2 max-w-full"
                        key={`${index}_${chapterIndex}`}
                      >
                        <div className="flex items-center gap-2">
                          {chapter.type !== "Free page 1" &&
                          chapter.type !== "Free page 2" &&
                          chapter.type !== "Free page 3" ? (
                            <File className="w-5 h-5 " />
                          ) : (
                            <IcomoonReact
                              icon="fiche-commerciale"
                              iconSet={iconSet}
                              className="h-5 w-5 "
                            />
                          )}
                          <p className="text-nowrap mr-2">{chapter.title}</p>
                        </div>
                        <p className="overflow-hidden text-gray-300">
                          ......................................................................................................................................................................................................................................................................................................................................................................
                        </p>
                        <p className="text-nowrap">P. {pageCounter}</p>
                      </div>
                    );
                  });
                }
                const element = (
                  <div
                    className="flex mt-2  flex-row flex-nowrap gap-2 max-w-full"
                    key={`${index}`}
                  >
                    <div className="flex items-center gap-2">
                      <Folder className="w-5 h-5 " />
                      <p className="text-nowrap mr-2">{section.section.name}</p>
                    </div>
                    <p className="overflow-hidden text-gray-300">
                      ......................................................................................................................................................................................................................................................................................................................................................................
                    </p>
                    <p className="text-nowrap">P. {pageCounter + 1}</p>
                  </div>
                );
                if (section.chapters.length > 0) {
                  section.chapters.map((chapter) => {
                    if (chapter.type == "Product description") {
                      const product: ProduitFormData =
                        chapter.json as ProduitFormData;
                      pageCounter += (product as any).page_counter;
                    }
                  });
                }
                if (
                  section.section.name !== "Pages de garde" &&
                  section.chapters.length > 0
                ) {
                  return element;
                }
              })
            : null}
        </div>
      </div>
    </div>
  );
}
