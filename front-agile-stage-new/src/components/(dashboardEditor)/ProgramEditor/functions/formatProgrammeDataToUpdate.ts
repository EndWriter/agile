import {
  formModalKit,
  PageChapterType,
} from "@/components/(dashboard)/TableKitCommercial/interfaceKit";
import { EditorProgrammeFormData } from "../ProgramTypes";

export const formatProgrammeDataToUpdate = (
  formData: EditorProgrammeFormData,
  imageSrc: { index: string; file: File }[]
) => {
  const sections = formData.sections;
  const sendFormData = new FormData();
  let sectionIndex = 0;
  let pageIndex = 0;
  for (const [key, section] of Object.entries(sections)) {
    //Check if it's an array to find images
    if (section.chapters !== undefined) {
      section.chapters.forEach((chapter, chapterIndex) => {
        if (
          chapter.type == "Free page 1" ||
          chapter.type == "Free page 2" ||
          chapter.type == "Free page 3"
        ) {
          let item: PageChapterType<any> = chapter.json;
          // Find the type of page we use
          if (
            (item.type == "Free page 1" || item.type == "Free page 2") &&
            item.image_source !== undefined
          ) {
            // Append the image by filter the array of files with the index
            const image = imageSrc.filter((image) => {
              return image.index == item.image_source;
            })[0];
            // if an image is here, append it with the index of the page
            if (image !== undefined) {
              sendFormData.append(
                "section_" +
                  sectionIndex +
                  "_chapter_" +
                  chapterIndex +
                  "_image_0",
                image.file
              );
            }
          } else if (item.type == "Free page 3") {
            Array.from({
              length: 4,
            }).forEach((_, index) => {
              if (
                item.type == "Free page 3" &&
                (item as any)["image_source_" + (index + 3)] !== undefined
              ) {
                // Append the image by filter the array of files with the index
                const image = imageSrc.filter((image) => {
                  return (
                    image.index == (item as any)["image_source_" + (index + 3)]
                  );
                })[0];
                // if an image is here, append it with the index of the page and index of the image
                if (image !== undefined) {
                  sendFormData.append(
                    "section_" +
                      sectionIndex +
                      "_chapter_" +
                      chapterIndex +
                      "_image_" +
                      index,
                    image.file
                  );
                }
              }
            });
          }
        }
        pageIndex++;
      });
    }
    sectionIndex++;
  }
  sendFormData.append("sections", JSON.stringify(sections));
  sendFormData.append("clientwise_status", formData.clientwise_status);
  sendFormData.append("status", formData.status);
  sendFormData.append(
    "durationFormData",
    JSON.stringify((formData as any).durationFormData)
  );

  return sendFormData;
};
