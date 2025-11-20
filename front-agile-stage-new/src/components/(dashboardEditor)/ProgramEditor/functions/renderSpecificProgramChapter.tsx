import IcomoonReact from "icomoon-react";
import KitSidebar from "../../SidebarType.tsx/KitSidebar";
import {
  EditorProgrammeFormData,
  FreePage1,
  FreePage2,
  FreePage3,
  Stage,
} from "../ProgramTypes";
import FileSidebar from "../sidebar/FileSidebar";
import iconSet from "@/../public/fonts/selection.json";
import PageSidebar from "../sidebar/PageSidebar";
import StageSidebar from "../sidebar/StageSidebar";
import CommercialSidebar from "../sidebar/CommercialSidebar";

export const renderSpecificProgramChapter = (
  type: string,
  chapter: EditorProgrammeFormData["sections"][0]["chapters"][0],
  mode: string,
  sectionIndex: string,
  toggleAccordion: (path: string) => void,
  handleOrderChange: (id: number, positif: boolean) => void,
  handleChangeVisibility: (type: string, id: string) => void,
  pageCounter: number,
  handleOpenPdf: (index: string) => void,
  isEditable: boolean,
  handleAddChildren: (
    type: string,
    mode: string,
    idToDelete?: number[]
  ) => void,
  goToIndex: (path: string) => void
) => {
  if (
    type == "Front cover" ||
    type == "Summary" ||
    type == "Duration summary"
  ) {
    return (
      <FileSidebar
        formData={chapter}
        sectionIndex={sectionIndex}
        toggleAccordion={toggleAccordion}
        handleOrderChange={handleOrderChange}
        handleChangeVisibility={handleChangeVisibility}
        pageCounter={pageCounter}
        handleOpenPdf={handleOpenPdf}
        isEditable={isEditable}
        key={sectionIndex}
        goToIndex={goToIndex}
      />
    );
  } else if (type == "Commercial") {
    return (
      <CommercialSidebar
        formData={chapter as FreePage1 | FreePage2 | FreePage3}
        sectionIndex={sectionIndex + "_commercial"}
        toggleAccordion={toggleAccordion}
        handleOrderChange={handleOrderChange}
        handleChangeVisibility={handleChangeVisibility}
        pageCounter={pageCounter}
        handleOpenPdf={handleOpenPdf}
        isEditable={isEditable}
        handleAddChildren={handleAddChildren}
        key={"page" + sectionIndex}
        canBeDeleted={true}
        goToIndex={goToIndex}
      />
    );
  } else if (type == "Stage") {
    return (
      <StageSidebar
        formData={chapter as Stage}
        sectionIndex={sectionIndex + "_stage"}
        toggleAccordion={toggleAccordion}
        handleOrderChange={handleOrderChange}
        handleChangeVisibility={handleChangeVisibility}
        pageCounter={pageCounter}
        handleOpenPdf={handleOpenPdf}
        isEditable={isEditable}
        handleAddChildren={handleAddChildren}
        key={"stage" + sectionIndex}
        canBeDeleted={true}
        goToIndex={goToIndex}
      />
    );
  } else if (
    type == "Free page 1" ||
    type == "Free page 2" ||
    type == "Free page 3"
  ) {
    return (
      <PageSidebar
        formData={chapter as FreePage1 | FreePage2 | FreePage3}
        sectionIndex={sectionIndex + "_page"}
        toggleAccordion={toggleAccordion}
        handleOrderChange={handleOrderChange}
        handleChangeVisibility={handleChangeVisibility}
        pageCounter={pageCounter}
        handleOpenPdf={handleOpenPdf}
        isEditable={isEditable}
        handleAddChildren={handleAddChildren}
        key={"page" + sectionIndex}
        canBeDeleted={true}
        goToIndex={goToIndex}
      />
    );
  }
};
