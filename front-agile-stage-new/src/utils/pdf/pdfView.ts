import buildDurationForm, {
  findDurationByType,
} from "@/components/(dashboardEditor)/ProgramEditor/functions/BuildDurationForm";
import { findTypeOf } from "@/utils/typeHandler/findTypeOf";

// Fonction qui détermine le type d'endpoint PDF à générer en fonction du type de contenu
export const pdf_type = (type: string, dataToSend: any) => {
  switch (type.toLowerCase()) {
    case "front cover":
      return "cover";
    case "summary":
      return "summary";
    case "duration summary":
      return "duration";
    case "product description":
      return "product";
    case "produit":
      findDurationByType(
        dataToSend.link_object,
        findTypeOf(dataToSend.type, false, false),
        0
      );
      return "product";
    case "formation":
      return "formation";
    case "programme":
      return "program";
    case "fiche-commerciale":
      findDurationByType(
        dataToSend.link_object,
        findTypeOf(dataToSend.type, false, false),
        0
      );
      return "fiche-commerciale";
    case "commercial":
      return "fiche-commerciale";

    default:
      return "program";
  }
};

// Fonction pour charger un PDF depuis une URL et rendre toutes ses pages
export const loadPdf = async (
  url: string,
  pdfjs: any,
  setPdfDoc: any,
  setTotalPages: any,
  renderAllPages: any,
  scale: number
) => {
  const loadingTask = pdfjs.getDocument(url);
  const pdf = await loadingTask.promise;
  setPdfDoc(pdf);
  setTotalPages(pdf.numPages);
  renderAllPages(pdf, scale);
};

// Fonction pour rendre toutes les pages du PDF
export const renderAllPages = async (pdf: any, scale: number) => {
  const container = document.getElementById("pdf-container");

  if (container) {
    container.innerHTML = "";

    // Parcours de toutes les pages du PDF
    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
      const page = await pdf.getPage(pageNumber);
      const viewport = page.getViewport({ scale });

      const canvas = document.createElement("canvas");
      canvas.width = viewport.width;
      canvas.height = viewport.height;

      const context = canvas.getContext("2d");
      const renderContext = {
        canvasContext: context!,
        viewport,
      };

      await page.render(renderContext).promise;
      const pageDiv = document.createElement("div");
      pageDiv.id = `page-${pageNumber}`;
      pageDiv.className = "pdf-page";
      pageDiv.appendChild(canvas);
      container.appendChild(pageDiv);
    }
  }
};
