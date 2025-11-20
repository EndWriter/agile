"use client";

import { Dispatch, MouseEventHandler, SetStateAction, useState } from "react";
import { EditorProgrammeFormData } from "./ProgramTypes";
import SidebarEditorModal from "@/components/(dashboard)/Modal/SidebarEditor";
import { CustomSimpleLoader } from "@/components/(dashboard)/Modal/Create/Loader/CustomSimpleLoader";
import { ProductDataInterface } from "@/interfaces/dataInterface";
import { ProduitFormData } from "@/components/(dashboard)/Modal/formsModal";
import PdfSidebar from "./sidebar/PdfSidebar";

export default function PdfEditorSidebar({
  formData,
  startResizing,
  accordionState,
  toggleAccordion,
  sidebarLoading,
  addItemLoading,
  activePageBreaks,
  setHasUnappliedChanges,
  hasClickedApply,
}: {
  formData: EditorProgrammeFormData;
  startResizing: MouseEventHandler<HTMLDivElement>;
  accordionState: string[];
  toggleAccordion: (path: string) => void;
  sidebarLoading: boolean;
  addItemLoading: number | undefined;
  activePageBreaks: boolean;
  setHasUnappliedChanges: React.Dispatch<React.SetStateAction<boolean>>;
  hasClickedApply: boolean;
}) {
  let pageCounter = 1;

  if (sidebarLoading) {
    return (
      <div className="bg-uimm-white w-[326px] pr-4 sticky font-semibold max-h-[500px] overflow-y-scroll overflow-x-hidden hide-sidebar -top-[2px] rounded">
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
    <div className="bg-uimm-white w-[326px] pr-4 sticky font-semibold max-h-[500px] overflow-y-scroll overflow-x-hidden hide-sidebar -top-[2px] rounded">
      <div className="relative w-full h-full text-uimm-gray-1">
        {!sidebarLoading ? (
          <div className="grid ">
            {formData.sections.map((section, index) => {
              if (section.section!.is_visible || section.chapters.length == 0) {
                return null;
              }
              return (
                <div key={"section_" + index}>
                  <PdfSidebar
                    hasClickedApply={hasClickedApply}
                    setHasUnappliedChanges={setHasUnappliedChanges}
                    formData={section}
                    accordionState={accordionState}
                    toggleAccordion={toggleAccordion}
                    sectionIndex={index}
                    pageCounter={pageCounter}
                    key={index}
                    isEditable={false}
                    activePageBreaks={activePageBreaks}
                  />
                </div>
              );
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
