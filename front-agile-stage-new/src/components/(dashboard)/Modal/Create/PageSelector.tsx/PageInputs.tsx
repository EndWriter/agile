import { ChangeEvent, Dispatch, SetStateAction } from "react";
import InputModal from "../../inputType/InputModal";
import PageInputsClassic from "./PageInputsClassic";
import PageInputsSpecific from "./PageInputsSpecific";
import { useSession } from "next-auth/react";
import { User } from "next-auth";
import KitCommercialHeader from "./KitCommercialHeader";
import { PageChapterType } from "@/components/(dashboard)/TableKitCommercial/interfaceKit";
import ProductTextareaModal from "../../inputType/ProductTextareaModal";
import { toast } from "react-toastify";
import {
  Free_page_1,
  Little_Free_page_1,
  Little_Free_page_2,
  Little_Free_page_3,
  Little_Free_page_4,
} from "./PageSelector";
import ImageModal from "../../inputType/ImageModal";

export default function PageInputs({
  index,
  toggleAccordion,
  formData,
  handleChange,
  accordionState,
  type,
  // setFormData,
  isEditable,
  imageSrc,
  setBlockRequest,
  setImageSrc,
  pageIndex,
  handleAddChildren,
  handleOrderChange,
  movementMaxLength,
  programIndex,
  handleChangeVisibility,
  isVisible,
  canBeDeleted,
  canBeHidden,
  canBeMoved,
}: {
  index: number;
  toggleAccordion: Function;
  formData: PageChapterType<any>;
  handleChange: (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
    id?: number
  ) => void;
  accordionState: string[];
  type: string;
  setBlockRequest: Dispatch<SetStateAction<boolean>>;
  imageSrc: { index: string; file: File }[];
  setImageSrc: Dispatch<SetStateAction<{ index: string; file: File }[]>>;
  isEditable: boolean;
  pageIndex: number;
  canBeDeleted?: boolean;
  canBeMoved?: boolean;
  canBeHidden?: boolean;
  handleAddChildren?: (
    type: string,
    mode: string,
    idToDelete?: number[]
  ) => void;
  handleOrderChange?: (id: number, positif: boolean) => void;
  movementMaxLength: number;
  programIndex?: string;
  handleChangeVisibility?: (type: string, id: string) => void;
  isVisible?: boolean;
}) {
  const session = useSession();
  const user: User = session?.data?.user as User;
  let showElement = true;
  // If is visible is set, we are in program and we need to verify if the page is hidden or not
  if (isVisible !== undefined) {
    showElement = isVisible;
  }

  // Function to handleImageChange
  const handleImageChange = (
    event: ChangeEvent<HTMLInputElement>,
    pageIndex: number,
    imageIndex: number
  ) => {
    // Get the file from the event
    const file = event.target.files !== null ? event.target.files[0] : null;
    // Check if the file is not null or return and show error
    if (file == null) {
      toast.error(
        "Une erreur est survenue, merci de bien upload une image valide inférieure à 2Mo",
        { toastId: "Erreur image" }
      );
      return;
    }
    // Change this value to change the file size limit
    const fileSizeLimit = 2100000;

    // Check the file size limit, actually 2 mega octets / 2 mega bytes
    if (file.size > fileSizeLimit) {
      toast.error("L'image est trop lourde, elle doit faire maximum 2Mo", {
        toastId: "Erreur image",
      });
      return;
    }
    let imageUrl: string | undefined = undefined;
    if (file instanceof File) {
      // Create an url from the file
      imageUrl = URL.createObjectURL(file);
      // Add file to the imageSrc array
      const newArray = imageSrc;
      newArray.push({ index: imageUrl, file: file });
      setImageSrc([...newArray]);
    }
    // Update the index to match the format
    const actualIndex = imageIndex + 3;
    //Create a copy of the page
    let newPage: PageChapterType<any> = formData;
    // Name of the input to change
    let inputName: string = "";
    // find the type of page and add the image url
    if (newPage.type !== "Free page 3") {
      inputName = "image_source";
    } else {
      inputName = "image_source_" + actualIndex;
    }
    // Send change to FormData
    handleChange(
      {
        target: { name: inputName, value: imageUrl },
      } as any,
      programIndex !== undefined ? (programIndex as any) : index - 2
    );
  };

  const handleResize = (
    event: ChangeEvent<HTMLInputElement>,
    pageIndex: number,
    resize: boolean
  ) => {
    // Get the file from the event
    let newPage: PageChapterType<any> = formData;
    // Name of the input to change
    let inputName: string = "";
    // find the type of page and add the image url
    if (newPage.type !== "Free page 3") {
      inputName = "resize";
    }
    // Send change to FormData
    handleChange(
      {
        target: { name: inputName, value: resize },
      } as any,
      programIndex !== undefined ? (programIndex as any) : index - 2
    );
  };

  const handleRemoveImage = (
    url: string,
    pageIndex: number,
    imageIndex: number
  ) => {
    // Remove the image by finding is index
    setImageSrc((prev) => {
      const imageIndex = prev.findIndex((item) => item.index === url);
      if (imageIndex > -1) {
        prev.splice(imageIndex, 1);
      }
      return prev;
    });

    // Update the index to match the format
    const actualIndex = imageIndex + 3;
    //Create a copy of the page
    let newPage = formData;
    // Name of the input to change
    let inputName: string = "";
    // find the type of page and remove the imageUrl
    if (newPage.type !== "Free page 3") {
      inputName = "image_source";
    } else {
      inputName = "image_source_" + actualIndex;
    }
    // Send change to FormData
    handleChange(
      {
        target: { name: inputName, value: undefined },
      } as any,
      pageIndex
    );
  };
  if (type === "Free page 4") {
    return (
      <li
        id={programIndex as any}
        className={`${
          !showElement ? "opacity-50" : null
        } border border-uimm-gray-1 transition-all w-full bg-uimm-white text-black rounded-md list-none px-2 py-1`}
      >
        <KitCommercialHeader
          index={index + 2}
          toggleAccordion={toggleAccordion}
          accordionState={accordionState}
          handleChange={handleChange}
          type={type}
          formData={formData}
          canBeDeleted={
            isEditable || canBeDeleted || programIndex !== undefined
          }
          canBeMoved={isEditable || canBeMoved || programIndex !== undefined}
          handleAddChildren={handleAddChildren}
          handleOrderChange={handleOrderChange}
          movementMaxLength={movementMaxLength}
          programIndex={programIndex}
          handleChangeVisibility={handleChangeVisibility}
          isVisible={isVisible}
        />
        <div
          className={`px-2 transition-all linear bg-white ${
            showElement &&
            accordionState.length > 0 &&
            accordionState.includes(programIndex || "page_" + (index + 2))
              ? "max-h-[10000px]"
              : " max-h-6"
          }`}
        >
          <div
            className={`space-y-4 pb-4 transition-all ${
              showElement &&
              accordionState.length > 0 &&
              accordionState.includes(programIndex || "page_" + (index + 2))
                ? "opacity-100 block"
                : "opacity-0 hidden"
            }`}
          >
            <div className="flex gap-2">
              <InputModal
                name={"page_title"}
                value={formData["page_title"]}
                formData={formData}
                required={false}
                label={"Titre de la page"}
                handleChange={(e) =>
                  handleChange(
                    e,
                    programIndex !== undefined
                      ? (programIndex as any)
                      : index - 2
                  )
                }
                type="text"
                placeholder="..."
                isEditable={isEditable}
              />
              <Little_Free_page_4 />
            </div>
            <ImageModal
              imageSrc={(formData as any)["image_source"]}
              handleImageChange={handleImageChange}
              label={"Image"}
              type="classic"
              handleRemoveImage={handleRemoveImage}
              pageIndex={index}
              imageIndex={0}
              handleResize={handleResize}
              isEditable={isEditable}
              typeOfPage={formData.type}
            />
            <div className="flex flex-row space-x-4 w-full">
              <InputModal
                name={"legende_image"}
                value={(formData as any)["legende_image"]}
                formData={formData}
                required={false}
                label={"Légende"}
                handleChange={(e) =>
                  handleChange(
                    e,
                    programIndex !== undefined
                      ? (programIndex as any)
                      : index - 2
                  )
                }
                type="text"
                placeholder="..."
                isEditable={isEditable}
              />
              <InputModal
                name={"credit_image"}
                value={(formData as any)["credit_image"]}
                formData={formData}
                required={false}
                label={"Crédits photo"}
                handleChange={(e) =>
                  handleChange(
                    e,
                    programIndex !== undefined
                      ? (programIndex as any)
                      : index - 2
                  )
                }
                type="text"
                placeholder="..."
                isEditable={isEditable}
              />
            </div>
          </div>
        </div>
      </li>
    );
  } else {
    return (
      <li
        id={programIndex as any}
        className={`${
          !showElement ? "opacity-50" : null
        } border border-uimm-gray-1 transition-all w-full bg-uimm-white text-black rounded-md list-none px-2 py-1`}
      >
        <KitCommercialHeader
          index={index + 2}
          toggleAccordion={toggleAccordion}
          accordionState={accordionState}
          handleChange={handleChange}
          type={type}
          formData={formData}
          canBeDeleted={
            isEditable || canBeDeleted || programIndex !== undefined
          }
          canBeMoved={isEditable || canBeMoved || programIndex !== undefined}
          handleAddChildren={handleAddChildren}
          handleOrderChange={handleOrderChange}
          movementMaxLength={movementMaxLength}
          // deleteFunction={deleteFunction}
          programIndex={programIndex}
          handleChangeVisibility={handleChangeVisibility}
          isVisible={isVisible}
        />
        <div
          className={`px-2 transition-all linear bg-white ${
            showElement &&
            accordionState.length > 0 &&
            accordionState.includes(programIndex || "page_" + (index + 2))
              ? "max-h-[10000px]"
              : " max-h-6"
          }`}
        >
          <div
            className={`space-y-4 pb-4 transition-all ${
              showElement &&
              accordionState.length > 0 &&
              accordionState.includes(programIndex || "page_" + (index + 2))
                ? "opacity-100 block"
                : "opacity-0 hidden"
            }`}
          >
            <div className="flex gap-2">
              <InputModal
                name={"page_title"}
                value={formData["page_title"]}
                formData={formData}
                required={false}
                label={"Titre de la page"}
                handleChange={(e) =>
                  handleChange(
                    e,
                    programIndex !== undefined
                      ? (programIndex as any)
                      : index - 2
                  )
                }
                type="text"
                placeholder="..."
                isEditable={isEditable}
              />
              {formData["type"] == "Free page 1" ? (
                <Little_Free_page_1 />
              ) : formData["type"] == "Free page 2" ? (
                <Little_Free_page_2 />
              ) : formData["type"] == "Free page 3" ? (
                <Little_Free_page_3 />
              ) : (
                <Little_Free_page_4 />
              )}
            </div>
            {type == "Free page 2" || type == "Free page 1" ? (
              <div
                className={`${
                  type == "Free page 1" ? "" : "xl:grid-cols-2"
                } grid  xl:gap-2 2xl:gap-4`}
              >
                <div>
                  <InputModal
                    name={"cadre_title_1"}
                    value={(formData as any)["cadre_title_1"]}
                    formData={formData}
                    required={false}
                    label={"Titre cadre 1"}
                    handleChange={(e) =>
                      handleChange(
                        e,
                        programIndex !== undefined
                          ? (programIndex as any)
                          : index - 2
                      )
                    }
                    type="text"
                    placeholder="..."
                    isEditable={isEditable}
                  />
                  <ProductTextareaModal
                    name={`cadre_texte_1`}
                    value={(formData as any)[`cadre_texte_1`]}
                    formData={formData}
                    required={false}
                    label={"Texte cadre 1"}
                    handleChange={(e: any) =>
                      handleChange(
                        e,
                        programIndex !== undefined
                          ? (programIndex as any)
                          : index - 2
                      )
                    }
                    type="text"
                    placeholder="..."
                    isEditable={isEditable}
                    setBlockRequest={setBlockRequest}
                  />
                </div>
                <div>
                  <InputModal
                    name={"cadre_title_2"}
                    value={(formData as any)["cadre_title_2"]}
                    formData={formData}
                    required={false}
                    label={"Titre cadre 2"}
                    handleChange={(e) =>
                      handleChange(
                        e,
                        programIndex !== undefined
                          ? (programIndex as any)
                          : index - 2
                      )
                    }
                    type="text"
                    placeholder="..."
                    isEditable={isEditable}
                  />
                  <ProductTextareaModal
                    name={`cadre_texte_2`}
                    value={(formData as any)[`cadre_texte_2`]}
                    formData={formData}
                    required={false}
                    label={"Texte cadre 2"}
                    handleChange={(e: any) =>
                      handleChange(
                        e,
                        programIndex !== undefined
                          ? (programIndex as any)
                          : index - 2
                      )
                    }
                    type="text"
                    placeholder="..."
                    isEditable={isEditable}
                    setBlockRequest={setBlockRequest}
                  />
                </div>
              </div>
            ) : type == "Free page 3" ? (
              <>
                <InputModal
                  name={"cadre_title_1"}
                  value={(formData as any)["cadre_title_1"]}
                  formData={formData}
                  required={false}
                  label={"Titre cadre 1"}
                  handleChange={(e) =>
                    handleChange(
                      e,
                      programIndex !== undefined
                        ? (programIndex as any)
                        : index - 2
                    )
                  }
                  type="text"
                  placeholder="..."
                  isEditable={isEditable}
                />
                <ProductTextareaModal
                  name={`cadre_texte_1`}
                  value={(formData as any)[`cadre_texte_1`]}
                  formData={formData}
                  required={false}
                  label={"Texte cadre 1"}
                  handleChange={(e: any) =>
                    handleChange(
                      e,
                      programIndex !== undefined
                        ? (programIndex as any)
                        : index - 2
                    )
                  }
                  type="text"
                  placeholder="..."
                  isEditable={isEditable}
                  setBlockRequest={setBlockRequest}
                />
                <InputModal
                  name={"cadre_title_2"}
                  value={(formData as any)["cadre_title_2"]}
                  formData={formData}
                  required={false}
                  label={"Titre cadre 2"}
                  handleChange={(e) =>
                    handleChange(
                      e,
                      programIndex !== undefined
                        ? (programIndex as any)
                        : index - 2
                    )
                  }
                  type="text"
                  placeholder="..."
                  isEditable={isEditable}
                />
                <ProductTextareaModal
                  name={`cadre_texte_2`}
                  value={(formData as any)[`cadre_texte_2`]}
                  formData={formData}
                  required={false}
                  label={"Texte cadre 2"}
                  handleChange={(e: any) =>
                    handleChange(
                      e,
                      programIndex !== undefined
                        ? (programIndex as any)
                        : index - 2
                    )
                  }
                  type="text"
                  placeholder="..."
                  isEditable={isEditable}
                  setBlockRequest={setBlockRequest}
                />
              </>
            ) : (
              <>
                <InputModal
                  name={"cadre_title_1"}
                  value={(formData as any)["cadre_title_1"]}
                  formData={formData}
                  required={false}
                  label={"Titre cadre 1"}
                  handleChange={(e) =>
                    handleChange(
                      e,
                      programIndex !== undefined
                        ? (programIndex as any)
                        : index - 3
                    )
                  }
                  type="text"
                  placeholder="..."
                  isEditable={isEditable}
                />
              </>
            )}
            {type == "Free page 1" ? (
              <PageInputsClassic
                index={index}
                handleChange={handleChange}
                handleImageChange={handleImageChange}
                handleRemoveImage={handleRemoveImage}
                user={user}
                formData={formData as PageChapterType<"Free page 1">}
                isEditable={isEditable}
                setBlockRequest={setBlockRequest}
                programIndex={programIndex}
                handleResize={handleResize}
              />
            ) : type == "Free page 3" ? (
              <PageInputsSpecific
                index={index}
                handleChange={handleChange}
                handleImageChange={handleImageChange}
                handleRemoveImage={handleRemoveImage}
                formData={formData as PageChapterType<"Free page 3">}
                isEditable={isEditable}
                setBlockRequest={setBlockRequest}
                programIndex={programIndex}
                handleResize={handleResize}
              />
            ) : type == "Free page 2" ? (
              <PageInputsClassic
                index={index}
                handleChange={handleChange}
                handleImageChange={handleImageChange}
                handleRemoveImage={handleRemoveImage}
                user={user}
                formData={formData as PageChapterType<"Free page 2">}
                isEditable={isEditable}
                setBlockRequest={setBlockRequest}
                programIndex={programIndex}
                handleResize={handleResize}
              />
            ) : (
              <PageInputsSpecific
                index={index}
                handleChange={handleChange}
                handleImageChange={handleImageChange}
                handleRemoveImage={handleRemoveImage}
                formData={formData as PageChapterType<"Free page 3">}
                isEditable={isEditable}
                setBlockRequest={setBlockRequest}
                programIndex={programIndex}
                handleResize={handleResize}
              />
            )}
          </div>
        </div>
      </li>
    );
  }
}
