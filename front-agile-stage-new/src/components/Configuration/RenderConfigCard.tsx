import { ChangeEvent, useEffect, useState } from "react";
import { toast } from "react-toastify";
import ImageModal from "../(dashboard)/Modal/inputType/ImageModal";
import { MdEdit, MdSave, MdClose } from "react-icons/md";
import { ValideIcon } from "../../../public/icons/etat/ValideIcon";
import { getHeader } from "@/utils/fetch/getHeader";
import { User } from "next-auth";
import checkErrorAfterFetch from "@/utils/errorHandler/checkErrorAfterFetch";

// Type pour la configuration
export interface ConfigData {
  id: number;
  structure_name: string;
  structure_logo: string | null;
  top_cover_image: string | null;
  bottom_cover_image: string | null;
  footer_line_1: string;
  footer_line_2: string;
  footer_line_3: string;
  footer_line_4: string;
  footer_line_5: string;
  administration_department_mail: string | null;
  educational_engineering_mail: string | null;
  planing_department_mail: string | null;
  sales_management_mail: string | null;
}

export function RenderConfigCard({
  data,
  user,
  isEditable,
}: {
  data: ConfigData;
  user: User;
  isEditable: boolean;
}) {
  const [configData, setConfigData] = useState<ConfigData>(data);
  const [imageSrc, setImageSrc] = useState<{ index: string; file: File }[]>([]);
  const [activeInput, setActiveInput] = useState<string | null>(null);
  const [imageAsChange, setImageAsChange] = useState<{
    [name: string]: boolean;
  }>({
    structure_logo: false,
    top_cover_image: false,
    bottom_cover_image: false,
  });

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
    let elementToChange = "";
    const newConfig = configData;

    // Find target element based on pageIndex
    if (pageIndex == 0) {
      elementToChange = "structure_logo";
      newConfig.structure_logo = imageUrl;
    } else if (pageIndex == 1) {
      elementToChange = "top_cover_image";
      newConfig.top_cover_image = imageUrl;
    } else if (pageIndex == 2) {
      elementToChange = "bottom_cover_image";
      newConfig.bottom_cover_image = imageUrl;
    }

    // Change the boolean to true to active the save button
    setImageAsChange((prev) => ({
      ...prev,
      [elementToChange]: true,
    }));

    // Add file to imageSrc
    setImageSrc((prev) => [...prev, { index: elementToChange, file }]);
    // Modify config data
    setConfigData({ ...newConfig });
  };

  // Function to remove image based on page Index
  const handleRemoveImage = (
    url: string,
    pageIndex: number,
    imageIndex: number
  ) => {
    let elementToChange = "";
    const newConfig = configData;

    // Find target element based on pageIndex
    if (pageIndex == 0) {
      elementToChange = "structure_logo";
      newConfig.structure_logo = null;
    } else if (pageIndex == 1) {
      elementToChange = "top_cover_image";
      newConfig.top_cover_image = null;
    } else if (pageIndex == 2) {
      elementToChange = "bottom_cover_image";
      newConfig.bottom_cover_image = null;
    }

    // Change the boolean to false to disable the save button
    setImageAsChange((prev) => ({
      ...prev,
      [elementToChange]: false,
    }));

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

    setConfigData({ ...newConfig });
  };

  // Function to apply the change on the form data state
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    // Extract name, value from event target
    const { name, value } = e.target;
    // Attribute the value to the state
    setConfigData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Function to apply the change to the form data state on the database
  const fetchUpdate = async (fieldName: string) => {
    /* To upgrade if a new image element is added */
    // Based on field name find if image is inside
    const isImage = [
      "structure_logo",
      "top_cover_image",
      "bottom_cover_image",
    ].includes(fieldName);

    // Init new form data
    let formData = new FormData();

    // If is image, get the element from the image src array with the field name and append it to the form data
    if (isImage) {
      formData.append(
        fieldName,
        imageSrc.filter((image) => image.index == fieldName)[0].file
      );
    } else {
      // Else stringify the element and append it
      formData.append(
        "formData",
        JSON.stringify({
          [fieldName]: configData[fieldName as keyof ConfigData],
        })
      );
    }

    // API call
    try {
      const response = await fetch(
        `${process.env.NEXT_API_DOMAIN}api/config/global/update`,
        {
          headers: getHeader(user, true),
          method: "POST",
          body: formData,
        }
      );
      const data = await response.json();

      // Function to check error
      const containAnyError = checkErrorAfterFetch(response, data);
      if (!containAnyError) {
        return false;
      }
      return data.content;
    } catch (err) {
      toast.error("Une erreur est survenue");
      throw new Error("Une erreur est survenue");
    }
  };

  // Show editable input
  const renderEditableInput = (
    fieldName: string,
    label: string,
    value: string | null
  ) => {
    const isActiveInput = activeInput === fieldName;

    // If is not editable disable the interaction part
    if (!isEditable) {
      return (
        <span
          className={`${!value ? "text-gray-400 italic" : "text-gray-900"}`}
        >
          {value || "Pas de valeur spécifié"}
        </span>
      );
    }

    if (isActiveInput) {
      return (
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">{label}</label>
          <div className="flex flex-row relative">
            <input
              onKeyDown={(e) => {
                // Interaction with keyboard
                if (e.code === "Enter") {
                  fetchUpdate(fieldName);
                } else if (e.code === "Escape") {
                  setActiveInput(null);
                }
              }}
              onChange={handleChange}
              className="w-full pl-2 bg-uimm-grey-3 border rounded-md focus:outline-none border-uimm-gray-1"
              name={fieldName}
              value={value || ""}
            />
            <button
              onClick={() => fetchUpdate(fieldName)}
              className="absolute right-7 top-0 flex items-center hover:bg-uimm-blue-3 bg-uimm-blue-1 p-1.5"
            >
              <ValideIcon className="w-4 h-4 text-white" />
            </button>
            <button
              onClick={() => setActiveInput(null)}
              className="absolute right-0 top-0 flex items-center bg-uimm-gray-2 hover:bg-uimm-blue-3 p-1.5"
            >
              <MdClose className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">{label}</label>
        <div
          onClick={() => setActiveInput(fieldName)}
          className="group relative cursor-pointer px-2 py-1 min-h-[40px] flex items-center border border-gray-200 rounded-md hover:border-gray-300 bg-white"
        >
          <span
            className={`${!value ? "text-gray-400 italic" : "text-gray-900"}`}
          >
            {value || "Cliquez pour ajouter..."}
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full mx-auto p-6 mb-12 bg-white rounded-lg shadow-sm border">
      {/* Header */}

      {/* Grid Layout */}
      <div className="grid  gap-6">
        {/* Structure Name */}
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Informations générales
          </h3>
          {renderEditableInput(
            "structure_name",
            "Nom de la structure",
            configData.structure_name
          )}
        </div>

        {/* Images Section */}
        <div className="grid gap-6 grid-col-1 xl:grid-cols-3 bg-white p-4 rounded-lg border border-gray-200">
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Logo de la structure
            </h3>
            <div className="space-y-2 ">
              <label className="text-sm font-medium text-gray-700">Logo</label>
              <ImageModal
                imageSrc={configData.structure_logo || undefined}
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
                  className={`p-3 block ml-auto bg-uimm-blue-1 w-32 j md:w-40  text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30 cursor-pointer ${
                    !imageAsChange.structure_logo
                      ? "opacity-50 !cursor-default hover:shadow-none hover:bg-uimm-blue-1"
                      : ""
                  }`}
                  disabled={!imageAsChange.structure_logo}
                >
                  Sauvegarder
                </button>
              ) : null}
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Image de couverture (haut)
            </h3>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Image de couverture
              </label>
              <ImageModal
                imageSrc={configData.top_cover_image || undefined}
                handleImageChange={handleImageChange}
                label="Image de couverture"
                type="classic"
                handleRemoveImage={handleRemoveImage}
                pageIndex={3}
                imageIndex={0}
                handleResize={() => console.log("resize")}
                isEditable={isEditable}
                typeOfPage="Free page 1"
                disableCustomSize={true}
              />
              {isEditable ? (
                <button
                  type="button"
                  onClick={() => fetchUpdate("top_cover_image")}
                  className={`p-3 block ml-auto bg-uimm-blue-1 w-32 j md:w-40  text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30 cursor-pointer ${
                    !imageAsChange.top_cover_image
                      ? "opacity-50 !cursor-default hover:shadow-none hover:bg-uimm-blue-1"
                      : ""
                  }`}
                  disabled={!imageAsChange.top_cover_image}
                >
                  Sauvegarder
                </button>
              ) : null}
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Image de couverture (bas)
            </h3>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Image de couverture
              </label>
              <ImageModal
                imageSrc={configData.bottom_cover_image || undefined}
                handleImageChange={handleImageChange}
                label="Image de couverture"
                type="classic"
                handleRemoveImage={handleRemoveImage}
                pageIndex={4}
                imageIndex={0}
                handleResize={() => console.log("resize")}
                isEditable={isEditable}
                typeOfPage="Free page 1"
                disableCustomSize={true}
              />
              {isEditable ? (
                <button
                  type="button"
                  onClick={() => fetchUpdate("bottom_cover_image")}
                  className={`p-3 block ml-auto bg-uimm-blue-1 w-32 j md:w-40  text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30 cursor-pointer ${
                    !imageAsChange.bottom_cover_image
                      ? "opacity-50 !cursor-default hover:shadow-none hover:bg-uimm-blue-1"
                      : ""
                  }`}
                  disabled={!imageAsChange.bottom_cover_image}
                >
                  Sauvegarder
                </button>
              ) : null}
            </div>
          </div>
        </div>

        {/* Email Configuration */}
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Email administration
          </h3>
          {renderEditableInput(
            "administration_department_mail",
            "Email administration",
            configData.administration_department_mail
          )}
        </div>

        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Email ingénierie
          </h3>
          {renderEditableInput(
            "educational_engineering_mail",
            "Email ingénierie pédagogique",
            configData.educational_engineering_mail
          )}
        </div>

        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Email planification
          </h3>
          {renderEditableInput(
            "planing_department_mail",
            "Email planification",
            configData.planing_department_mail
          )}
        </div>

        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Email commercial
          </h3>
          {renderEditableInput(
            "sales_management_mail",
            "Email gestion commerciale",
            configData.sales_management_mail
          )}
        </div>

        {/* Footer Configuration */}
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Pied de page - Ligne 1
          </h3>
          {renderEditableInput(
            "footer_line_1",
            "Ligne 1",
            configData.footer_line_1
          )}
        </div>

        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Pied de page - Ligne 2
          </h3>
          {renderEditableInput(
            "footer_line_2",
            "Ligne 2",
            configData.footer_line_2
          )}
        </div>

        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Pied de page - Ligne 3
          </h3>
          {renderEditableInput(
            "footer_line_3",
            "Ligne 3",
            configData.footer_line_3
          )}
        </div>

        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Pied de page - Ligne 4
          </h3>
          {renderEditableInput(
            "footer_line_4",
            "Ligne 4",
            configData.footer_line_4
          )}
        </div>

        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Pied de page - Ligne 5
          </h3>
          {renderEditableInput(
            "footer_line_5",
            "Ligne 5",
            configData.footer_line_5
          )}
        </div>
      </div>
    </div>
  );
}
