import { DurationChapter } from "@/components/(dashboard)/Modal/formsModal";

export const findDurationToShow = (
  type: string,
  actualTab: string,
  formData: any,
  durationFormData?: DurationChapter<"module">
): string => {
  // Calculate it only if the element is not a file
  if (type !== "file") {
    // If duration form data is here, we can suppose were in program so it take over the other value
    if (
      durationFormData !== undefined &&
      durationFormData !== null &&
      !Array.isArray(durationFormData)
    ) {
      return durationFormData.value.toString() + " heures";
    } else if (type !== "program_product") {
      // If we re in a module find with quarter_day_duration
      if (
        typeof Number(formData["quarter_day_duration"]) == "number" &&
        formData["quarter_day_duration"] !== "0" &&
        formData["quarter_day_duration"] !== undefined &&
        formData["quarter_day_duration"] !== null
      ) {
        return (formData["quarter_day_duration"] * 1.75).toString() + " heures";
      }
      // Default is with hours_duration
      else if (
        typeof Number(formData["hours_duration"]) == "number" &&
        formData["hours_duration"] !== "0" &&
        formData["hours_duration"] !== undefined &&
        formData["hours_duration"] !== null
      ) {
        return formData["hours_duration"].toString() + " heures";
      }
    }
    return "0 heure";
  }
  return "0 heure";
};
