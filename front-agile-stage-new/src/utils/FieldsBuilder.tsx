import InputModal from "@/components/(dashboard)/Modal/inputType/InputModal";
import MultiCheck from "@/components/(dashboard)/Modal/inputType/MultiCheck";
import SelectModal from "@/components/(dashboard)/Modal/inputType/selectModal";
import ProductTextareaModal from "@/components/(dashboard)/Modal/inputType/ProductTextareaModal";
import {
  ChangeEventHandler,
  Dispatch,
  SetStateAction,
  useEffect,
  useState,
} from "react";
import TextareaModal from "@/components/(dashboard)/Modal/inputType/TextareaModal";
import qualificationData from "@/lib/qualification_level.json";
import CustomEditor from "./editor/page/ckeditor";
import { HelpIcon } from "../../public/icons/HelpIcon";

export const FieldsBuilder = ({
  field,
  type,
  index,
  handleChange,
  isEditable,
  setBlockRequest,
}: {
  field: {
    id: number;
    title: string;
    content: string | number;
    displayed_title: string;
    input_type: string;
    default_content: string;
    max_length: number | null;
    tooltip?: string | null;
    name: string;
  };
  type: string;
  index: number;
  handleChange: ChangeEventHandler<
    HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
  >;
  isEditable: boolean;
  setBlockRequest?: Dispatch<SetStateAction<boolean>>;
}) => {
  const [htmlTagCount, setHtmlTagCount] = useState<number>(0);
  useEffect(() => {
    let count = 0;
    const htmlTags =
      field.content !== undefined && field.content !== null
        ? field.content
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
  }, [field.content]);

  function stripHtml(html: string) {
    return html.replace(/<[^>]*>/g, "");
  }

  let typeConstraint = field.input_type;
  let limitConstraints = field.max_length;
  let requiredConstraints = false;
  let placeholderConstraints = stripHtml(field.default_content ?? "");
  if (
    field.name == "sites" &&
    field.content !== undefined &&
    field.content !== null &&
    (field.content as any).length > 0 &&
    (field.content as any)[0].name == undefined
  ) {
    let counter = 0;

    let newContent: { id: number; name: string }[] = [];
    if (
      field.content !== undefined &&
      field.content !== null &&
      Array.isArray(field.content) &&
      field.content.length > 0
    ) {
      field.content = (field.content as any).map(
        (content: string, index: number) => {
          newContent.push({ id: index, name: content });
        }
      );
    }
    field.content = newContent as any;
    counter++;
  }
  if (
    field.name == "admin_sites" &&
    field.content !== undefined &&
    field.content !== null &&
    Array.isArray(field.content)
  ) {
    field.content = (field.content as any)[0];
  }
  if (field.name == "qualification_level" && field.content == null) {
    field.content = qualificationData as any;
  }
  if (type == "module" && field.name == "program") {
    field.title = "Programme de la formation";
    limitConstraints = null;
  }
  if (type == "module" && field.name == "program_resume") {
    limitConstraints = 400;
  }
  if (type == "produit" && field.name == "program") {
    limitConstraints = 400;
  }
  if (type == "produit" && field.name == "long_program") {
    limitConstraints = null;
  }
  if (field.name == "funders" && typeof field.content == "string") {
    try {
      const parsedContent = JSON.parse(field.content);
      // Optionally check if parsedContent is an object or array
      if (typeof parsedContent === "object" && parsedContent !== null) {
        field.content = parsedContent;
      } else {
        console.error(
          "Parsed content is not a valid JSON object or array:",
          field.content
        );
      }
    } catch (error) {
      console.error("Invalid JSON string:", field.content, error);
    }
  }
  if (typeConstraint === "textarea") {
    return true ? (
      <ProductTextareaModal
        key={field.id}
        name={field.name ?? ""}
        value={
          field.content !== undefined &&
          field.content !== null &&
          field.content !== ""
            ? (field.content as string)
            : ""
        }
        formData={{}}
        required={requiredConstraints}
        label={field.displayed_title ?? ""}
        handleChange={handleChange}
        type={typeConstraint !== null ? typeConstraint : "text"}
        isEditable={isEditable}
        limit={
          limitConstraints !== undefined
            ? (limitConstraints as unknown as number)
            : undefined
        }
        placeholder={"..."}
        setBlockRequest={
          setBlockRequest !== undefined ? setBlockRequest : ("" as any)
        }
        tooltip={field.tooltip !== undefined ? field.tooltip : null}
      />
    ) : (
      <div>
        <div className="flex flex-row justify-between">
          {field.title !== undefined ? (
            <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
              {field.title}{" "}
              {requiredConstraints && isEditable && (
                <span className="text-uimm-red ml-2">*</span>
              )}
            </label>
          ) : null}
        </div>
        {isEditable ? (
          <CustomEditor
            label={field.title}
            name={field.displayed_title ?? ""}
            value={field.content as string}
            maxLength={limitConstraints || 500000}
            handleChange={handleChange}
            required={requiredConstraints}
            placeholder={
              placeholderConstraints !== undefined
                ? placeholderConstraints
                : "..."
            }
            htmlTagCount={htmlTagCount}
            setBlockRequest={setBlockRequest}
          />
        ) : (
          <p>{field.content}</p>
        )}
      </div>
    );
  }
  if (typeConstraint === "checkbox") {
    <MultiCheck
      key={field.id}
      name={field.displayed_title ?? ""}
      data={field.content as string}
      optionsArray={[
        { name: "Standard", value: "standard" },
        { name: "Sur mesure", value: "custom" },
      ]}
      required={requiredConstraints}
      label={field.title}
      handleChange={handleChange}
      isEditable={isEditable}
      // tooltip={tooltipConstraints}
    />;
  }

  if (typeConstraint === "select") {
    return (
      <SelectModal
        key={field.id}
        name={field.displayed_title ?? ""}
        options={
          field.name === "sites" || field.name === "funders"
            ? (field.content as any)
            : field.name == "qualification_level"
            ? qualificationData
            : field.name == "product_contacts"
            ? [
                { id: 1, name: "alternance@formation-industries-ca.fr" },
                { id: 2, name: "fc@formation-industries-ca.fr" },
              ]
            : [{ id: 0, name: field.content }]
        }
        data={field.content}
        required={requiredConstraints}
        label={field.title}
        handleChange={handleChange}
        isEditable={isEditable}
        placeholder={
          field.default_content !== undefined ? field.default_content : "..."
        }
        multiSelect={
          field.name === "sites" || field.name === "funders" ? true : false
        }
        request={
          isEditable !== false
            ? field.name === "sites" ||
              field.name === "admin_sites" ||
              field.name === "funders" ||
              field.name === "contacts"
            : false
        }
        // tooltip={tooltipConstraints}
      />
    );
  }
  return (
    <InputModal
      key={field.id}
      name={field.displayed_title ?? ""}
      value={field.content}
      formData={{}}
      required={requiredConstraints}
      label={field.title}
      handleChange={handleChange}
      type={typeConstraint !== undefined ? typeConstraint : "text"}
      limit={
        limitConstraints !== undefined
          ? (limitConstraints as unknown as number)
          : undefined
      }
      isEditable={isEditable}
      placeholder={placeholderConstraints ? placeholderConstraints : "..."}
    />
  );
};
