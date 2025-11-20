import { HiArrowPath } from "react-icons/hi2";
import { FakeImage } from "../../../../../public/icons/FakeImage";
import { DeleteIcon } from "../../../../../public/icons/DeleteIcon";
import { LittleFakeImage } from "../../../../../public/icons/LittleFakeImage";
import IcomoonReact from "icomoon-react";
import iconSet from "../../../../../public/fonts/selection.json";
import { useState } from "react";
import Tooltip from "@/utils/tooltip/tooltip";

export default function ImageModal({
  imageSrc,
  handleImageChange,
  label,
  type,
  handleRemoveImage,
  pageIndex,
  imageIndex,
  isEditable,
  typeOfPage,
  handleResize,
  disableCustomSize,
}: {
  handleImageChange: (
    e: React.ChangeEvent<HTMLInputElement>,
    pageIndex: number,
    imageIndex: number
  ) => void;
  // function for resize
  handleResize: (
    e: React.ChangeEvent<HTMLInputElement>,
    pageIndex: number,
    resize: boolean
  ) => void;
  imageSrc?: string;
  label: string;
  type: string;
  handleRemoveImage: (
    url: string,
    pageIndex: number,
    imageIndex: number
  ) => void;
  pageIndex: number;
  imageIndex: number;
  isEditable: boolean;
  typeOfPage?: string;
  disableCustomSize?: boolean;
}) {
  // const for resize state
  const [resized, isResized] = useState(true);
  const actualSrc = imageSrc;
  return (
    <div className={imageSrc !== "undefined" && imageSrc ? "" : "border-2 p-1"}>
      <label className="text-uimm-gray-1 font-semibold flex flex-col relative">
        <div className="flex flex-row items-center justify-between">
          <div className="flex flex-col">
            {!disableCustomSize ? (
              <span className={"text-sm"}>
                {typeOfPage === "Free page 1" || typeOfPage === "Free page 2"
                  ? "Image (Max 2Mo, largeur minimum recommandée 1600 pixels)"
                  : typeOfPage === "Free page 3"
                  ? "Image (Max 2Mo, largeur minimum recommandée 250 pixels)"
                  : typeOfPage == "Free page 4"
                  ? "Image (Max 2Mo, largeur minimum recommandée 1600 pixels)"
                  : ""}
              </span>
            ) : null}
          </div>

          {imageSrc !== undefined && imageSrc !== "undefined" && isEditable && (
            <div className="flex gap-4 items-center">
              {/* Condition to have button resize for free page 1 and 2 */}
              {(typeOfPage === "Free page 1" || typeOfPage === "Free page 2") &&
              !disableCustomSize ? (
                // Button resize
                <Tooltip text="Adapter l'image au pdf">
                  <label
                    className={` ${type === "little" ? "w-4 h-4" : "w-4 h-4"} ${
                      resized === false ? "cursor-pointer" : ""
                    } grid place-items-center`}
                  >
                    <>
                      <IcomoonReact
                        icon="remplir-page"
                        iconSet={iconSet}
                        color={`${resized === true ? "#b4b4b4" : "#424242"}`}
                        className={` ${
                          type === "little" ? "w-4 h-4" : "w-4 h-4"
                        }`}
                      />
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onClick={(e: any) => {
                          handleResize(e, pageIndex - 2, true);
                          isResized(true);
                        }}
                        disabled={resized === true}
                      />
                    </>
                  </label>
                </Tooltip>
              ) : null}
              {(typeOfPage === "Free page 1" || typeOfPage === "Free page 2") &&
              !disableCustomSize ? (
                // Button not resize
                <Tooltip text="Garder la taille de l'image">
                  <label
                    className={` ${type === "little" ? "w-4 h-4" : "w-4 h-4"} ${
                      resized === true ? "cursor-pointer" : ""
                    }  grid place-items-center `}
                  >
                    <>
                      <IcomoonReact
                        icon="conserver-taille"
                        iconSet={iconSet}
                        color={`${resized === false ? "#b4b4b4" : "#424242"}`}
                        className={`${
                          type === "little" ? "w-4 h-4" : "w-4 h-4"
                        }  text-uimm-gray-1`}
                      />
                      <input
                        type="file"
                        className="hidden"
                        onClick={(e: any) => {
                          handleResize(e, pageIndex - 2, false);
                          isResized(false);
                        }}
                        disabled={resized === false}
                      />
                    </>
                  </label>
                </Tooltip>
              ) : null}
              <Tooltip text="Changer l'image">
                <label
                  className={` ${
                    type === "little" ? "w-4 h-4" : "w-4 h-4"
                  }  grid place-items-center cursor-pointer`}
                >
                  <HiArrowPath
                    className={`${
                      type === "little" ? "w-4 h-4" : "w-4 h-4"
                    }  font-bold text-uimm-gray-1`}
                  />
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleImageChange(e, pageIndex - 2, imageIndex)
                    }
                  />
                </label>
              </Tooltip>
              <Tooltip text="Supprimer l'image">
                <label
                  className={` ${
                    type === "little" ? "w-4 h-4" : "w-4 h-4"
                  }  grid place-items-center cursor-pointer`}
                >
                  <DeleteIcon
                    className={`${
                      type === "little" ? "w-4 h-4" : "w-4 h-4"
                    }  text-uimm-gray-1`}
                  />
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onClick={(e) => {
                      e.preventDefault();
                      handleRemoveImage(imageSrc, pageIndex - 2, imageIndex);
                    }}
                  />
                </label>
              </Tooltip>
            </div>
          )}
        </div>

        {imageSrc === undefined || imageSrc === "undefined"
          ? isEditable && (
              <div className="absolute flex gap-4 justify-center items-center inset-0 m-auto">
                <label
                  className={` ${
                    type === "little" ? "w-16 h-16" : "w-24 h-24"
                  } bg-white shadow-md px-4 py-2 rounded-full cursor-pointer z-50 mt-52`}
                >
                  <IcomoonReact icon="image" iconSet={iconSet} />
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleImageChange(e, pageIndex - 2, imageIndex)
                    }
                  />
                </label>
              </div>
            )
          : null}
      </label>
      <div
        className={`flex justify-center relative w-full ${
          imageSrc ? "h-auto" : "h-auto"
        }
        ${
          type === "little"
            ? "!h-[150px] min-h-[150px] !w-[150px]"
            : "max-h-auto"
        } bg-gray-200`}
      >
        {imageSrc !== "undefined" && imageSrc !== undefined && imageSrc ? (
          <img
            src={actualSrc}
            alt="Image Preview"
            key={"page_" + pageIndex + "_image_" + imageIndex}
            className={`object-fit ${resized === true ? "w-full h-full" : ""}`}
          />
        ) : (
          <>
            {type !== "little" ? (
              <div className="w-full min-h-[200px] bg-uimm-gray-3"></div>
            ) : (
              <div className="w-full min-h-[150px] aspect-square bg-uimm-gray-3"></div>
            )}
          </>
        )}
        {/* Bouton pour changer l'image */}
        {/* {imageSrc !== undefined && imageSrc !== "undefined" && isEditable ? (
          <div className="absolute flex gap-4 justify-center items-center inset-0 m-auto">
            <label
              className={` ${
                type === "little" ? "w-16 h-16" : "w-24 h-24"
              }  grid place-items-center bg-opacity-40 hover:bg-opacity-90 bg-uimm-greydisable text-white px-4 py-2 rounded-full cursor-pointer`}
            >
              <HiArrowPath
                className={`${
                  type === "little" ? "w-8 h-8" : "w-14 h-14"
                }  font-bold text-uimm-gray-1`}
              />
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) =>
                  handleImageChange(e, pageIndex - 2, imageIndex)
                }
              />
            </label>
            <label
              className={` ${
                type === "little" ? "w-16 h-16" : "w-24 h-24"
              }  grid place-items-center bg-opacity-40 hover:bg-opacity-90 bg-uimm-greydisable text-white px-4 py-2 rounded-full cursor-pointer`}
            >
              <DeleteIcon
                className={`${
                  type === "little" ? "w-8 h-8" : "w-12 h-12 "
                }  text-uimm-gray-1`}
              />
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onClick={(e) => {
                  e.preventDefault();
                  handleRemoveImage(imageSrc, pageIndex - 2, imageIndex);
                }}
              />
            </label>
          </div>
        ) : isEditable ? (
          <div className="absolute flex gap-4 justify-center items-center inset-0 m-auto">
            <label
              className={` ${
                type === "little" ? "w-16 h-16" : "w-24 h-24"
              }  grid place-items-center   bg-white shadow-md px-4 py-2 rounded-full cursor-pointer`}
            >
              <IcomoonReact icon="image" iconSet={iconSet} />
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) =>
                  handleImageChange(e, pageIndex - 2, imageIndex)
                }
              />
            </label>
          </div>
        ) : null}  */}
      </div>
    </div>
  );
}
