import {
  BlocFormData,
  CertificationFormData,
  CompetenceFormData,
  ModuleFormData,
} from "@/components/(dashboard)/Modal/formsModal";
import { Dispatch, SetStateAction } from "react";

const handleChangeEditorPage = (
  event: React.ChangeEvent<
    HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
  >,
  tab: string,
  formData: any,
  setFormData: Dispatch<SetStateAction<any>>,
  id?: number
) => {
  // Extract name and value from the event target
  let { name, value } = event.target;
  // Check to avoid negative values
  if (
    !Number.isNaN(value) &&
    typeof Number.parseFloat(value) == "number" &&
    Number.parseFloat(value) < 0
  ) {
    return;
  }
  // Modify value toFixed 2 to avoid larger float
  // if (Number.isNaN(value) && typeof Number.parseFloat(value) == "number") {
  //   value = Number.parseFloat(value).toFixed(2);
  // }

  if (formData == undefined) {
    return;
  }
  if (id !== undefined) {
    if (tab == "competence") {
      const updatedModules = formData.modules.map((module: ModuleFormData) =>
        module.id === id ? { ...module, [name]: Number(value) } : module
      );

      setFormData((prevFormData: CompetenceFormData) => ({
        ...prevFormData,
        modules: updatedModules,
      }));
    } else if (tab === "bloc") {
      const updatedCompetences = formData.competences.map((competence: any) => {
        const updatedModules = competence.modules.map((module: any) =>
          module.id === id ? { ...module, [name]: value } : module
        );
        return { ...competence, modules: updatedModules };
      });
      setFormData((prevFormData: BlocFormData) => ({
        ...prevFormData,
        competences: updatedCompetences,
      }));
    } else if (tab === "certification") {
      const updatedBlocs = formData.blocs.map((bloc: any) => {
        const updatedCompetences = bloc.competences.map((competence: any) => {
          const updatedModules = competence.modules.map((module: any) =>
            module.id === id ? { ...module, [name]: value } : module
          );
          return { ...competence, modules: updatedModules };
        });
        return { ...bloc, competences: updatedCompetences };
      });
      setFormData((prevFormData: CertificationFormData) => ({
        ...prevFormData,
        blocs: updatedBlocs,
      }));
    }
    return;
  }

  if (name in formData && name !== "duration") {
    // Specific case for is_custom
    let toAdd =
      name == "is_custom"
        ? value.toLowerCase() === "true"
          ? true
          : false
        : value;

    // Specific case for formation length
    if (name == "is_long_formation") {
      toAdd = value !== "short" ? true : false;
    }
    setFormData((prevFormData: any) => ({
      ...prevFormData,
      [name]: toAdd, // Update general form field like title, internal_code, etc.
    }));
  } else {
    // Update fields in the fields array
    if (formData.fields == undefined || formData.fields == null) {
      return;
    }
    const fieldIndex = formData.fields.findIndex(
      (field: any) => field.name === name
    );

    if (fieldIndex !== -1) {
      if (
        formData.fields[fieldIndex].input_type == "number" &&
        value !== null &&
        value !== undefined
      ) {
        value = Number.parseFloat(value) as any;
      }
      // Create a new fields array with the updated value
      const updatedFields = formData.fields.map((field: any, index: number) =>
        index === fieldIndex ? { ...field, content: value } : field
      );

      setFormData((prevFormData: any) => ({
        ...prevFormData,
        fields: updatedFields, // Set the updated fields array
      }));
    }
  }
  // CASE if product is a module when created
  if (name === "multiple") {
    const updatedFields = formData.fields.map((field: any, index: number) => {
      return {
        ...field,
        content:
          field.field_type == "program"
            ? (value as any).program
            : field.field_type == "method"
            ? (value as any).method
            : field.field_type == "objectives"
            ? (value as any).objectives
            : field.content,
      };
    });
    setFormData((prevData: any) => ({
      ...prevData,
      fields: updatedFields,
      link_object: prevData.link_object,
      type: prevData.type,
    }));
  }
};

export default handleChangeEditorPage;
