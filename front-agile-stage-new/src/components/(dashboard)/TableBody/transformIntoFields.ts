import { ModuleFormData } from "../Modal/formsModal";

// fonction temporaire qui transforme certains champs dans un autre format
export const transformIntoFields = (formData: any) => {
  // Créer un nouvel objet en copiant formData
  const newForm: {
    title: string;
    domain_id: string;
    internal_code?: string;
    duration?: number;
    half_day_duration?: number;
    fields: { title: string; content: string; field_type: string }[];
    idUser: number;
  } = {
    title: formData.title, // Garder le titre d'origine
    domain_id: formData.domain_id,
    internal_code: formData.internal_code, // Garder le code interne
    duration: formData.duration, // Garder la durée si nécessaire
    half_day_duration: formData.half_day_duration, // Garder la durée en demi-journée si nécessaire
    fields: [], // Initialiser un tableau pour les champs
    idUser: formData.idUser,
  };
  // Ajouter les champs transformés dans le tableau fields

  newForm.fields.push({
    title: "goals",
    content: formData.goals || "",
    field_type: "textarea",
  });

  // newForm.fields.push({
  //   title: "goals_resume",
  //   content: formData.goals_resume || "",
  //   field_type: "textarea",
  // });

  newForm.fields.push({
    title: "program",
    content: formData.program || "",
    field_type: "textarea",
  });

  // newForm.fields.push({
  //   title: "program_resume",
  //   content: formData.program_resume || "",
  //   field_type: "textarea",
  // });

  newForm.fields.push({
    title: "method",
    content: formData.method || "",
    field_type: "textarea",
  });

  return newForm; // Retourner le nouvel objet avec les champs regroupés
};
