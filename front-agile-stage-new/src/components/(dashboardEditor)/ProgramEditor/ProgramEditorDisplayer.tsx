import { ChangeEventHandler, Dispatch, SetStateAction } from "react";
import { Commercial, EditorProgrammeFormData, Stage } from "./ProgramTypes";
import FrontCoverDisplay from "./display/FrontCoverDisplay";
import SummaryDisplay from "./display/SummaryDisplay";
import {
  DurationFormData,
  KitFormData,
  ProduitFormData,
} from "@/components/(dashboard)/Modal/formsModal";
import DurationSummaryDisplay from "./display/DurationSummaryDisplay";
import ProduitDisplay from "../DisplayerType.tsx/ProduitDisplay";
import { CustomSimpleLoader } from "@/components/(dashboard)/Modal/Create/Loader/CustomSimpleLoader";
import KitDisplay from "../DisplayerType.tsx/KitDisplay";
import PageInputs from "@/components/(dashboard)/Modal/Create/PageSelector.tsx/PageInputs";
import { formModalKit } from "@/components/(dashboard)/TableKitCommercial/interfaceKit";
import CommercialDisplay from "./display/CommercialDisplay";
import StageDisplay from "./display/StageDisplay";
import { CtaPlusIcon } from "../../../../public/icons/CtaPlusIcon";

export default function ProgramEditorDisplayer({
  formData,
  handleChange,
  handleChangeDurationForm,
  handleOrderChange,
  accordionState,
  toggleAccordion,
  handleChangeVisibility,
  durationFormData,
  displayLoading,
  handleOpenPdf,
  handleAddChildren,
  isEditable,
  addItemLoading,
  imageSrc,
  setImageSrc,
  handleOpenAddModal,
}: {
  formData: EditorProgrammeFormData;
  handleChange: ChangeEventHandler<HTMLInputElement>;
  handleChangeDurationForm: ChangeEventHandler<HTMLInputElement>;
  handleOrderChange: (id: number, positif: boolean) => void;
  accordionState: string[];
  toggleAccordion: Function;
  handleChangeVisibility: (type: string, id: string) => void;
  durationFormData: DurationFormData;
  displayLoading: boolean;
  handleOpenPdf?: (index: string) => void;
  handleAddChildren?: (
    type: string,
    mode: string,
    idToDelete?: number[]
  ) => void;
  isEditable: boolean;
  addItemLoading: number | undefined;
  imageSrc: { index: string; file: File }[];
  handleOpenAddModal: (type: string, sectionId: number) => void;
  setImageSrc?: Dispatch<SetStateAction<{ index: string; file: File }[]>>;
}) {
  const setBlockRequest = (() => {}) as any;
  if (displayLoading) {
    return (
      <div className="bg-uimm-blue-2 min-h-[120vh] hide-sidebar py-4 pr-4 top-20 text-uimm-fond overflow-y-scroll overflow-x-hidden">
        <div className="grid space-y-4">
          {Array.from({ length: 7 }).map((_, index) => (
            <div
              key={index}
              className="flex flex-row items-center w-full bg-gray-400 z-0 animate-pulse text-uimm-gray-3 h-8 px-2 py-1.5 rounded-lg"
            ></div>
          ))}
        </div>
      </div>
    );
  }

  let actualDurationIndex = 0;
  return (
    <div className="bg-uimm-blue-2 min-h-[120vh] hide-sidebar py-4 pr-4 top-20 text-uimm-fond">
      <div className="flex flex-col gap-2 xl:gap-3 max-w-full ">
        {formData.sections.map((section, indexSection) => {
          actualDurationIndex = 0;
          return (
            <div
              className="flex group/section relative flex-col gap-2 xl:gap-3 max-w-full "
              key={indexSection}
            >
              <p
                className={`text-uimm-white ${
                  indexSection == 0 ? "" : "mt-4"
                } -order-[999] font-semibold`}
              >
                {section.section.name}
              </p>
              {section.chapters.map((chapter, indexChapter) => {
                let countCommercialChapters = 0;

                switch (chapter.type) {
                  case "Front cover":
                    return (
                      <FrontCoverDisplay
                        key={`${indexSection}-${indexChapter}-${chapter.type}`}
                        toggleAccordion={toggleAccordion}
                        accordionState={accordionState}
                        formData={chapter}
                        handleChange={handleChange}
                        indexFrontCover={
                          "section_" + indexSection + "_file_" + indexChapter
                        }
                        handleOrderChange={handleOrderChange}
                        isEditable={isEditable}
                        handleChangeVisibility={handleChangeVisibility}
                        handleOpenPdf={handleOpenPdf}
                      />
                    );
                  case "Summary":
                    return (
                      <SummaryDisplay
                        key={`${indexSection}-${indexChapter}-${chapter.type}`}
                        toggleAccordion={toggleAccordion}
                        accordionState={accordionState}
                        formData={formData}
                        handleChange={handleChange}
                        indexSummary={
                          "section_" + indexSection + "_file_" + indexChapter
                        }
                        handleOrderChange={handleOrderChange}
                        isEditable={isEditable}
                        handleChangeVisibility={handleChangeVisibility}
                        handleOpenPdf={handleOpenPdf}
                      />
                    );
                  case "Duration summary":
                    return (
                      <DurationSummaryDisplay
                        key={`${indexSection}-${indexChapter}-${chapter.type}`}
                        formData={chapter}
                        durationFormData={durationFormData}
                        toggleAccordion={toggleAccordion}
                        accordionState={accordionState}
                        handleChange={handleChange}
                        indexDurationSummary={
                          "section_" + indexSection + "_file_" + indexChapter
                        }
                        handleOrderChange={handleOrderChange}
                        isEditable={isEditable}
                        handleChangeVisibility={handleChangeVisibility}
                        handleChangeDurationForm={handleChangeDurationForm}
                        handleOpenPdf={handleOpenPdf}
                      />
                    );
                  case "Product description":
                    const product: ProduitFormData =
                      chapter.json as ProduitFormData;
                    if ((product as any)["is_visible"] == undefined) {
                      (product as any)["is_visible"] = true;
                      (product as any)["order"] = indexChapter;
                    }

                    let durationFormDataToSend = undefined;
                    if ((product as any)["is_visible"] == true) {
                      durationFormDataToSend =
                        durationFormData.sections[indexSection - 1].chapters[
                          actualDurationIndex
                        ];
                      actualDurationIndex += 1;
                    }
                    return (
                      <ProduitDisplay
                        showValue={true}
                        key={indexChapter}
                        formData={product}
                        toggleAccordion={toggleAccordion}
                        accordionState={accordionState}
                        handleChange={handleChange}
                        indexProduit={
                          "section_" + indexSection + "_chapter_" + indexChapter
                        }
                        actualFather="program-product"
                        isEditable={isEditable}
                        isProgramProduct={true}
                        handleChangeVisibility={
                          isEditable ? handleChangeVisibility : undefined
                        }
                        handleOrderChange={handleOrderChange}
                        handleOpenPdf={handleOpenPdf}
                        handleAddChildren={handleAddChildren}
                        handleChangeDurationForm={handleChangeDurationForm}
                        durationFormData={durationFormDataToSend}
                        movementMaxLength={section.chapters.length + 1}
                      />
                    );

                  case "Commercial":
                    countCommercialChapters += 1;
                    return (
                      <CommercialDisplay
                        showValue={true}
                        toggleAccordion={toggleAccordion}
                        formData={chapter as Commercial}
                        handleChange={handleChange as any}
                        accordionState={accordionState}
                        elementIndex={0 as any}
                        isEditable={false}
                        setBlockRequest={setBlockRequest}
                        key={"commercial_" + indexChapter}
                        handleAddChildren={handleAddChildren}
                        imageSrc={imageSrc}
                        handleOrderChange={handleOrderChange}
                        handleOpenPdf={handleOpenPdf}
                        setImageSrc={setImageSrc}
                        handleChangeVisibility={handleChangeVisibility}
                        movementMaxLength={section.chapters.length + 1}
                        canBeMoved={isEditable}
                        canBeDeleted={isEditable}
                        canBeHide={isEditable}
                        programIndex={
                          "section_" +
                          indexSection +
                          "_chapter_" +
                          indexChapter +
                          "_commercial"
                        }
                      />
                    );
                  case "Free page 1":
                    countCommercialChapters += 1;
                    return (
                      <PageInputs
                        index={indexChapter + 2}
                        formData={chapter.json}
                        pageIndex={indexChapter}
                        setBlockRequest={setBlockRequest}
                        imageSrc={imageSrc as { index: string; file: File }[]}
                        setImageSrc={
                          setImageSrc as Dispatch<
                            SetStateAction<{ index: string; file: File }[]>
                          >
                        }
                        toggleAccordion={toggleAccordion}
                        handleChange={handleChange as any}
                        accordionState={accordionState}
                        handleAddChildren={handleAddChildren}
                        handleOrderChange={handleOrderChange}
                        movementMaxLength={section.chapters.length + 1}
                        type={"Free page 1"}
                        isEditable={isEditable}
                        key={indexChapter + "index"}
                        programIndex={
                          "section_" +
                          indexSection +
                          "_chapter_" +
                          indexChapter +
                          "_page"
                        }
                        handleChangeVisibility={handleChangeVisibility}
                        isVisible={chapter.is_visible}
                      />
                    );
                  case "Free page 2":
                    countCommercialChapters += 1;
                    return (
                      <PageInputs
                        index={indexChapter + 2}
                        formData={chapter.json}
                        pageIndex={indexChapter}
                        setBlockRequest={setBlockRequest}
                        imageSrc={imageSrc as { index: string; file: File }[]}
                        setImageSrc={
                          setImageSrc as Dispatch<
                            SetStateAction<{ index: string; file: File }[]>
                          >
                        }
                        toggleAccordion={toggleAccordion}
                        handleChange={handleChange as any}
                        accordionState={accordionState}
                        handleAddChildren={handleAddChildren}
                        handleOrderChange={handleOrderChange}
                        movementMaxLength={section.chapters.length + 1}
                        type={"Free page 2"}
                        isEditable={isEditable}
                        key={indexChapter + "index"}
                        programIndex={
                          "section_" +
                          indexSection +
                          "_chapter_" +
                          indexChapter +
                          "_page"
                        }
                        handleChangeVisibility={handleChangeVisibility}
                        isVisible={chapter.is_visible}
                      />
                    );
                  case "Free page 3":
                    countCommercialChapters += 1;
                    return (
                      <PageInputs
                        index={indexChapter + 2}
                        formData={chapter.json}
                        pageIndex={indexChapter}
                        setBlockRequest={setBlockRequest}
                        imageSrc={imageSrc as { index: string; file: File }[]}
                        setImageSrc={
                          setImageSrc as Dispatch<
                            SetStateAction<{ index: string; file: File }[]>
                          >
                        }
                        toggleAccordion={toggleAccordion}
                        handleChange={handleChange as any}
                        accordionState={accordionState}
                        handleAddChildren={handleAddChildren}
                        handleOrderChange={handleOrderChange}
                        movementMaxLength={section.chapters.length + 1}
                        type={"Free page 3"}
                        isEditable={isEditable}
                        key={indexChapter + "index"}
                        programIndex={
                          "section_" +
                          indexSection +
                          "_chapter_" +
                          indexChapter +
                          "_page"
                        }
                        handleChangeVisibility={handleChangeVisibility}
                        isVisible={chapter.is_visible}
                      />
                    );
                  case "Stage":
                    return (
                      <StageDisplay
                        toggleAccordion={toggleAccordion}
                        formData={chapter as Stage}
                        handleChange={handleChange as any}
                        accordionState={accordionState}
                        isEditable={isEditable}
                        setBlockRequest={setBlockRequest}
                        handleAddChildren={handleAddChildren}
                        handleOrderChange={handleOrderChange}
                        handleOpenPdf={handleOpenPdf}
                        handleChangeVisibility={handleChangeVisibility}
                        movementMaxLength={section.chapters.length + 1}
                        canBeMoved={isEditable}
                        canBeDeleted={isEditable}
                        canBeHide={isEditable}
                        programIndex={
                          "section_" +
                          indexSection +
                          "_chapter_" +
                          indexChapter +
                          "_stage"
                        }
                        key={
                          "section_" +
                          indexSection +
                          "_chapter_" +
                          indexChapter +
                          "_stage"
                        }
                        handleChangeDurationForm={handleChangeDurationForm}
                        durationFormData={
                          durationFormData.sections[indexSection - 1].chapters[
                            indexChapter
                          ]
                        }
                      />
                    );
                }
              })}
              {addItemLoading == indexSection ? (
                <div className="  bg-gray-400 z-0 animate-pulse text-uimm-gray-3 h-9 mt-0.5   rounded-lg"></div>
              ) : null}
              <div className=" bg-uimm-white h-[1px] w-full mt-4 order-[900] "></div>
              {isEditable ? (
                <button
                  onClick={() =>
                    handleOpenAddModal(
                      section.section.id == 6
                        ? "stage"
                        : section.section.id == 1
                        ? "fiche-commerciale"
                        : "valideProduct",
                      section.section.id
                    )
                  }
                  className={`absolute inset-x-0 transition-opacity duration-200 delay-100 -bottom-0 -translate-y-[1px] opacity-0 group-hover/section:opacity-100 cursor-pointer`}
                >
                  <div
                    className={`group-hover/section:flex group-hover/section:delay-200 hidden w-full bg-white items-center justify-start  relative mt-1`}
                  >
                    <div className="absolute inset-0 flex items-center justify-start">
                      <div className="w-5 h-5 bg-white border-2 border-gray-500 rounded-full flex items-center justify-center">
                        <CtaPlusIcon className="w-3 h-3 text-gray-700" />
                      </div>
                    </div>
                  </div>
                </button>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
