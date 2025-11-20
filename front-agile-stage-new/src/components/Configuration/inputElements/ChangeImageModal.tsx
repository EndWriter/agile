import ImageModal from "@/components/(dashboard)/Modal/inputType/ImageModal";
import checkErrorAfterFetch from "@/utils/errorHandler/checkErrorAfterFetch";
import { getHeader } from "@/utils/fetch/getHeader";
import { User } from "next-auth";
import { ChangeEvent, Dispatch, SetStateAction, useState } from "react";
import { MdClose } from "react-icons/md";
import { toast } from "react-toastify";

export default function ChangeImageModal({
  modalData,
  setModalData,
  user,
  isEditable,
}: {
  modalData: {
    elementId: number | null;
    elementValue: string | null;
    elementName: string | null;
    isOpen: boolean;
  };
  setModalData: Dispatch<
    SetStateAction<{
      elementId: number | null;
      elementValue: string | null;
      elementName: string | null;
      isOpen: boolean;
    }>
  >;
  user: User;
  isEditable: boolean;
}) {
  // State to init data (url or string that contain the image)
  const [data, setData] = useState<string | null>(modalData.elementValue);
  // Init an array that contain the file
  const [imageSrc, setImageSrc] = useState<{ index: string; file: File }[]>([]);

  // Function to handle image changes
  const handleImageChange = (
    event: ChangeEvent<HTMLInputElement>,
    pageIndex: number,
    imageIndex: number
  ) => {
    // Get the file from the event
    const file = event.target.files?.[0];

    // Check if file exist
    if (!file) {
      toast.error(
        "Une erreur est survenue, merci de bien upload une image valide inférieure à 2Mo",
        { toastId: "Erreur image" }
      );
      return;
    }

    // Check if file size correspond
    const fileSizeLimit = 2100000;
    if (file.size > fileSizeLimit) {
      toast.error("L'image est trop lourde, elle doit faire maximum 2Mo", {
        toastId: "Erreur image",
      });
      return;
    }

    // Create an url from the file
    const imageUrl = URL.createObjectURL(file);

    // Change the state to show the new element
    setData(imageUrl);

    // Add file to imageSrc
    setImageSrc((prev) => [
      ...prev,
      { index: modalData.elementName as string, file },
    ]);
  };

  const handleRemoveImage = (
    url: string,
    pageIndex: number,
    imageIndex: number
  ) => {
    let elementToChange = "";

    // Find the target element in the file array and remove it
    setImageSrc((prev) => {
      const imageIndex = prev.findIndex(
        (item) => item.index === elementToChange
      );
      if (imageIndex > -1) {
        prev.splice(imageIndex, 1);
      }
      return prev;
    });

    // Set the state to null
    setData(null);
  };

  const fetchUpdate = async (fieldName: string) => {
    // Create form data and append the element
    let formData = new FormData();
    formData.append(modalData.elementName as string, imageSrc[0].file);

    // API call
    try {
      const response = await fetch(
        `${process.env.NEXT_API_DOMAIN}api/config/domain/update/${modalData.elementId}`,
        {
          headers: getHeader(user, true),
          method: "POST",
          body: formData,
        }
      );
      const data = await response.json();
      // Check for errors
      const containAnyError = checkErrorAfterFetch(response, data);
      if (!containAnyError) {
        return false;
      }
      return data.content;
    } catch (err) {
      toast.error("Une erreur est survenue");
      throw new Error("Une erreur est survenue");
    } finally {
      toast.success("Logo bien modifié");
      setModalData((prev) => ({ ...prev, isOpen: false }));
    }
  };

  return (
    <div
      className={` min-h-[calc(100vh+5rem)] h-full  w-screen  overflow-y-auto fixed items-center z-20  -top-8 left-0 justify-center bg-uimm-gray-1/70 ${
        modalData.isOpen ? "flex" : "hidden"
      }`}
    >
      <div
        className={`min-h-full translate-x-2 grid place-items-start !overflow-auto h-full py-16 w-full relative z-50`}
      >
        <div
          className={` grid  bg-uimm-white h-auto w-[80%] mx-auto rounded-md  p-4 `}
        >
          <div className="flex flex-row mb-4 items-center justify-between w-full">
            <h2 className="text-lg font-semibold">Modifier votre logo</h2>
            <button
              type="button"
              onClick={() =>
                setModalData((prev) => ({ ...prev, isOpen: false }))
              }
            >
              <MdClose className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-2  ">
            <ImageModal
              imageSrc={data || undefined}
              handleImageChange={handleImageChange}
              label="Logo"
              type="classic"
              handleRemoveImage={handleRemoveImage}
              pageIndex={2}
              imageIndex={0}
              handleResize={() => console.log("resize")}
              isEditable={isEditable}
              typeOfPage="Free page 1"
              disableCustomSize={true}
            />
            {isEditable ? (
              <button
                type="button"
                onClick={() => fetchUpdate("structure_logo")}
                className={`p-3 block ml-auto bg-uimm-blue-1 w-32 j md:w-40  text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30 cursor-pointer`}
              >
                Sauvegarder
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
