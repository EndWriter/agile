"use client";
import { toast } from "react-toastify";

export const toastError = (status: number) => {
  if (status === 500 || status === 422) {
    toast.error(
      "Une erreur est survenue, si elle persiste merci de contacter l'administrateur."
    );
  } else if (status === 404) {
    toast.error("Page non trouvée");
  }
};
