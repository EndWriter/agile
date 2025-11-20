import { HiArrowPath } from "react-icons/hi2";
import { FakeImage } from "../../../../../../public/icons/FakeImage";
import InputModal from "../../inputType/InputModal";
import TextareaModal from "../../inputType/TextareaModal";
import { DeleteIcon } from "../../../../../../public/icons/DeleteIcon";
import {
  ChangeEventHandler,
  Dispatch,
  MouseEvent,
  SetStateAction,
} from "react";
import ImageModal from "../../inputType/ImageModal";
import { kitPage } from "@/components/(dashboardEditor)/DisplayerType.tsx/DisplayerInterfaces";
import { PageChapterType } from "@/components/(dashboard)/TableKitCommercial/interfaceKit";
import ProductTextareaModal from "../../inputType/ProductTextareaModal";

export default function PageInputsClassic({
  handleImageChange,
  formData,
  index,
  handleChange,
  user,
  handleRemoveImage,
  data,
  isEditable,
  setBlockRequest,
  programIndex,
  handleResize,
}: {
  handleImageChange: (
    e: React.ChangeEvent<HTMLInputElement>,
    pageIndex: number,
    imageIndex: number
  ) => void;
  formData: PageChapterType<"Free page 1" | "Free page 2">;
  index: number;
  handleChange: Function;
  handleRemoveImage: (
    url: string,
    pageIndex: number,
    imageIndex: number
  ) => void;
  user: any;
  handleResize: (
    e: React.ChangeEvent<HTMLInputElement>,
    pageIndex: number,
    resize: boolean
  ) => void;
  data?: kitPage;
  isEditable: boolean;
  setBlockRequest: Dispatch<SetStateAction<boolean>>;
  programIndex?: string;
}) {
  return (
    <>
      <ImageModal
        imageSrc={formData.image_source}
        handleImageChange={handleImageChange}
        label={"Image"}
        type="classic"
        handleRemoveImage={handleRemoveImage}
        handleResize={handleResize}
        pageIndex={index}
        imageIndex={0}
        typeOfPage={formData.type}
        isEditable={isEditable}
        
      />
      <div className="flex flex-row space-x-4 w-full">
        <InputModal
          name={"legende_image_1"}
          value={data?.legende_image_1 || formData["legende_image_1"]}
          formData={formData}
          required={false}
          label={"Légende"}
          handleChange={(e) =>
            handleChange(
              e,
              programIndex !== undefined ? (programIndex as any) : index - 2
            )
          }
          type="text"
          placeholder="..."
          isEditable={isEditable}
        />
        <InputModal
          name={"credit_image_1"}
          value={data?.credit_image_1 || formData["credit_image_1"]}
          formData={formData}
          required={false}
          label={"Crédits photo"}
          handleChange={(e) =>
            handleChange(
              e,
              programIndex !== undefined ? (programIndex as any) : index - 2
            )
          }
          type="text"
          placeholder="..."
          isEditable={isEditable}
        />
      </div>
      <InputModal
        name={"cadre_title_3"}
        value={data?.cadre_texte_3 || formData["cadre_title_3"]}
        formData={formData}
        required={false}
        label={"Titre cadre 3"}
        handleChange={(e) =>
          handleChange(
            e,
            programIndex !== undefined ? (programIndex as any) : index - 2
          )
        }
        type="text"
        placeholder="..."
        isEditable={isEditable}
      />
      <ProductTextareaModal
        name={`cadre_texte_3`}
        value={data?.cadre_texte_3 || formData[`cadre_texte_3`]}
        formData={formData}
        required={false}
        label={"Texte cadre 3"}
        handleChange={(e: any) =>
          handleChange(
            e,
            programIndex !== undefined ? (programIndex as any) : index - 2
          )
        }
        type="text"
        placeholder="..."
        isEditable={isEditable}
        setBlockRequest={setBlockRequest}
      />
    </>
  );
}
