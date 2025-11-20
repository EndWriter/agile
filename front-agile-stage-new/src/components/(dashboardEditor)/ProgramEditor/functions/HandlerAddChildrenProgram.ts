import {
  KitDataInterface,
  PageChapterType,
  PageChapterType1,
  PageChapterType2,
  PageChapterType3,
  PageChapterType4,
} from "@/components/(dashboard)/TableKitCommercial/interfaceKit";
import {
  Commercial,
  editorProgrammeFormData,
  EditorProgrammeFormData,
} from "../ProgramTypes";
import { User } from "next-auth";
import {
  fetchMultipleElements,
  fetchMultipleProductsWithCommercials,
} from "@/utils/editor/page/handleAddChildrenEditorPage";
import {
  DurationFormData,
  ProduitFormData,
} from "@/components/(dashboard)/Modal/formsModal";
import { populateProduitFormData } from "@/utils/populate/populateFormData";
import { estimatePageNumberForProduct } from "./estimatePageNumberForProduct";
import { findDurationByType } from "./BuildDurationForm";
import { findTypeOf } from "@/utils/typeHandler/findTypeOf";
import { Dispatch, SetStateAction } from "react";
import { toast } from "react-toastify";

export const handleAddChildrenProgram = async (
  type: string,
  selectedElement: number[],
  user: User,
  formData: EditorProgrammeFormData,
  findIndex: number,
  newSections: EditorProgrammeFormData["sections"],
  prevDurationForm: DurationFormData
) => {
  // For fiche-commerciale
  if (type == "fiche-commerciale") {
    // Fetch all selected fiches commerciales
    const elements = await fetchMultipleElements(
      selectedElement,
      "fiche-commerciale",
      user as User
    );
    // Create a new array to match the desire format
    const commercials: Commercial[] = elements.map(
      (item: KitDataInterface, index: number) => {
        const pages = JSON.parse(item.json).pages;
        return {
          id: item.id,
          is_visible: true,
          title: item.title,
          json: pages,
          section_order: index + 1,
          program_id: formData.id,
          section_id: findIndex,
          type: "Commercial",
          page_counter: pages.length,
        };
      }
    );

    // Push new fiches commerciales
    commercials.forEach((commercial) => {
      newSections[findIndex].chapters.push(commercial as any);
    });
  }
  if (type == "valideProduct") {
    const elements = await fetchMultipleProductsWithCommercials(
      selectedElement,
      "products",
      user as User
    );
    // Transform the product data
    const populateElements: ProduitFormData[] = elements.map((element) => {
      return populateProduitFormData(element.product as any);
    });

    // Find the duration section
    let durationSection = { ...prevDurationForm.sections[findIndex - 1] };
    // Map on products
    populateElements.map((element, index) => {
      // Test if the chapter exist in the current section
      let testIfExist = newSections[findIndex].chapters.findIndex(
        (chapter) => chapter.title.toLowerCase() === element.title.toLowerCase()
      );

      if (testIfExist == -1) {
        elements[index].commercial_chapters.forEach((commercial_chapter) =>
          newSections[findIndex].chapters.push(commercial_chapter)
        );
        // If chapter doesnt exist add it to the section
        newSections[findIndex].chapters.push({
          id: 0,
          is_visible: true,
          title: element.title,
          json: element,
          section_order: index + 1,
          type: "Product description",
          program_id: editorProgrammeFormData.id,
          section_id: findIndex,
          product_id: element.id,
          page_counter: 1,
        });

        // If product have multisites constraints
        const multisitesConstraints = element.link_object?.multisites_constraints;
        
        if (multisitesConstraints && typeof multisitesConstraints === 'string' && multisitesConstraints !== '') {
          toast.info(
            "Attention la formation associée à ce produit nécessite que l'apprenant se déplace sur plus d'un site.",
            {
              position: "bottom-right",
              autoClose: 8000,
            }
          );
        }

        let durationFormProducts = findDurationByType(
          // on adapte le formulaire de durée au nouvel élément
          element.link_object?.link_object as any,
          findTypeOf(element.link_object?.type as string, false, false),
          index,
          false,
          element.custom_offer
        );

        // Apply the transformation on the duration
        durationSection.value += durationFormProducts[0].value;
        durationSection.chapters.push(durationFormProducts[0] as any);
      }
    });

    // Calculate the difference with the previous section
    let diffWithPreviousSection =
      durationSection.value - prevDurationForm.sections[findIndex - 1].value;
    prevDurationForm.sections[findIndex - 1] = durationSection;
    prevDurationForm.value += diffWithPreviousSection;
  } else if (
    type == "Free page 1" ||
    type == "Free page 2" ||
    type == "Free page 3" ||
    type == "Free page 4"
  ) {
    let pageToAdd: PageChapterType<any> =
      type == "Free page 1"
        ? PageChapterType1
        : type == "Free page 2"
        ? PageChapterType2
        : type == "Free page 3"
        ? PageChapterType3
        : PageChapterType4;

    newSections[findIndex].chapters.push({
      title: "Nouvelle page",
      type: type,
      section_order: newSections.length + 1,
      is_visible: true,
      program_id: formData.id,
      section_id: findIndex,
      json: pageToAdd as any,
      is_editable: true,
      page_counter: 1,
    } as any);
  }
  return { newSections: newSections, prevDurationForm: prevDurationForm };
};

export const deleteChildrenProgram = (
  splitId: string[],
  newSections: EditorProgrammeFormData["sections"],
  type: string,
  prevDurationForm: DurationFormData,
  setDurationFormData: Dispatch<SetStateAction<DurationFormData>>
) => {
  const sectionIndex = parseInt(splitId[1]);
  const chapterIndex = parseInt(splitId[3]);
  newSections[sectionIndex].chapters.splice(chapterIndex, 1);
  // If the element contain a duration chapter remove it
  if (
    type !== "fiche-commerciale" &&
    type !== "commercial" &&
    type !== "fiche_commerciale"
  ) {
    // Find number of commercial chapters in the selected section
    const numberOfCommercialChapters = newSections[
      sectionIndex
    ].chapters.filter(
      (chapter) => chapter.type !== "Product description"
    ).length;

    // Find real index by substract the given one and the numebr of commercial chapter
    const realDurationIndex = chapterIndex - numberOfCommercialChapters;

    // on supprime le chapitre ciblé
    const deletedElement = prevDurationForm.sections[
      sectionIndex - 1
    ].chapters.splice(realDurationIndex, 1);

    // Calculate the new value of the sections and the durationForm data
    prevDurationForm.sections[sectionIndex - 1].value -=
      deletedElement[0].value;
    prevDurationForm.value -= deletedElement[0].value;
    setDurationFormData({ ...prevDurationForm });
  }
  return newSections;
};
