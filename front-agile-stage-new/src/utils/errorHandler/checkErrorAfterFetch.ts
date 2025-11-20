import { toast } from "react-toastify";

const checkErrorAfterFetch = (response: Response, data: any): boolean => {
  const { status } = response;
  if (
    status === 500 ||
    status === 422 ||
    status === 400 ||
    data.error !== undefined ||
    data.errors !== undefined
  ) {
    if (data.error !== undefined) {
      toast.error(data.error, { toastId: "error++" });
    } else {
      toast.error(
        "Une erreur est survenue, si elle persiste merci de contacter l'administrateur.",
        { toastId: "error+" }
      );
    }
    return false;
  } else if (status === 404) {
    toast.error("Page non trouvée", { toastId: "page+" });
    return false;
  } else if (status == 409 || data.status == 409) {
    toast.error(
      "Cet élément est utilisé à d'autres endroits, vous ne pouvez pas le supprimer",
      { toastId: "used+" }
    );
  }
  return true;
};

export default checkErrorAfterFetch;
