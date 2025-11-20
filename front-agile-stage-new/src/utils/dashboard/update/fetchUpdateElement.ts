import { DurationFormData } from "@/components/(dashboard)/Modal/formsModal";
import { formatProgrammeDataToUpdate } from "@/components/(dashboardEditor)/ProgramEditor/functions/formatProgrammeDataToUpdate";
import {
  EditorProgrammeFormData,
  FrontCover,
} from "@/components/(dashboardEditor)/ProgramEditor/ProgramTypes";
import { getHeader } from "@/utils/fetch/getHeader";
import { formatDataToSendFiche } from "@/utils/fiche-commerciale/formatDataToSendFiche";
import { User } from "next-auth";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { Dispatch, SetStateAction } from "react";
import { toast } from "react-toastify";

export const fetchUpdateElement = async (
  item: any,
  statut: string,
  user: User,
  blockRequest: boolean,
  durationFormData: DurationFormData,
  request: string,
  imageSrc: { index: string; file: File }[],
  router: AppRouterInstance,
  setOpenValidateUpdateModal: Dispatch<SetStateAction<boolean>>,
  setNewStatus: Dispatch<SetStateAction<string>>,
  setShowModalSave: Dispatch<SetStateAction<boolean>>,
  setFetchLoading: Dispatch<SetStateAction<boolean>>,
  handleOpenPdf: () => void,
  type?: string,
  goodToGo?: boolean,
  pdf?: boolean,
  save?: boolean,
  status?: boolean,
  countOfPreEval?: number,
  countOfExam?: number,
  isEditable?: boolean
) => {
  if (blockRequest && goodToGo == undefined) {
    setOpenValidateUpdateModal(true);
    setNewStatus(statut);
    return;
  }

  // Get the duration form data to the program
  if (type == "programme") {
    item["durationFormData"] = durationFormData;
    const findIndex: number = item.sections[0].chapters.findIndex(
      (chapter: any) => chapter.type == "Front cover"
    );
    if (
      (
        (item as EditorProgrammeFormData).sections[0].chapters[
          findIndex
        ] as FrontCover
      ).json !== undefined
    ) {
      (
        (
          (item as EditorProgrammeFormData).sections[0].chapters[
            findIndex
          ] as FrontCover
        ).json as any
      ).sections = null;
    }
  }
  setShowModalSave(false);
  setFetchLoading(true);
  console.log("salut", type == "programme", status);

  // If the status is incomplete don t do anything

  if (statut == "") {
    setFetchLoading(false);
    return;
  }
  // Define useful variables
  let sendData: any;
  let response;

  // If the save is active, save the element
  try {
    if (save) {
      // Maybe replace with a switch case in another function to optimization
      if (type == "fiche-commerciale") {
        sendData = formatDataToSendFiche(item, imageSrc);
        response = await fetch(
          `${process.env.NEXT_API_DOMAIN}api/${request}/update/${item["id"]}`,
          {
            method: "POST",
            headers: getHeader(user, true),
            body: sendData,
          }
        );
      } else if (type == "fiche-contractuelle") {
        sendData = formatDataToSendFiche(item, imageSrc);
        response = await fetch(
          `${process.env.NEXT_API_DOMAIN}api/${request}/update/${item["id"]}`,
          {
            method: "POST",
            headers: getHeader(user, true),
            body: sendData,
          }
        );
      } else if (status) {
        if (statut == "pret") {
          statut = "valide";
        }
        sendData = item;
        sendData["status"] = statut;
        sendData.idUser = user.id;
        response = await fetch(
          `${process.env.NEXT_API_DOMAIN}api/${request}/status/${item["id"]}/${statut}`,
          {
            headers: getHeader(user),
            method: "GET",
          }
        );
      } else if (type == "programme") {
        sendData = formatProgrammeDataToUpdate(item, imageSrc);
        response = await fetch(
          `${process.env.NEXT_API_DOMAIN}api/${request}/update/${item["id"]}`,
          {
            method: "POST",
            headers: getHeader(user, true),
            body: sendData,
          }
        );
      } else {
        sendData = item;
        sendData["status"] = statut;
        sendData.idUser = user.id;
        response = await fetch(
          `${process.env.NEXT_API_DOMAIN}api/${request}/update/${item["id"]}`,
          {
            headers: getHeader(user),
            method: "POST",
            body: JSON.stringify(sendData),
          }
        );
      }

      if (!response.ok) {
        throw new Error(
          `la modification a échouée. Si le problème persiste merci de contacter un administrateur.`
        );
      }

      const data = await response.json();
      if (data.error !== undefined) {
        throw new Error(data.error);
      }
    }

    if (save || status) {
      if (type == "programme") {
        toast.success("Élément mis à jour");
        if (countOfExam != null && countOfPreEval != null) {
          if (countOfPreEval > 1) {
            toast.info(
              `Vous avez ${countOfPreEval} évaluations préformatives.`
            );
          } else if (countOfPreEval === 1) {
            toast.info(`Vous avez ${countOfPreEval} évaluation préformative.`);
          } else if (countOfPreEval === 0) {
            toast.info("Vous n'avez pas d'évaluations préformatives.", {
              autoClose: 8000,
            });
          }

          if (countOfExam > 1) {
            toast.info(`Vous avez ${countOfExam} examens.`);
          } else if (countOfExam === 1) {
            toast.info(`Vous avez ${countOfExam} examen.`);
          } else if (countOfExam === 0) {
            toast.info("Vous n'avez pas d'examen.", {
              autoClose: 8000,
            });
          }
        }
      }
    }
  } catch (error) {
    console.error("Error updating element:", error);
    toast.error("Une erreur est survenue : " + (error as any).message);
  } finally {
    setFetchLoading(false);
  }

  // If the good to go boolean is active return to the previous page
  if (goodToGo) {
    router.push(`/dashboard/${type}?success=Élement bien modifié`);
    // If pdf is active go to pdf
  } else if (pdf) {
    handleOpenPdf !== undefined ? handleOpenPdf() : null;
  }

  setFetchLoading(false);
};
