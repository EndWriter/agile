import {
  CertificationFormData,
  ProduitFormData,
} from "@/components/(dashboard)/Modal/formsModal";
import {
  EditorProgrammeFormData,
  FreePage1,
  FreePage2,
  FreePage3,
  ProductDescription,
  Stage,
} from "@/components/(dashboardEditor)/ProgramEditor/ProgramTypes";
import { Dispatch, SetStateAction } from "react";

export const handleChangeProgramEditor = (
  index: string,
  formData: EditorProgrammeFormData,
  setFormData: Dispatch<SetStateAction<EditorProgrammeFormData>>,
  name: string,
  value: string
) => {
  // Get the indexes of the section and the chapter target
  let splitId = index.split("_");
  const sectionIndex = parseInt(splitId[1]);
  const chapterIndex = parseInt(splitId[3]);

  // Create a copy of the actualChapter
  const newChapter = formData.sections[sectionIndex].chapters[chapterIndex] as
    | ProductDescription
    | FreePage1
    | FreePage2
    | FreePage3
    | Stage;
  // Create a copy of the sections
  const newSections = formData.sections;

  /* 
    This function find which element is getting updated by his index, then apply the new value to the newChapter 
    and then update the sections by using the splice function, at the end it use the setFormData to upodate the element
  */

  // If index includes certif apply a new section
  if (index.includes("certification")) {
    const certificationIndex = parseInt(splitId[5]);
    // If index doesnt includes block apply the modification on certification
    if (index.includes("block")) {
      const blockIndex = parseInt(splitId[7]);

      // If index doesnt includes skills apply the modification on block
      if (index.includes("skill")) {
        const skillIndex = parseInt(splitId[9]);

        // If index doesnt includes modules apply the modification on skills

        if (index.includes("module")) {
          const moduleIndex = parseInt(splitId[11]);

          // Add the new value to the chapter
          ((newChapter.json as ProduitFormData).link_object as any).blocs[
            blockIndex
          ].competences[skillIndex].modules[moduleIndex][name] = value;

          // Replace the old value with the new value in the sections
          newSections[sectionIndex].chapters.splice(
            chapterIndex,
            1,
            newChapter
          );
        } else {
          ((newChapter.json as ProduitFormData).link_object as any).blocs[
            blockIndex
          ].competences[skillIndex][name] = value;
          newSections[sectionIndex].chapters.splice(
            chapterIndex,
            1,
            newChapter
          );
        }
      } else {
        ((newChapter.json as ProduitFormData).link_object as any).blocs[
          blockIndex
        ][name] = value;
        newSections[sectionIndex].chapters.splice(chapterIndex, 1, newChapter);
      }
    } else {
      ((newChapter.json as ProduitFormData).link_object as any)[name] = value;
      newSections[sectionIndex].chapters.splice(chapterIndex, 1, newChapter);
    }
  } else if (index.includes("block")) {
    const blockIndex = parseInt(splitId[5]);

    // If index doesnt includes skills apply the modification on block
    if (index.includes("skill")) {
      const skillIndex = parseInt(splitId[7]);

      // If index includes modules apply the modification on modules

      if (index.includes("module")) {
        const moduleIndex = parseInt(splitId[9]);
        ((newChapter.json as ProduitFormData).link_object as any).competences[
          skillIndex
        ].modules[moduleIndex][name] = value;
        newSections[sectionIndex].chapters.splice(chapterIndex, 1, newChapter);

        // ELse if index doesnt includes modules apply the modification on skills
      } else {
        ((newChapter.json as ProduitFormData).link_object as any).competences[
          skillIndex
        ][name] = value;
        newSections[sectionIndex].chapters.splice(chapterIndex, 1, newChapter);
      }
    } else {
      ((newChapter.json as ProduitFormData).link_object as any)[name] = value;
      newSections[sectionIndex].chapters.splice(chapterIndex, 1, newChapter);
    }
  } else if (index.includes("skill")) {
    const skillIndex = parseInt(splitId[5]);

    // If index doesnt includes modules apply the modification on skills

    if (index.includes("module")) {
      const moduleIndex = parseInt(splitId[7]);
      ((newChapter.json as ProduitFormData).link_object as any).modules[
        moduleIndex
      ][name] = value;
      newSections[sectionIndex].chapters.splice(chapterIndex, 1, newChapter);
    } else {
      ((newChapter.json as ProduitFormData).link_object as any)[name] = value;
      newSections[sectionIndex].chapters.splice(chapterIndex, 1, newChapter);
    }
  } else if (index.includes("module")) {
    ((newChapter.json as ProduitFormData).link_object as any)[name] = value;
    newSections[sectionIndex].chapters.splice(chapterIndex, 1, newChapter);
  } else if (index.includes("page")) {
    if (name == "page_title") {
      newChapter.title = value;
    }
    (newChapter as any).json[name] = value;
    newSections[sectionIndex].chapters.splice(chapterIndex, 1, newChapter);
  } else if (index.includes("stage")) {
    // If name is title apply the stage to the chapter title too
    if (name == "title") {
      newChapter.title = value;
    }
    if (typeof (newChapter as Stage).json == "string") {
      (newChapter as Stage).json = JSON.parse(
        (newChapter as Stage).json as any
      );
    }
    ((newChapter as Stage).json as any)[name] = value;
    newSections[sectionIndex].chapters.splice(chapterIndex, 1, newChapter);
  }

  // Apply the transformation
  setFormData((prev) => ({
    ...prev,
    sections: newSections,
  }));
};
