import { Dispatch, SetStateAction, useState } from "react";
import { MdClose } from "react-icons/md";
import InputModal from "../(dashboard)/Modal/inputType/InputModal";

import { CustomSimpleLoader } from "../(dashboard)/Modal/Create/Loader/CustomSimpleLoader";
import { fetchCreateElementsConfig } from "./FetchFunctionsConfiguration";
import { User } from "next-auth";
import { Tab } from "./TableConfiguration";
import SelectModal from "../(dashboard)/Modal/inputType/selectModal";
import MultiCheck from "../(dashboard)/Modal/inputType/MultiCheck";
import ImageModal from "../(dashboard)/Modal/inputType/ImageModal";

// Build form data based on the columns
const buildFormData = (
  columns: {
    name: string;
    translated: string;
    type: string;
    create_input: string;
    show_on_edit: true;
    modal_label?: string;
    selected?: (
      | { id: number; name: string }
      | { name: string; value: string }
    )[];
  }[]
) => {
  // Filter the column that are not shown on edit
  const filterColumns = columns.filter((column, index: number) => {
    return column.show_on_edit;
  });

  // Use the reduce function to create a form data based on the element config
  return filterColumns.reduce(
    (acc, element) => ({
      ...acc,
      [element.name]: {
        name: element.name ?? "",
        translated:
          element.modal_label !== undefined
            ? element.modal_label
            : element.translated,
        type: element.create_input ?? "",
        selected: element.selected ?? [],
        value: "",
      },
    }),
    {}
  );
};

const CreateConfigElementModal = ({
  isOpen,
  setIsOpen,
  elementConfig,
  user,
  handleAdd,
}: {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  elementConfig: Tab;
  user: User;
  handleAdd: (item: any) => void;
}) => {
  // Extract values form elementConfig
  const { name, modal_name, columns, route_create } = elementConfig;

  // Define form data and modal adding
  const [formData, setFormData] = useState<{
    [key: string]: {
      name: string;
      translated: string;
      type: string;
      selected?: (
        | { id: number; name: string }
        | { name: string; value: string }
      )[];
      value: string;
    };
  }>(buildFormData(columns as any));
  const [modalAddingLoading, setModalAddingLoading] = useState<boolean>(false);

  // Function to handle change in formData
  const handleChange = (key: string, value: string) => {
    setFormData((prev: any) => ({
      ...prev,
      [key]: { ...formData[key], value: value },
    }));
  };

  // Submit the form
  const handleSubmit = async (e: React.FormEvent) => {
    // Active loading
    setModalAddingLoading(true);

    // Define the construct object
    const constructedObject: { [key: string]: string } = {};

    // Foreach element
    Object.values(formData).map((object, index) => {
      constructedObject[object.name as string] = object.value;
    });

    // Use custom function to handle the add
    const createdItem = await fetchCreateElementsConfig(
      constructedObject as unknown as {
        [key: string]: {
          name: string;
          translated: string;
          type: string;
          selected?:
            | ({ id: number; name: string } | { name: string; value: string })[]
            | undefined;
          value: string;
        };
      },
      route_create,
      user
    );
    // If created item is different de false add the item
    if (createdItem !== false) {
      // Function that add new element to the state
      handleAdd(createdItem);
    }
    // Close the modal
    setIsOpen(false);
  };

  return (
    <div
      className={` min-h-[calc(100vh+5rem)] h-full  w-screen  overflow-y-auto fixed items-center z-20  -top-8 left-0 justify-center bg-uimm-gray-1/70 ${
        isOpen ? "flex" : "hidden"
      }`}
    >
      <div
        className={`min-h-full translate-x-2 grid place-items-center !overflow-auto h-full py-16 w-full relative z-50`}
      >
        <div
          className={` grid  bg-uimm-white h-auto w-full lg:w-[80%] max-w-3xl mx-auto rounded-md  p-4 `}
        >
          <form
            method="POST"
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit(e);
            }}
            className="grid bg-uimm-white p-4  rounded-md"
          >
            <div className="flex flex-row items-center justify-between w-full">
              <h2 className="text-lg font-semibold">Créer un {modal_name}</h2>
              <button type="button" onClick={() => setIsOpen(false)}>
                <MdClose className="w-5 h-5" />
              </button>
            </div>

            <div className="grid gap-2 mt-2 2xl:gap-2 w-full">
              {/* Map on each element of formData and show the type of input based on the element */}
              {Object.keys(formData).map((keyName, index) => {
                // Get the field definition
                const fieldDef = formData[keyName];
                if (!fieldDef) {
                  return;
                }
                if (fieldDef.type == "select") {
                  // JSON format of selected {id: fakeId, name: value}
                  return (
                    <SelectModal
                      key={keyName}
                      data={fieldDef.value}
                      name={fieldDef.name}
                      handleChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        handleChange(keyName, e.target.value)
                      }
                      placeholder=""
                      label={
                        fieldDef.translated.charAt(0).toUpperCase() +
                        fieldDef.translated.slice(1)
                      }
                      options={
                        fieldDef.selected as { id: number; name: string }[]
                      }
                      showRequired={false}
                      required={false}
                      isEditable={true}
                      multiSelect={false}
                      request={false}
                    />
                  );
                } else if (fieldDef.type == "boolean") {
                  // JSON format of selected {name: label, value: value}
                  return (
                    <MultiCheck
                      key={keyName}
                      name={fieldDef.name}
                      data={fieldDef.value}
                      optionsArray={
                        fieldDef.selected as { name: string; value: string }[]
                      }
                      showRequired={true}
                      required={false}
                      label={fieldDef.translated}
                      handleChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        handleChange(keyName, e.target.value)
                      }
                      isEditable={true}
                    />
                  );
                } else if (fieldDef.type == "image") {
                  return;
                } else {
                  return (
                    <InputModal
                      key={keyName}
                      showValue={true}
                      name={fieldDef.name}
                      value={fieldDef.value}
                      formData={formData}
                      required={true}
                      label={
                        fieldDef.translated.charAt(0).toUpperCase() +
                        fieldDef.translated.slice(1)
                      }
                      handleChange={(e) =>
                        handleChange(keyName, e.target.value)
                      }
                      type={fieldDef.type || "text"}
                      isEditable={true}
                    />
                  );
                }
                return null;
              })}
            </div>
            <button
              type="submit"
              className={`p-3 ${
                modalAddingLoading ? "cursor-default" : "cursor-pointer "
              } bg-uimm-blue-1 w-auto mt-4 px-4 mx-auto text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30`}
              disabled={modalAddingLoading}
            >
              {modalAddingLoading ? (
                <p className="flex items-center gap-2 justify-center -ml-2">
                  <CustomSimpleLoader className="fill-uimm-white !text-uimm-gray-1 !w-6 !h-6" />
                  Ajout en cours..
                </p>
              ) : (
                <p>Créer le {modal_name}</p>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateConfigElementModal;
