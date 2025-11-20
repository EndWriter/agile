import { renderInfoIcon } from "@/components/(dashboardEditor)/MultipleEditorDisplayer";
import { HelpIcon } from "../../../../../public/icons/HelpIcon";
import { useEffect, useRef, useState } from "react";
import CustomEditor from "@/utils/editor/page/ckeditor";

export default function TextareaModal({
  label,
  required,
  name,
  value,
  handleChange,
  formData,
  type,
  limit,
  isEditable,
  tooltip,
  placeholder,
  setBlockRequest,
}: {
  label: string;
  required: boolean;
  name: string;
  value?: string;
  handleChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  formData: any;
  type: string | undefined;
  limit?: number;
  isEditable: boolean;
  tooltip?: string;
  placeholder?: string;
  setBlockRequest?: boolean;
}) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const [htmlTagCount, setHtmlTagCount] = useState<number>(0);

  useEffect(() => {
    let count = 0;
    const htmlTags =
      value !== undefined && value !== null
        ? value
            .toString()
            .match(
              /&[a-zA-Z]+;|<\/?[\w\-]+(?:\s+[\w\-]+(?:=(?:"[^"]*"|'[^']*'|[^\s'">=]+))?)*\s*\/?>/g
            )
        : "";
    htmlTags !== null && htmlTags?.length > 0
      ? (htmlTags as string[]).map((tag: string) => {
          count += tag.length;
        })
      : 0;
    setHtmlTagCount(count);
  }, [value]);
  // Fonction pour ajuster automatiquement la hauteur
  const autoResize = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"; // Réinitialise la hauteur
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`; // Ajuste la hauteur en fonction du contenu
    }
  };

  useEffect(() => {
    autoResize();
  }, [value]);
  return (
    <div className="mb-2 relative w-full">
      <div className="flex flex-row justify-between">
        <div className="flex flex-row justify-between">
          {label !== undefined ? (
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              {label}{" "}
              {required && isEditable && (
                <span className="text-uimm-red ml-2">*</span>
              )}
              {tooltip !== undefined && tooltip !== "" ? (
                <div className="group relative">
                  <p className="group-hover:block !z-[999] text-black absolute hidden  border-2 w-80 border-uimm-gray-1 px-4 py-1 -left-[200%] font-semibold  bg-white rounded-md bottom-full">
                    {tooltip}
                  </p>
                  <HelpIcon className="w-4 h-4 ml-2 text-uimm-gray-2" />
                </div>
              ) : null}
            </label>
          ) : null}
        </div>
        {isEditable ? (
          (limit &&
            formData[name] !== undefined &&
            formData[name].length > 0) ||
          (value !== undefined &&
            value !== null &&
            value.length > 0 &&
            limit) ? (
            <p
              className={` font-medium z-5 text-sm pr-2 ${
                value !== undefined && 400 - value.length < 0
                  ? "text-red-500 !opacity-100"
                  : "!opacity-70 "
              }`}
            >
              {formData[name] !== undefined
                ? formData[name].length
                : value !== undefined
                ? value.length
                : 0}{" "}
              / {limit}
            </p>
          ) : null
        ) : null}
      </div>
      {isEditable && setBlockRequest ? (
        <div></div>
      ) : isEditable && !setBlockRequest ? (
        <textarea
          name={name}
          value={value}
          maxLength={limit || 500000}
          onChange={(e) => {
            handleChange(e); // Appelle la fonction de changement
            autoResize(); // Ajuste la hauteur dynamiquement
          }}
          className={`mt-1 placeholder:font-normal placeholder:text-uimm-gray-2 w-full p-2 h-12 bg-uimm-grey-3 border text-uimm-gray-1 font-medium rounded-md focus:outline-none ${
            value !== undefined && value !== null && typeof value == "string"
              ? value.trim() !== ""
                ? "border-uimm-gray-1"
                : "border"
              : null
          } `}
          style={{
            minHeight: typeof value == "string" ? value.length / 4 : 7 + "px",
          }}
          required={required}
          placeholder={placeholder || "..."}
        ></textarea>
      ) : (
        <p
          className={`mt-1 w-full p-2 bg-uimm-grey-3  text-uimm-gray-1 font-medium rounded-md focus:outline-none `}
        >
          {value}
        </p>
      )}
    </div>
  );
}
