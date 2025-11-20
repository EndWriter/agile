"use client";
import { fetchList } from "@/utils/fetch/fetchList";
import Multiselect from "multiselect-react-dropdown";
import { useEffect, useState } from "react";
import { CustomSimpleLoader } from "../Create/Loader/CustomSimpleLoader";
import { useSession } from "next-auth/react";
import { User } from "next-auth";
import { unescape } from "querystring";
import Tooltip from "@/utils/tooltip/tooltip";
import { HelpIcon } from "../../../../../public/icons/HelpIcon";

export default function SelectModal({
  handleChange,
  name,
  options,
  placeholder = "Choisir...",
  label,
  required,
  isEditable,
  multiSelect,
  data,
  request,
  showRequired,
  textTooltip,
}: {
  handleChange: Function;
  name: string;
  options: { id: number; name: string }[];
  placeholder: string;
  label: string;
  required: boolean;
  isEditable: boolean;
  multiSelect: boolean;
  data: any;
  request?: boolean;
  formData?: any;
  showRequired?: boolean;
  textTooltip?: string;
}) {
  const session = useSession();
  const user = session?.data?.user;
  const [optionsSelect, setOptionsSelect] = useState<
    { id: number; name: string }[]
  >(
    options !== undefined && options !== null && options.length > 0
      ? options
      : []
  );
  const [selectLoading, setSelectLoading] = useState<boolean>(true);
  const [selectedValues, setSelectedValues] = useState<any[]>(
    Array.isArray(data) ? data : data ? [data] : []
  );

  // Use effect to call the fetch and disable the loading
  useEffect(() => {
    if (isEditable) awaitFetchList(name);
    setSelectLoading(false);
  }, [isEditable]);

  // Fetch 
  const awaitFetchList = async (name: string) => {
    if (request) {
      const fetchData = await fetchList(
        name,
        process.env.NEXT_API_DOMAIN as string,
        user as User
      );
      setOptionsSelect(fetchData as any);
    }
    return options;
  };
  if (optionsSelect !== undefined && optionsSelect.length == 0 && isEditable) {
    return (
      <div className="mb-2">
        {textTooltip !== undefined ? (
          <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
            {label}
            {required || showRequired ? (
              <span className="text-uimm-red ml-2">*</span>
            ) : null}
            <Tooltip text={textTooltip}>
              <HelpIcon className="w-4 h-4 ml-2 text-uimm-gray-2" />
            </Tooltip>
          </label>
        ) : (
          <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
            {label}
            {required || showRequired ? (
              <span className="text-uimm-red ml-2">*</span>
            ) : null}
          </label>
        )}
        <select
          name={name}
          required={required}
          className={`mt-1 w-full p-1 bg-uimm-grey-3 border rounded-md focus:outline-none
            `}
          defaultValue={
            selectLoading
              ? ((
                  <CustomSimpleLoader className="w-6 h-6 fill-uimm-blue-1" />
                ) as any)
              : "Choisir"
          }
        ></select>
      </div>
    );
  }
  return (
    <div className="mb-2">
      {textTooltip !== undefined ? (
        <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
          {label}
          {required || showRequired ? (
            <span className="text-uimm-red ml-2">*</span>
          ) : null}
          <Tooltip text={textTooltip}>
            <HelpIcon className="w-4 h-4 ml-2 text-uimm-gray-2" />
          </Tooltip>
        </label>
      ) : (
        <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
          {label}
          {required || showRequired ? (
            <span className="text-uimm-red ml-2">*</span>
          ) : null}
        </label>
      )}
      {isEditable ? (
        multiSelect ? (
          <Multiselect
            className="mt-1 w-full -translate-x-1.5 p-1 z-10 bg-uimm-grey-3 border rounded-md focus:outline-none"
            options={
              optionsSelect !== undefined &&
              optionsSelect !== null &&
              Array.isArray(optionsSelect) &&
              optionsSelect.length > 0
                ? optionsSelect
                : [{ id: 0, name: "Chargement" }]
            }
            onSelect={(e) => {
              handleChange({ target: { name: name, value: e } });
            }}
            onRemove={(e) => handleChange({ target: { name: name, value: e } })}
            displayValue="name"
            placeholder={placeholder || "Choisir..."}
            selectedValues={selectedValues}
            loading={selectLoading}
            emptyRecordMsg="Aucun élément trouvé"
          />
        ) : (
          <select
            name={name}
            required={required}
            onChange={(e) => handleChange(e)}
            className={`mt-1 w-full p-1 bg-uimm-grey-3
              ${
                data !== undefined &&
                typeof data == "string" &&
                data.trim() !== ""
                  ? "border-uimm-gray-1"
                  : "border"
              }
              border rounded-md focus:outline-none
            `}
          >
            <option
              value=""
              selected={data !== undefined && data !== null ? false : true}
            >
              Choisir...
            </option>
            {optionsSelect !== undefined &&
            optionsSelect !== null &&
            Array.isArray(optionsSelect) &&
            optionsSelect.length > 0
              ? optionsSelect.map((option, index) => (
                  <option
                    key={index}
                    value={option.name}
                    selected={
                      data !== undefined &&
                      data !== null &&
                      typeof data === "string"
                        ? option.name === data || data.includes(option.name)
                        : data !== undefined &&
                          data !== null &&
                          typeof data === "number"
                        ? (option.name as any) === data
                        : false
                    }
                  >
                    {option.name}
                  </option>
                ))
              : null}{" "}
          </select>
          // <div className="flex flex-row justify-start space-x-6">
          //   {options.map((option) => {
          //     if (option.selected)
          //       return (
          //         <p className="mt-1  p-1 bg-uimm-grey-3  rounded-md focus:outline-none">
          //           {option.name}
          //         </p>
          //       );
          //   })}
          //   {options.some((option) => option.selected) ? null : (
          //     <p className="mt-1  p-1 bg-uimm-grey-3  rounded-md focus:outline-none">
          //       Aucun élément sélectionné
          //     </p>
          //   )}
          // </div>
        )
      ) : typeof data !== "string" &&
        data !== undefined &&
        data !== null &&
        data.length > 0 ? (
        (data as any).map((item: { name: string }, index: number) => (
          <p key={index}>{item.name}</p>
        ))
      ) : (
        <p className="text-uimm-gray-1">{data}</p>
      )}
      {/* <select
        name={name}
        value={formData["public"]}
        required={required}
        onChange={(e) => handleChange(e)}
        className={`mt-1 w-full p-1 bg-uimm-grey-3 border rounded-md focus:outline-none`}
        // multiple={multiple}
      >
        <option value="">{placeholder} </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.name}
          </option>
        ))}
      </select> */}
    </div>
  );
}
