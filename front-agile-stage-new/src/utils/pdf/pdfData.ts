import {
  populateFormationFormData,
  populateFormData,
} from "@/utils/populate/populateFormData";
import { findTypeOf } from "@/utils/typeHandler/findTypeOf";
import { findDurationByType } from "@/components/(dashboardEditor)/ProgramEditor/functions/BuildDurationForm";
import buildDurationForm from "@/components/(dashboardEditor)/ProgramEditor/functions/BuildDurationForm";
import { DurationFormData } from "@/components/(dashboard)/Modal/formsModal";
import { toast } from "react-toastify";
import { pdf_type } from "@/utils/pdf/pdfView";
import { getHeader } from "../fetch/getHeader";
import checkErrorAfterFetch from "../errorHandler/checkErrorAfterFetch";

/**
 * @param searchParams
 * @param user
 * @param setDataContent
 * @param setPdfUrl
 */

export const fetchElement = async (
  searchParams: URLSearchParams,
  user: any,
  setDataContent: any,
  setPdfUrl: any,
  durationFormData?: DurationFormData
) => {
  try {
    const formation_id = searchParams.get("formation_id");
    const type = searchParams.get("element_type");

    let fetchUrl = "";
    if (type == "products" || type == "programs" || type == "formations") {
      fetchUrl = `api/${type}/view/${formation_id}`;
    } else if (type === "product description") {
      fetchUrl = `api/products/view/${formation_id}`;
    } else if (type === "fiche-commerciale") {
      fetchUrl = `api/fiche-commerciale/view/${formation_id}`;
    } else if (type == "commercial") {
      fetchUrl = `api/program_chapters/view/${formation_id}`;
    } else {
      fetchUrl = `api/programs/view/${formation_id}`;
    }
    const response = await fetch(`${process.env.NEXT_API_DOMAIN}${fetchUrl}`, {
      headers: getHeader(user),
    });

    if (!response.ok) {
      toast.error(
        "Une erreur est survenue lors de la récupération de l'élément",
        { toastId: " error recup" }
      );
      setPdfUrl("");
      throw new Error("Erreur lors de la génération du pdf");
    }

    const data = await response.json();

    let populatedData = populateFormData(
      data.content,
      findTypeOf(type as string, false, false),
      user,
      true
    );

    if (populatedData && populatedData.formData) {
      populatedData = populatedData.formData;
    }

    setDataContent(populatedData);
    let durationForm: any = [];

    if (type === "programs") {
      durationForm = buildDurationForm(data.content).durationForm;

      if (populatedData.sections) {
        populatedData.sections.forEach((section: any) => {
          if (section.section && section.section.id !== 1) {
            section.chapters = section.chapters.map((chapter: any) => {
              if (chapter.json) {
                chapter.json.is_visible = true;
              }
              return chapter;
            });
          }
        });
      }
    } else if (type === "duration summary") {
      durationForm = buildDurationForm(data.content).durationForm;

      if (populatedData.sections) {
        populatedData.sections.forEach((section: any) => {
          if (section.section && section.section.id !== 1) {
            section.chapters = section.chapters.map((chapter: any) => {
              if (chapter.json) {
                chapter.json.is_visible = true;
              }
              return chapter;
            });
          }
        });
      }
    } else if (type === "formations") {
      const formation = populatedData;
      durationForm = findDurationByType(
        formation.link_object as any,
        findTypeOf(formation.type, false, false),
        0
      )[0];
    } else if (type === "products") {
      const product = populatedData;

      durationForm = findDurationByType(
        product.link_object.link_object as any,
        findTypeOf(product.link_object.type, false, false),
        0
      )[0];
    } else {
      if (
        type !== "fiche-commerciale" &&
        type !== "commercial" &&
        type !== "products" &&
        type == "Product description"
      ) {
        durationForm = findDurationByType(
          (populatedData as any).link_object,
          findTypeOf((populatedData as any).type, false, false),
          0
        );
      }
    }
    const dataToSend = {
      [pdf_type(searchParams.get("type") as string, data)]: populatedData,
      duration_form: durationForm,
    };

    const generatePdf = async (data: any) => {
      const new_pdf_json = JSON.stringify(data);
      let pdfEndpoint = "";
      if (searchParams.get("type") === "Product description") {
        pdfEndpoint = pdf_type("produit", data);
      } else if (
        searchParams.get("type") === "Commercial" ||
        searchParams.get("type") === "fiche-commerciale"
      ) {
        pdfEndpoint =
          pdf_type(searchParams.get("type") as string, data) +
          (searchParams.get("type") === "Commercial" ? "/1" : "/0");
      } else {
        pdfEndpoint = pdf_type(searchParams.get("type") as string, data);
      }
      try {
        const pdfResponse = await fetch(
          `${process.env.NEXT_API_DOMAIN}api/pdf/${pdfEndpoint}`,
          {
            headers: getHeader(user),
            method: "POST",
            body: new_pdf_json,
          }
        );
        const noError = checkErrorAfterFetch(pdfResponse, "");
        if (!pdfResponse.ok || !noError) {
          toast.error("Une erreur est survenue lors de la génération du pdf", {
            toastId: " error pdf",
          });
          setPdfUrl("");
          throw new Error("Erreur lors de la génération du pdf");
        }

        const pdfBlob = await pdfResponse.blob();
        const pdfUrl = URL.createObjectURL(pdfBlob);
        setPdfUrl(pdfUrl);
      } catch {
        toast.error("Une erreur est survenue lors de la génération du pdf", {
          toastId: " error pdf",
        });
        throw new Error("Erreur lors de la génération du pdf");
      }
    };

    await generatePdf(dataToSend);

    return {
      regeneratePdf: async (updatedData: any) => {
        // Use the updated data directly
        const updatedDataToSend = {
          [pdf_type(searchParams.get("type") as string, data)]: updatedData,
          duration_form: durationForm,
        };

        await generatePdf(updatedDataToSend);
      },
    };
  } catch (error) {
    console.error("Erreur lors du chargement de l'élément :", error);
    return { regeneratePdf: async () => {} };
  }
};

const applyPageBreaks = (data: any, activePageBreaks: boolean) => {
  if (!data) return;

  if (data.page_break) {
    data.page_break = !data.page_break;
  }

  Object.keys(data).forEach((key) => {
    if (
      data[key] &&
      typeof data[key] === "object" &&
      !(data[key] instanceof Date)
    ) {
      if (Array.isArray(data[key])) {
        // Traiter les tableaux
        data[key].forEach((item: any) => {
          applyPageBreaks(item, activePageBreaks);
        });
      } else {
        applyPageBreaks(data[key], activePageBreaks);
      }
    }
  });
};
