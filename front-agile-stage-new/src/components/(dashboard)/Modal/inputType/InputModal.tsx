import { renderInfoIcon } from "@/components/(dashboardEditor)/MultipleEditorDisplayer";
import { HelpIcon } from "../../../../../public/icons/HelpIcon";
import { ChangeEvent, MouseEvent, useRef, useState } from "react";
import Tooltip from "@/utils/tooltip/tooltip";

export default function InputModal({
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
  disabled,
  showValue,
  user,
  isProductTitle = false,
  step,
  showRequired,
  textTooltip,
}: {
  label?: string;
  required: boolean;
  name: string;
  value: string | number | undefined;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  formData: any;
  type: string | undefined;
  limit?: number;
  isEditable: boolean;
  tooltip?: string;
  placeholder?: string;
  disabled?: boolean;
  showValue?: boolean;
  user?: any;
  isProductTitle?: boolean;
  step?: number | string;
  showRequired?: boolean;
  textTooltip?: string;
}) {
  const stopPropagation = (e: MouseEvent<HTMLInputElement>) => {
    e.stopPropagation();
  };
  const [query, setQuery] = useState(value);
  const [suggestions, setSuggestions] = useState([]);
  const [isInputActive, setIsInputActive] = useState(false);
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);
  const handleInputSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);

    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    // debounceTimer.current = setTimeout(() => {
    //   handleInputChange(value);
    // }, 500);
  };

  // const handleInputChange = async (value: string) => {
  //   if (value.length > 2 && isProductTitle) {
  //     try {
  //       const response = await fetch(
  //         process.env.NEXT_API_DOMAIN + "api/search/products/0",
  //         {
  //           headers: {
  //             Authorization: `Bearer ${user ? user.token : ""}`,
  //           },
  //           method: "PUT",
  //           body: JSON.stringify({ filter: value }),
  //         }
  //       );
  //       const data = await response.json();

  //       const filteredSuggestions = data?.content.filter((product: any) =>
  //         product.title.toLowerCase().startsWith(value.toLowerCase())
  //       );

  //       setSuggestions(filteredSuggestions || []);
  //     } catch (error) {
  //       console.error("Erreur lors de la récupération des produits :", error);
  //     }
  //   } else {
  //     setSuggestions([]);
  //   }
  // };

  const titles = suggestions.map((product: any) => product.title);
  return (
    <div className={`${label === undefined ? "" : "mb-2"} relative w-full`}>
      <div className="flex flex-row justify-between">
        {label !== undefined ? (
          textTooltip !== undefined ? (
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              {label}{" "}
              {(required || showRequired) && isEditable && (
                <span className="text-uimm-red ml-2">*</span>
              )}
              {tooltip !== undefined && tooltip !== "" ? (
                <div className="group/input relative">
                  <p className="group-hover/input:block !z-[999] text-uimm-gray-1 absolute hidden  border-2 w-80 border-uimm-gray-1 px-4 py-1 -left-[200%] font-semibold  bg-white rounded-md bottom-full">
                    {tooltip}
                  </p>
                  <HelpIcon className="w-4 h-4 ml-2 text-uimm-gray-2" />
                </div>
              ) : null}
              <Tooltip text={textTooltip}>
                <HelpIcon className="w-4 h-4 ml-2 text-uimm-gray-2" />
              </Tooltip>
            </label>
          ) : (
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              {label}{" "}
              {(required || showRequired) && isEditable && (
                <span className="text-uimm-red ml-2">*</span>
              )}
              {tooltip !== undefined && tooltip !== "" ? (
                <div className="group/input relative">
                  <p className="group-hover/input:block !z-[999] text-uimm-gray-1 absolute hidden  border-2 w-80 border-uimm-gray-1 px-4 py-1 -left-[200%] font-semibold  bg-white rounded-md bottom-full">
                    {tooltip}
                  </p>
                  <HelpIcon className="w-4 h-4 ml-2 text-uimm-gray-2" />
                </div>
              ) : null}
            </label>
          )
        ) : null}
        {/* {(limit !== undefined && formData[name] !== undefined) ||
        (limit !== undefined &&
          value !== undefined &&
          typeof value == "string" &&
          value.length > 0) ? (
          <p
            className={` font-medium text-sm pr-2 ${
              formData[name] !== undefined
                ? limit - formData[name].length < 2
                : typeof value == "string" && limit - value.length < 2
                ? "text-red-500 !opacity-100"
                : "!opacity-70 "
            }`}
          >
            {formData[name] !== undefined
              ? formData[name].length
              : typeof value == "string"
              ? value.length
              : "erreur"}{" "}
            / {limit}
          </p>
        ) : null} */}
      </div>
      {isEditable && showValue && !isProductTitle ? (
        <div className="relative group/input" aria-disabled="true">
          <input
            type={type ? type : "text"}
            name={name}
            value={value}
            onChange={handleChange}
            className={`${
              label == undefined ? "mt-0 px-1 w-20" : "mt-1 p-1 w-full"
            }    bg-uimm-grey-3 border rounded-md focus:outline-none ${
              // (formData[name] !== undefined && formData[name].trim() !== "") ||
              value !== undefined &&
              typeof value == "string" &&
              value.trim() !== ""
                ? "border-uimm-gray-1"
                : "border"
            }`}
            required={required}
            onClick={(e) => stopPropagation(e)}
            maxLength={limit || 500000}
            placeholder={placeholder || "Saisissez un " + label?.toLowerCase()}
            disabled={disabled}
            min={0}
            max={500000}
            step={step}
          />
          {label == undefined ? (
            <p className="group-hover/input:block !z-[999] text-uimm-gray-1 absolute hidden  border-2 w-80 border-uimm-gray-1 px-4 py-1 right-0 font-semibold  bg-white rounded-md bottom-full">
              {tooltip}
            </p>
          ) : null}
        </div>
      ) : isEditable && !showValue && !isProductTitle ? (
        <div className="relative group/input" aria-disabled="true">
          <input
            type={type ? type : "text"}
            name={name}
            value={type == "number" ? Number.parseFloat(value as any) : value}
            onChange={handleChange}
            className={`${
              label == undefined ? "mt-0 px-1 w-20" : "mt-1 p-1 w-full"
            }    bg-uimm-grey-3 border rounded-md focus:outline-none ${
              // (formData[name] !== undefined && formData[name].trim() !== "") ||
              value !== undefined &&
              typeof value == "string" &&
              value.trim() !== ""
                ? "border-uimm-gray-1"
                : "border"
            }`}
            required={required}
            onClick={(e) => stopPropagation(e)}
            maxLength={limit || 500000}
            placeholder={placeholder}
            disabled={disabled}
            step={step || 1}
            min={0}
            max={500000}
          />
          {label == undefined ? (
            <p className="group-hover/input:block !z-[999] text-uimm-gray-1 absolute hidden  border-2 w-80 border-uimm-gray-1 px-4 py-1 right-0 font-semibold  bg-white rounded-md bottom-full">
              {tooltip}
            </p>
          ) : null}
        </div>
      ) : isEditable && !showValue && isProductTitle ? (
        <div className="relative">
          <input
            type="text"
            name={name}
            value={query}
            onChange={(e) => {
              handleChange(e), handleInputSearchChange(e);
            }}
            onFocus={() => setIsInputActive(true)}
            onBlur={() => setIsInputActive(false)}
            className="mt-1 p-1 w-full bg-uimm-grey-3 border rounded-md focus:outline-none"
            maxLength={limit || 500000}
            placeholder={placeholder}
            disabled={disabled}
            autoComplete="off"
          />
          {isInputActive && titles.length > 0 && (
            <div className="absolute w-full max-h-40 overflow-auto bg-white border border-gray-400 rounded-md mt-2 z-50 p-2">
              <ul>
                {titles.map((title: string, index: number) => (
                  <li className="mb-1" key={index}>
                    {title}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ) : (
        <p className=" w-full  bg-uimm-grey-3  rounded-md focus:outline-none text-uimm-gray-1">
          {value || formData[name] || "Pas de données"}
        </p>
      )}
    </div>
  );
}
