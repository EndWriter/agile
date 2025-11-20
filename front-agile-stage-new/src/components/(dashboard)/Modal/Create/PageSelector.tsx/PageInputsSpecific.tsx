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

export default function PageInputsSpecific({
  handleImageChange,
  formData,
  index,
  handleChange,
  handleRemoveImage,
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
  formData: PageChapterType<"Free page 3">;
  index: number;
  handleChange: (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
    id?: number
  ) => void;
  handleRemoveImage: (
    url: string,
    pageIndex: number,
    imageIndex: number
  ) => void;
  handleResize: (
    e: React.ChangeEvent<HTMLInputElement>,
    pageIndex: number,
    resize: boolean
  ) => void;
  isEditable: boolean;
  setBlockRequest: Dispatch<SetStateAction<boolean>>;
  programIndex?: string;
}) {
  return (
    <>
      {formData !== undefined
        ? Array.from({
            length: 4,
          }).map((_, indexImage) => (  
            <div className="flex flex-row space-x-4" key={indexImage}>
              <ImageModal
                imageSrc={(formData as any)["image_source_" + (indexImage + 3)]}
                handleImageChange={handleImageChange}
                label={`Image cadre ${indexImage + 3}`}
                type="little"
                handleRemoveImage={handleRemoveImage}
                pageIndex={index}
                imageIndex={indexImage}
                isEditable={isEditable}
                typeOfPage={formData.type}
                handleResize={handleResize}
              />
              <div className="w-full">
                <ProductTextareaModal
                  name={`cadre_texte_${indexImage + 3}`}
                  value={(formData as any)[`cadre_texte_${indexImage + 3}`]}
                  formData={formData}
                  required={false}
                  label={`Texte cadre ${indexImage + 3}`}
                  handleChange={(e: any) => handleChange(e, programIndex !== undefined ? programIndex as any : index -2)}
                  type="text"
                  placeholder="..."
                  isEditable={isEditable}
                  setBlockRequest={setBlockRequest}
                />
                <div className="flex flex-row space-x-4 w-full">
                  <InputModal
                    name={`legende_cadre_${indexImage + 3}`}
                    value={(formData as any)[`legende_cadre_${indexImage + 3}`]}
                    formData={formData}
                    required={false}
                    label={`Légende cadre ${indexImage + 3}`}
                    handleChange={(e: any) => handleChange(e, programIndex !== undefined ? programIndex as any : index -2)}
                    type="text"
                    placeholder="..."
                    isEditable={isEditable}
                  />
                  <InputModal
                    name={`credit_cadre_${indexImage + 3}`}
                    value={(formData as any)[`credit_cadre_${indexImage + 3}`]}
                    formData={formData}
                    required={false}
                    label={`Crédits photo cadre ${indexImage + 3}`}
                    handleChange={(e: any) => handleChange(e, programIndex !== undefined ? programIndex as any : index -2)}
                    type="text"
                    placeholder="..."
                    isEditable={isEditable}
                  />
                </div>
              </div>
            </div>
          ))
        : null}
    </>
  );
}
