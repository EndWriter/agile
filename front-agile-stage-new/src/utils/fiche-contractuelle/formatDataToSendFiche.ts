import { formModalKit } from "@/components/(dashboard)/TableKitContractual/interfaceKit";

export const formatDataToSendFiche = (
  formData: formModalKit,
  imageSrc: { index: string; file: File }[]
) => {
  const sendFormData = new FormData();
  let pageIndex = 0;
  for (const [key, value] of Object.entries(formData)) {
    //Check if it's an array to find images
    if (Array.isArray(value)) {
      value.forEach((item, index) => {
        // Find the type of page we use
        if (item.image_source !== undefined) {
          // Append the image by filter the array of files with the index
          const image = imageSrc.filter((image) => {
            return image.index == item.image_source;
          })[0];
          // if an image is here, append it with the index of the page
          if (image !== undefined) {
            sendFormData.append("page_" + pageIndex + "_image_0", image.file);
          }
        } else if (item.type == "Free page 3") {
          Array.from({
            length: 4,
          }).forEach((_, index) => {
            if (item["image_source_" + (index + 3)] !== undefined) {
              // Append the image by filter the array of files with the index
              const image = imageSrc.filter((image) => {
                return image.index == item["image_source_" + (index + 3)];
              })[0];
              // if an image is here, append it with the index of the page and index of the image
              if (image !== undefined) {
                sendFormData.append(
                  "page_" + pageIndex + "_image_" + index,
                  image.file
                );
              }
            }
          });
        }
        pageIndex++;
      });
    }
  }
  sendFormData.append("formData", JSON.stringify(formData));
  sendFormData.append("title", formData.title);
  sendFormData.append("public_type", formData.public_type);
  sendFormData.append("certif_type", formData.certif_type);
  sendFormData.append("status", formData.status);

  return sendFormData;
};
