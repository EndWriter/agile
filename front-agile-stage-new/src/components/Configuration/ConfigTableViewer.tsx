"use client";
import { useState } from "react";
import {
  admin_sites,
  certification_type,
  certifiers,
  clients,
  funders,
  mails,
  sites,
  subdomain,
} from "./ConfigType";
import { Params } from "../../../public/icons/Params";
import { ValideIcon } from "../../../public/icons/etat/ValideIcon";
import { MdClose } from "react-icons/md";
import IcomoonReact from "icomoon-react";
import iconSet from "@/../../public/fonts/selection.json";
import { Tab } from "./TableConfiguration";
import { SortIcon } from "../../../public/icons/SortIcon";
import ImageModal from "../(dashboard)/Modal/inputType/ImageModal";
import { toast } from "react-toastify";
import { ConfigData, RenderConfigCard } from "./RenderConfigCard";
import { User } from "next-auth";
import ChangeImageModal from "./inputElements/ChangeImageModal";

const ConfigTableViewer = ({
  data,
  handleChange,
  handleUpdate,
  handleDelete,
  elementConfig,
  user,
  isEditable,
}: {
  data: (
    | sites
    | admin_sites
    | funders
    | clients
    | certifiers
    | subdomain
    | certification_type
    | ConfigData
    | mails
  )[];
  handleChange: (e: any, id: number) => void;
  handleUpdate: (id: number, index: number) => void;
  handleDelete: (id: number, index: number) => void;
  elementConfig: Tab;
  user: User;
  isEditable: boolean;
}) => {
  // State to define active input based on object id and column name
  const [activeInput, setActiveInput] = useState<{
    objectId: number;
    colName: string;
    type: string;
  } | null>(null);

  // State to get the image modal open
  const [imageModalOpen, setImageModalOpen] = useState<{
    elementId: number | null;
    elementValue: string | null;
    elementName: string | null;
    isOpen: boolean;
  }>({ elementId: null, elementValue: null, elementName: null, isOpen: false });

  const activeColumns = elementConfig.columns.filter(
    (column) => column.show_on_visualisation
  );

  // Create dynamic grid template based on width_group
  const createGridTemplate = () => {
    return activeColumns
      .map((col) => (col.width_group === "large" ? "2fr" : "0.5fr"))
      .join(" ");
  };

  // Create the grid template
  const gridTemplateColumns = createGridTemplate();

  // Specific case for the global config element
  if (elementConfig.route_get == "config/global" && data !== undefined) {
    return (
      <RenderConfigCard
        data={data as unknown as ConfigData}
        user={user}
        isEditable={isEditable}
      />
    );
  }

  // Render input field component
  const renderInputField = (
    columnConfig: any,
    columnValue: any,
    item: any,
    rowIndex: number,
    isDesktop: boolean = false,
    colIndex?: number
  ) => {
    // Determine type of input
    const isBoolean = typeof columnValue === "boolean";
    const isImage = columnConfig.type == "image";
    // Find the designed input
    const isActiveInput =
      activeInput?.objectId === rowIndex &&
      activeInput.colName === columnConfig.name;

    // Specific case for the image that open a modal which show the image
    if (isImage) {
      return (
        <button
          type="button"
          onClick={() =>
            setImageModalOpen({
              elementId: item.id,
              elementValue: columnValue,
              elementName: columnConfig.name,
              isOpen: true,
            })
          }
          className={`px-3 py-0.5 mr-4 block ml-auto bg-uimm-blue-1 w-32 j md:w-40  text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30 cursor-pointer`}
        >
          Voir le logo
        </button>
      );
    }

    // Champ d'édition actif
    if (isActiveInput && isEditable) {
      return (
        <div className="flex flex-row relative">
          <input
            onKeyDown={(e) => {
              // Keyboard handle
              if (e.code === "Enter") {
                handleUpdate(item.id, rowIndex);
                setActiveInput(null);
              } else if (e.code === "Escape") {
                setActiveInput(null);
              }
            }}
            onChange={(e) => handleChange(e, rowIndex)}
            className="w-full pl-2 bg-uimm-grey-3 border rounded-md focus:outline-none border-uimm-gray-1"
            name={columnConfig.name}
            value={columnValue || ""}
          />
          <button
            onClick={() => {
              handleUpdate(item.id, rowIndex);
              setActiveInput(null);
            }}
            className="absolute right-7 top-0 flex items-center hover:bg-uimm-blue-3 bg-uimm-blue-1 p-1.5"
          >
            <ValideIcon className="w-4 h-4 text-white" />
          </button>
          <button
            onClick={() => setActiveInput(null)}
            className="absolute right-0 top-0 flex items-center bg-uimm-gray-2 hover:bg-uimm-gray-1 p-1.5"
          >
            <MdClose className="w-4 h-4 text-gray-600" />
          </button>
        </div>
      );
    }
    // Checkbox for booléens
    if (isBoolean) {
      const checkboxElement = (
        <input
          onChange={(e) => {
            // Disable edition if isEditable == false
            if (isEditable) {
              handleChange(
                {
                  target: {
                    name: e.target.name,
                    value: e.target.value == "false" ? false : true,
                  },
                },
                rowIndex
              );
              handleUpdate(item.id, rowIndex);
            } else {
              toast.info(
                "Vous n'avez pas les droits pour effectuer cette action"
              );
            }
          }}
          type="checkbox"
          name={columnConfig.name}
          className="rounded-checkbox mr-auto xl:ml-12 text-uimm-blue-1"
          value={columnValue ? "false" : "true"}
          checked={columnValue}
        />
      );

      // On desktop, center the checkbox
      if (isDesktop) {
        return <div className="flex justify-center">{checkboxElement}</div>;
      }
      return checkboxElement;
    }

    // Define the display value by applying a substring if the value is superior at 40 characters
    const displayValue =
      columnValue !== undefined &&
      typeof columnValue === "string" &&
      columnValue.length > 40
        ? columnValue.substring(0, 40) + "..."
        : columnValue;

    // Function to ctive the input if the element is editable
    const clickHandler = () => {
      if (isEditable) {
        setActiveInput({
          objectId: rowIndex,
          colName: columnConfig.name,
          type: columnConfig.type,
        });
      }
    };

    // On mobile div clickable
    if (!isDesktop) {
      return (
        <div onClick={clickHandler} className="cursor-pointer">
          {displayValue !== null && displayValue !== ""
            ? displayValue
            : "Pas de valeur"}
        </div>
      );
    }

    // On desktop, add tooltip
    return (
      <div
        onClick={clickHandler}
        className={`group relative  ${
          isEditable ? "cursor-pointer" : ""
        } px-2 py-1`}
      >
        {displayValue !== null && displayValue !== "" ? displayValue : "•"}

        {/* Tooltip */}
        {columnValue !== undefined &&
          typeof columnValue === "string" &&
          columnValue.length > 40 && (
            <div
              className={`
                group-hover:block hidden absolute z-50 bg-white border shadow-lg rounded-md px-2 py-1 text-sm max-w-xs
                ${
                  colIndex !== undefined && colIndex < 2
                    ? "top-full mt-2"
                    : "bottom-full mb-2"
                }
                left-0
              `}
              style={{
                whiteSpace: "normal",
                wordWrap: "break-word",
              }}
              dangerouslySetInnerHTML={{ __html: columnValue }}
            />
          )}
      </div>
    );
  };

  // Mobile Card Layout
  const renderMobileCard = (item: any, rowIndex: number) => (
    <div
      key={item.id || rowIndex}
      className="bg-uimm-white rounded-lg border border-gray-200 p-4 shadow-sm"
    >
      {/* Card Header with Icon */}
      <div className="flex items-center mb-3 pb-2 border-b border-gray-100">
        <IcomoonReact
          iconSet={iconSet}
          icon={elementConfig.icon}
          fillcolor="#424242"
          className="w-5 h-5 mr-2 flex-shrink-0"
        />
        <h3 className="font-medium text-gray-900 text-sm">
          {(item as any).name || `Item ${rowIndex + 1}`}
        </h3>
      </div>

      {/* Card Content */}
      <div className="space-y-3">
        {activeColumns.map((columnConfig, colIndex) => {
          const columnValue = (item as any)[columnConfig.name];
          const isBoolean = typeof columnValue === "boolean";

          return (
            <div key={colIndex} className="flex flex-col">
              <label className="text-xs font-medium text-gray-600 mb-1">
                {columnConfig.translated}
              </label>
              <div className={`${isBoolean ? "flex justify-start" : ""}`}>
                {renderInputField(
                  columnConfig,
                  columnValue,
                  item,
                  rowIndex,
                  false
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  // Desktop Row Layout
  const renderDesktopRow = (item: any, rowIndex: number) => (
    <div
      key={item.id || rowIndex}
      className="hover:bg-gray-100 bg-uimm-white rounded-md h-[70px] md:h-[52px] 2xl:h-[32px] flex flex-row gap-2 w-full"
    >
      <IcomoonReact
        iconSet={iconSet}
        icon={elementConfig.icon}
        fillcolor="#424242"
        className="my-auto ml-2 w-5 h-5 flex-shrink-0"
      />

      <div
        className="grid items-center gap-2 w-full"
        style={{ gridTemplateColumns }}
      >
        {activeColumns.map((columnConfig, colIndex) => {
          const columnValue = (item as any)[columnConfig.name];

          return (
            <div key={colIndex}>
              {renderInputField(
                columnConfig,
                columnValue,
                item,
                rowIndex,
                true,
                colIndex
              )}
            </div>
          );
        })}
      </div>
      {elementConfig.active_delete && isEditable ? (
        <button className="" onClick={() => handleDelete(item.id, rowIndex)}>
          <IcomoonReact
            iconSet={iconSet}
            icon={"delete-outline"}
            className="w-5 h-5 mr-2 hover:fill-red-600  my-auto flex-shrink-0"
          />
        </button>
      ) : null}
    </div>
  );

  return (
    <div className="w-full border-collapse !opacity-100 delay-1000 duration-300 pb-40">
      {imageModalOpen.isOpen ? (
        <ChangeImageModal
          modalData={imageModalOpen}
          setModalData={setImageModalOpen}
          user={user}
          isEditable={isEditable}
        />
      ) : null}
      {/* Desktop Header - Hidden on mobile */}
      <div
        className="hidden lg:grid justify-items-start gap-2"
        style={{ gridTemplateColumns }}
      >
        {activeColumns.map((column, index) => {
          const headerContent = (
            <div className="px-4 py-2 text-left" key={index}>
              {column.translated}
            </div>
          );
          // Handle sorting columns
          if (
            (column.name === "name" && elementConfig.name_sorting) ||
            (column.name === "updated_at" && elementConfig.updated_at_sorting)
          ) {
            return (
              <div
                key={index}
                className="flex flex-row items-center space-x-2 justify-self-start"
              >
                {headerContent}
                {/* <SortIcon className="w-3 h-3 lg:w-5 lg:h-5" /> */}
              </div>
            );
          }

          return headerContent;
        })}
      </div>

      {/* Mobile: Card Layout / Desktop: Grid Layout */}
      <div className="mt-4">
        {/* Mobile Cards */}
        <div className="lg:hidden space-y-4">
          {data !== undefined && data !== null && data.length > 0
            ? data.map((item, rowIndex) => renderMobileCard(item, rowIndex))
            : null}
        </div>

        {/* Desktop Rows */}
        <div className="hidden lg:grid gap-4">
          {data !== undefined && data !== null && data.length > 0
            ? data.map((item, rowIndex) => renderDesktopRow(item, rowIndex))
            : null}
        </div>
      </div>
    </div>
  );
};

export default ConfigTableViewer;
