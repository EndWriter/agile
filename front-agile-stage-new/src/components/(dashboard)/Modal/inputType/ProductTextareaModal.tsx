"use client";
import { HelpIcon } from "../../../../../public/icons/HelpIcon";
import CustomEditor from "@/utils/editor/page/ckeditor";

import { Dispatch, SetStateAction, useEffect, useState } from "react";

export default function ProductTextareaModal({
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
  handleChange: any;
  formData: any;
  type: string | undefined;
  limit?: number;
  isEditable: boolean;
  tooltip?: string | null;
  placeholder?: string;
  setBlockRequest: Dispatch<SetStateAction<boolean>>;
}) {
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

  return (
    <div className="mb-2 relative w-full">
      <div className="flex flex-row justify-between">
        <div className="flex flex-row justify-between">
          {label !== undefined ? (
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              {label}{" "}
              {required && <span className="text-uimm-red ml-2">*</span>}
              {tooltip !== undefined && tooltip !== null && tooltip !== "" ? (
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
              className={` font-medium text-sm translate-y-7 z-30 pr-2 ${
                formData[name] !== undefined
                  ? limit - formData[name].length + htmlTagCount < 0
                  : value !== undefined &&
                    limit - value.length + htmlTagCount < 0
                  ? "text-red-500 !opacity-100"
                  : "!opacity-70 "
              }`}
            >
              {value !== undefined ? value.length - htmlTagCount : 0} / {limit}
            </p>
          ) : null
        ) : null}
      </div>
      {isEditable ? (
        <CustomEditor
          label={label}
          name={name}
          value={value}
          maxLength={limit || 500000}
          handleChange={handleChange}
          required={required}
          placeholder={placeholder || "..."}
          htmlTagCount={htmlTagCount}
          setBlockRequest={setBlockRequest}
        />
      ) : (
        <p
          dangerouslySetInnerHTML={{ __html: value || "Pas de données" }}
          className={`mt-1 w-full p-2 bg-uimm-grey-3  text-uimm-gray-1 font-medium rounded-md focus:outline-none `}
        ></p>
      )}
    </div>
  );
}
