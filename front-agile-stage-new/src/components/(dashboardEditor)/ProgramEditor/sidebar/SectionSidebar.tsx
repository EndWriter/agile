import { MdKeyboardArrowDown } from "react-icons/md";
import { ProduitFormData } from "@/components/(dashboard)/Modal/formsModal";
import { Commercial, EditorProgrammeFormData } from "../ProgramTypes";

import { findTypeOf } from "@/utils/typeHandler/findTypeOf";
import { renderContentSidebar } from "../../MultipleEditorSidebar";
import { CtaPlusIcon } from "../../../../../public/icons/CtaPlusIcon";
import { renderSpecificProgramChapter } from "../functions/renderSpecificProgramChapter";
import IcomoonReact from "icomoon-react";
import iconSet from "@/../public/fonts/selection.json";

export default function SectionSidebar({
  formData,
  accordionState,
  sectionIndex,
  toggleAccordion,
  handleOrderChange,
  handleChangeVisibility,
  handleOpenAddModal,
  pageCounter,
  handleAddChildren,
  handleOpenPdf,
  isEditable,
  itemLoading,
  goToIndex,
}: {
  formData: EditorProgrammeFormData["sections"][0];
  accordionState: string[];
  sectionIndex: string;
  toggleAccordion: (path: string) => void;
  handleOrderChange: (id: number, positif: boolean) => void;
  handleChangeVisibility: (type: string, id: string) => void;
  handleOpenAddModal: (type: string, sectionId: number) => void;
  pageCounter: number;
  handleAddChildren?: (
    type: string,
    mode: string,
    idToDelete?: number[]
  ) => void;

  handleOpenPdf: (index: string) => void;
  isEditable: boolean;
  itemLoading: boolean;
  goToIndex: (path: string) => void;
}) {
  let adjustedPageCounter = pageCounter;
  return (
    <div
      className={` gap-2 relative mb-2 group/section ${
        accordionState.includes(sectionIndex) ? "max-h-[10000px]" : "max-h-10"
      } `}
    >
      <div className={` group relative`}>
        <div
          className="flex justify-between cursor-pointer"
          onClick={() => toggleAccordion(sectionIndex)}
        >
          <div className="flex space-x-2 items-center">
            <p className={`truncate`}>
              {/* {formData.section.name.length >= 30
                ? formData.section.name
                : formData.section.name} */}
              {formData.section.name}
            </p>
          </div>
          {formData.chapters.length > 0 ? (
            <div className="flex flex-row items-center">
              <button>
                <MdKeyboardArrowDown
                  className={`w-6 transition-transform h-6 ${
                    accordionState.includes(sectionIndex)
                      ? "rotate-180"
                      : "rotate-0"
                  }`}
                />
              </button>
            </div>
          ) : null}
        </div>
      </div>
      <div
        className={`grid gap-1 mt-1 ml-0.5 2xl:ml-2 ${
          accordionState.includes(sectionIndex) ? " " : "hidden"
        }`}
      >
        {formData.chapters !== undefined && formData.chapters.length > 0
          ? formData.chapters.map((chapter, index) => {
              let currentPageCounter = adjustedPageCounter;
              if (chapter.type == "Product description") {
                const product: ProduitFormData =
                  chapter.json as ProduitFormData;
                // adjustedPageCounter += (product as any).page_counter;
                return (
                  <div
                    // style={{ order: chapter.order }}
                    key={
                      sectionIndex +
                      "_" +
                      findTypeOf(
                        product?.type !== null ? product.type : "MODULE",
                        false,
                        false
                      ) +
                      "_" +
                      index
                    }
                  >
                    {renderContentSidebar(
                      findTypeOf(
                        (product.link_object?.type as string) !== null
                          ? (product.link_object?.type as string)
                          : "MODULE",
                        false,
                        false
                      ),
                      product.link_object?.link_object as any,
                      isEditable,
                      handleOrderChange,
                      accordionState,
                      toggleAccordion,
                      sectionIndex +
                        "_" +
                        "chapter" +
                        "_" +
                        index +
                        "_" +
                        product.link_object?.type.toLowerCase() +
                        "_0",
                      false,
                      true,
                      goToIndex,
                      undefined,
                      handleAddChildren,
                      currentPageCounter,
                      handleOpenPdf,
                      handleChangeVisibility
                    )}
                  </div>
                );
              } else {
                // if (chapter.is_visible) {
                //   adjustedPageCounter +=
                //     (chapter as Commercial).page_counter !== undefined &&
                //     typeof (chapter as Commercial).page_counter == "number"
                //       ? (chapter as Commercial).page_counter
                //       : 1;
                // }
                let chapter_type =
                  chapter.type == "Duration summary" ||
                  chapter.type == "Summary" ||
                  chapter.type == "Front cover"
                    ? "_file_"
                    : "_chapter_";
                return renderSpecificProgramChapter(
                  chapter.type,
                  chapter,
                  "sidebar",
                  sectionIndex + chapter_type + index,
                  toggleAccordion,
                  handleOrderChange,
                  handleChangeVisibility,
                  currentPageCounter,
                  handleOpenPdf,
                  isEditable,
                  handleAddChildren as any,
                  goToIndex
                );
              }
            })
          : null}
      </div>
      {itemLoading == true ? (
        <div className="  bg-gray-400 z-0 animate-pulse text-uimm-gray-3 h-6 mt-0.5 mx-1 ml-[6px]  rounded-lg"></div>
      ) : null}
      {isEditable ? (
        <button
          onClick={() =>
            handleOpenAddModal(
              formData.section.id == 6
                ? "stage"
                : formData.section.id == 1
                ? "fiche-commerciale"
                : "valideProduct",
              formData.section.id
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
      <div className="bg-uimm-white h-[1px] w-full mt-2 "></div>
    </div>
  );
}
