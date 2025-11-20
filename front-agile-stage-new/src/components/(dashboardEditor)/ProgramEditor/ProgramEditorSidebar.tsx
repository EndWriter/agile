"use client";

import { Dispatch, MouseEventHandler, SetStateAction, useState } from "react";
import { EditorProgrammeFormData } from "./ProgramTypes";
import SidebarEditorModal from "@/components/(dashboard)/Modal/SidebarEditor";
import { CustomSimpleLoader } from "@/components/(dashboard)/Modal/Create/Loader/CustomSimpleLoader";
import SectionSidebar from "./sidebar/SectionSidebar";
import { ProductDataInterface } from "@/interfaces/dataInterface";
import { ProduitFormData } from "@/components/(dashboard)/Modal/formsModal";

export default function ProgramEditorSidebar({
  formData,
  startResizing,
  handleOrderChange,
  accordionState,
  toggleAccordion,
  handleChangeVisibility,
  handleOpenAddModal,
  sidebarLoading,
  handleAddChildren,
  handleOpenPdf,
  isEditable,
  addItemLoading,
  goToIndex,
}: {
  formData: EditorProgrammeFormData;
  startResizing: MouseEventHandler<HTMLDivElement>;
  accordionState: string[];
  toggleAccordion: (path: string) => void;
  handleOrderChange: (id: number, positif: boolean) => void;
  handleChangeVisibility: (type: string, id: string) => void;
  handleOpenAddModal: (type: string, sectionId: number) => void;
  handleAddChildren?: (
    type: string,
    mode: string,
    idToDelete?: number[]
  ) => void;

  sidebarLoading: boolean;
  handleOpenPdf: (index: string) => void;
  isEditable: boolean;
  addItemLoading: number | undefined;
  goToIndex: (path: string) => void;
}) {
  let pageCounter = 1;
  if (sidebarLoading) {
    return (
      <div className="bg-uimm-blue-2 pr-4 sticky h-[101vh] font-semibold overflow-y-scroll overflow-x-hidden hide-sidebar py-4 px-4 -top-[2px]">
        <div className="grid space-y-4">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="flex flex-row items-center w-full bg-gray-400 z-0 animate-pulse text-uimm-gray-3 h-8 px-2 py-1.5 rounded-lg"
            ></div>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="bg-uimm-blue-2 pr-4 sticky h-[101vh] font-semibold overflow-y-scroll overflow-x-hidden hide-sidebar py-4 px-4 -top-[2px]">
      <div className="relative w-full h-full">
        <div
          id="resize-handle"
          className="absolute top-0 -right-5 bottom-0 w-3 cursor-ew-resize bg-transparent"
          onMouseDown={startResizing}
        ></div>
        {!sidebarLoading ? (
          <div className="grid text-white">
            {formData.sections.map((section, index) => {
              if (section.section!.is_visible) {
                return null;
              }

              const element = (
                <div key={index}>
                  <SectionSidebar
                    formData={section}
                    handleOrderChange={handleOrderChange}
                    accordionState={accordionState}
                    toggleAccordion={toggleAccordion}
                    handleChangeVisibility={handleChangeVisibility}
                    sectionIndex={"section_" + index}
                    handleOpenAddModal={handleOpenAddModal}
                    pageCounter={pageCounter}
                    handleAddChildren={handleAddChildren}
                    handleOpenPdf={handleOpenPdf}
                    itemLoading={
                      addItemLoading !== undefined && addItemLoading == index
                    }
                    isEditable={isEditable}
                    goToIndex={goToIndex}
                  />
                </div>
              );
              if (section.chapters.length > 0) {
                section.chapters.map((chapter) => {
                  if (chapter !== undefined && chapter !== null) {
                    if (
                      chapter.type == "Product description" &&
                      chapter.is_visible
                    ) {
                      const product: ProduitFormData =
                        chapter.json as ProduitFormData;
                      // pageCounter += (product as any).page_counter;
                    } else {
                      // chapter.is_visible ? (pageCounter += 1) : pageCounter;
                    }
                  }
                });
              }
              return element;
            })}
          </div>
        ) : (
          <div className="grid space-y-4">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="flex flex-row items-center w-full bg-gray-400 z-0 animate-pulse text-uimm-gray-3 h-8 px-2 py-1.5 rounded-lg"
              ></div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
