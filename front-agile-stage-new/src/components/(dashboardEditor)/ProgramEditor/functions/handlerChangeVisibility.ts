import {
  DurationFormData,
  ProduitFormData,
} from "@/components/(dashboard)/Modal/formsModal";
import { EditorProgrammeFormData, ProductDescription } from "../ProgramTypes";
import { handleProductVisibility } from "./handleProductVisibility";
import { findDurationByType } from "./BuildDurationForm";
import { findTypeOf } from "@/utils/typeHandler/findTypeOf";

export const handlerChangeVisibility = (
  type: string,
  id: string,
  formData: EditorProgrammeFormData,
  durationFormData: DurationFormData
): {
  newDurationFormData: DurationFormData;
  newFormData: EditorProgrammeFormData;
} => {
  /* GET THE INDEX OF OUR ELEMENT */
  let splitId = id.split("_");
  const sectionIndex = parseInt(splitId[1]);
  const chapterIndex = parseInt(splitId[3]);
  let durationChapterIndex = chapterIndex;

  // Copy the formData sections
  let newSections = { ...formData.sections };

  /* TYPE OF TRANSFORMATION */

  // Find the type of the function
  const isInProduct =
    type == "module" ||
    type == "competence" ||
    type == "bloc" ||
    type == "certification";

  const isProduct = type == "program_product";

  const isStage = type == "stage";
  const isCommercial =
    type == "Commercial" ||
    type == "fiche_commerciale" ||
    type == "Free page 1" ||
    type == "Free page 2" ||
    type == "Free page 3" ||
    type == "Front cover" ||
    type == "Summary" ||
    type == "Duration summary" ||
    type == "file";

  // Calculate the actual duration chapter index
  if (isInProduct || isProduct) {
    // Find number of non product elements before the element
    const countCommercialChapters = newSections[sectionIndex].chapters.filter(
      (chapter, elementIndex) =>
        chapter.type !== "Product description" && elementIndex < chapterIndex
    );
    // Substact the index by the number of non product elements before
    durationChapterIndex -= countCommercialChapters.length;
  }
  /* HANDLE CHAPTER VISIBILITY */

  // Get the chapter
  let chapter = newSections[sectionIndex].chapters[chapterIndex];

  // Global variable to know target visibility
  let isVisible = !chapter.is_visible;

  if (isInProduct) {
    // Apply the visibility on the chapter
    // Find the element inside chapter to update with this function
    (chapter as ProductDescription).json = handleProductVisibility(
      type,
      (newSections[sectionIndex].chapters[chapterIndex] as ProductDescription)
        .json as ProduitFormData,
      splitId.slice(4)
    ) as any;
  } else if (isProduct) {
    // Assign the new visible to the chapter and his first children
    chapter.is_visible = isVisible;
    ((chapter as ProductDescription).json as any).is_visible = isVisible;
  } else if (isStage || isCommercial) {
    // Classic chapter so no need of specific transformation
    chapter.is_visible = isVisible;
  }

  /*  HANDLE DURATION VISIBILITY ONLY IF IT CONTAINS A DURATION */

  if (!isCommercial) {
    // Copy the duration section
    let durationSections: DurationFormData["sections"] = [
      ...durationFormData.sections,
    ];
    // Get the duration chapter
    let durationChapter =
      durationSections[sectionIndex - 1].chapters[durationChapterIndex];
    // Get the actual value
    const actualValue = durationChapter.value;
    // Define the new value
    let newValue = 0;

    if (isInProduct) {
      // If isInProduct recalculate the new duration value for the chapter
      durationChapter = findDurationByType(
        (chapter as any).json.link_object.link_object as any,
        findTypeOf(
          (chapter as any).json.link_object.type as string,
          false,
          false
        ),
        chapterIndex
      )[0] as any;
      // And apply it to newValue
      newValue = durationChapter.value;
    }

    /* VISIBILITY OFF */

    // Define if it is visible or not
    if (!isVisible) {
      // Hide the duration chapter if its not an inferior element
      if (!isInProduct) {
        durationChapter.is_visible = false;
      }
    } else {
      /* VISIBILITY ON */

      // Get the default value as newValue, if not inside program product
      if (!isInProduct) {
        newValue = durationChapter.default_value;
      }

      // Define the visibility
      if (!isInProduct) {
        durationChapter.is_visible = true;
      }
    }

    /* CHANGE DURATION */

    // Calculate the difference
    let substractValue = actualValue - newValue;

    // Substract to section and durationForm
    durationSections[sectionIndex - 1].value -= substractValue;
    durationFormData.value -= substractValue;

    // Apply the new value to the duration chapter
    durationChapter.value = newValue;

    // Replace the previous duration chapter by the new one
    durationSections[sectionIndex - 1].chapters.splice(
      durationChapterIndex,
      1,
      durationChapter
    );
    // Apply new sections to duration form
    durationFormData.sections = durationSections;
  }

  // Replace the previous chapter by the new one
  formData.sections[sectionIndex].chapters.splice(chapterIndex, 1, chapter);

  return { newDurationFormData: durationFormData, newFormData: formData };
};
