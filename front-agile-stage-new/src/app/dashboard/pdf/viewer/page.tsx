"use client";
import { useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BackArrow } from "../../../../../public/icons/BackArrow";
import { PdfLoader } from "../../../../../public/icons/PdfLoader";
import { saveAs } from "file-saver";
import { loadPdf, renderAllPages } from "@/utils/pdf/pdfView";
import { fetchElement } from "@/utils/pdf/pdfData";
import iconSet from "../../../../../public/fonts/selection.json";

import { pdfjs } from "react-pdf";
import { Download } from "../../../../../public/icons/rowCrud/Download";
import { MdClose } from "react-icons/md";
import PdfEditorSidebar from "@/components/(dashboardEditor)/ProgramEditor/PdfEditorSidebar";
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
import { MouseEvent } from "react";
import { toast } from "react-toastify";
import { usePageBreaks } from "@/utils/pdf/usePageBreaks";
import IcomoonReact from "icomoon-react";

export default function Page() {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [dataContent, setDataContent] = useState<any>(null);
  const [pdfDoc, setPdfDoc] = useState<pdfjs.PDFDocumentProxy | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [scale, setScale] = useState(1.5);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const session = useSession();
  const user = session.data?.user;
  const searchParams = useSearchParams();
  const router = useRouter();
  const [addItemLoading, setAddItemLoading] = useState<number>();
  
  const [regeneratePdfFunction, setRegeneratePdfFunction] = useState<((updatedData: any) => Promise<void>) | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [isOpenPageBrakHandler, setIsOpenPageBrakHandler] = useState<boolean>(false);
  const [hasUnappliedChanges, setHasUnappliedChanges] = useState<boolean>(false);
  const [hasClickedApply, setHasClickedApply] = useState<boolean>(false);

  // État pour gérer le timeout de zoom
  const [isZoomPending, setIsZoomPending] = useState<boolean>(false);
  const zoomTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const activePageBreaks = usePageBreaks(dataContent, setDataContent);

  // Fetch the PDF when search parameters are present
  useEffect(() => {
    if (
      searchParams.get("formation_id") &&
      searchParams.get("element_type") &&
      !pdfUrl
    ) {
      // Fetch the element data and create the PDF
      const fetchData = async () => {
        try {
          const result = await fetchElement(searchParams, user, setDataContent, setPdfUrl);
          if (result && result.regeneratePdf) {
            setRegeneratePdfFunction(() => result.regeneratePdf);
          }
        } catch (error) {
          console.error("Error fetching element data:", error);
          toast.error("Erreur lors du chargement des données", { toastId: "fetch-error" });
        }
      };
      
      fetchData();
    }
  }, [searchParams, user, pdfUrl]);

  // Load the PDF once the URL is obtained
  useEffect(() => {
    if (pdfUrl) {
      // Load the PDF and render all pages
      loadPdf(pdfUrl, pdfjs, setPdfDoc, setTotalPages, renderAllPages, scale);

      if (dataContent?.id !== 0) {
        setSidebarLoading(false);
      }
    }
  }, [pdfUrl, scale]);

  // Fonction pour effectuer le rendu avec timeout
  const performDelayedRender = (newScale: number) => {
    if (zoomTimeoutRef.current) {
      clearTimeout(zoomTimeoutRef.current);
    }

    setIsZoomPending(true);

    zoomTimeoutRef.current = setTimeout(() => {
      if (pdfDoc) {
        renderAllPages(pdfDoc, newScale);
        setIsZoomPending(false);
      }
    }, 3000);
  };

  // Function to apply page breaks and regenerate PDF
  const applyPageBreaks = async () => {
    if (regeneratePdfFunction) {
      setHasClickedApply(true)
      setIsLoading(true);
      try {
        await regeneratePdfFunction(dataContent);
        setHasUnappliedChanges(false);
        toast.success("Le PDF a été mis à jour avec les sauts de page", {
          toastId: "success-page-breaks",
        });
      } catch (error) {
        console.error("Erreur lors de la mise à jour du PDF:", error);
        toast.error("Erreur lors de la mise à jour du PDF", {
          toastId: "error-page-breaks",
        });
      } finally {
        setIsLoading(false);
      }
    }
  };

  // Function to zoom in on the PDF
  const handleZoomIn = () => {
    setScale((prev) => {
      const newScale = prev + 0.2;
      performDelayedRender(newScale);
      return newScale;
    });
  };

  // Function to zoom out from the PDF
  const handleZoomOut = () => {
    setScale((prev) => {
      const newScale = prev > 0.4 ? prev - 0.2 : prev;
      if (newScale !== prev) {
        performDelayedRender(newScale);
      }
      return newScale;
    });
  };

  // Nettoyer le timeout au démontage du composant
  useEffect(() => {
    return () => {
      if (zoomTimeoutRef.current) {
        clearTimeout(zoomTimeoutRef.current);
      }
    };
  }, []);

  // Function to download the PDF
  const downloadPDF = async () => {
    if (pdfUrl) {
      try {
        const response = await fetch(pdfUrl);
        const blob = await response.blob();
        const fileName = (dataContent?.title || "document") + ".pdf";

        saveAs(blob, fileName);
      } catch (error) {
        console.error("Failed to download PDF:", error);
        toast.error("Échec du téléchargement du PDF", { toastId: "download-error" });
      }
    }
  };

  // Function to handle selection of a specific page
  const handlePageSelect = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    document
      .getElementById(`page-${pageNumber}`)
      ?.scrollIntoView({ behavior: "smooth" });
    setDropdownOpen(false);
  };

  const gridRef = useRef<HTMLDivElement | null>(null);
  const [sidebarLoading, setSidebarLoading] = useState<boolean>(true);

  const [gridPercentage, setGridPercentage] = useState(20);

  const startResizing = (e: MouseEvent<HTMLDivElement>) => {
    if (typeof window === "undefined" || !gridRef.current) return;
    const startX = e.clientX;
    const gridWidth = gridRef.current.offsetWidth;

    const resize = (moveEvent: MouseEvent) => {
      const deltaX = moveEvent.clientX - startX;
      const deltaPercentage = (deltaX / gridWidth) * 100;
      const newPercentage = gridPercentage + deltaPercentage;

      // Block between 15% and 80%
      if (newPercentage >= 15 && newPercentage <= 80) {
        setGridPercentage(newPercentage);
      } else if (newPercentage < 15) {
        setGridPercentage(15);
      } else if (newPercentage > 80) {
        setGridPercentage(80);
      }
    };

    const stopResizing = () => {
      window.removeEventListener("mousemove", resize as any);
      window.removeEventListener("mouseup", stopResizing);
    };

    window.addEventListener("mousemove", resize as any);
    window.addEventListener("mouseup", stopResizing);
  };

  const [accordionState, setAccordionState] = useState<string[]>([
    "section_0",
    "section_1",
    "section_2",
    "section_3",
    "section_4",
    "section_5",
  ]);

  const toggleAccordion = (path: string) => {
    setAccordionState(
      (prevOpenItems) =>
        prevOpenItems.includes(path)
          ? prevOpenItems.filter((itemPath) => itemPath !== path)
          : [...prevOpenItems, path] // Open item
    );
  };

  const addPageBreakAfterModules = (data: any) => {
    if (!data || !data.sections) {
      console.error("Les données ne sont pas structurées comme prévu");
      toast.error("Impossible d'appliquer les sauts de page", { toastId: "data-structure-error" });
      return;
    }
  
    const updatedData = JSON.parse(JSON.stringify(data));
    let hasChanges = false;
    
    updatedData.sections = updatedData.sections.map((section: any) => {
      if (section.chapters) {
        section.chapters = section.chapters.map((chapter: any) => {
          if (chapter.type === "Product description" && chapter.json) {
            const product = chapter.json;
            
            if (product.link_object && product.link_object.link_object) {
              const result = addPageBreakToModules(product.link_object.link_object, true);
              if (result.modified) {
                hasChanges = true;
                product.link_object = { ...product.link_object, link_object: result.data };
              }
            }
          }
          return { ...chapter };
        });
      }
      return { ...section };
    });

    if (hasChanges) {
      setDataContent(updatedData);
      setHasUnappliedChanges(true);
      toast.success("Sauts de page ajoutés aux modules (sauf les premiers)", { toastId: "modules-page-breaks-added" });
    } else {
      toast.info("Aucun module trouvé pour ajouter des sauts de page", { toastId: "no-modules-found" });
    }
  };

  const addPageBreakToModules = (data: any, isTopLevel: boolean): { data: any, modified: boolean } => {
    if (!data) return { data, modified: false };
    let modified = false;
    const result = { ...data };
    
    if (data.blocs && Array.isArray(data.blocs)) {
      result.blocs = data.blocs.map((bloc: any) => {
        const blocResult = addPageBreakToModules(bloc, false);
        if (blocResult.modified) modified = true;
        return blocResult.data;
      });
    }
    
    if (data.competences && Array.isArray(data.competences)) {
      result.competences = data.competences.map((competence: any) => {
        const compResult = addPageBreakToModules(competence, false);
        if (compResult.modified) modified = true;
        return compResult.data;
      });
    }
    
    if (data.modules && Array.isArray(data.modules)) {
      
      result.modules = data.modules.map((module: any, index: number) => {
        const moduleResult = { ...module };
        
        if (data.modules.length > 1 && index != 0) {
          if (!module.page_break) {
            moduleResult.page_break = true;
            modified = true;
          }
        } else if (module.page_break) {
          moduleResult.page_break = false;
          modified = true;
        }
        
        return moduleResult;
      });
    }
    
    return { data: result, modified };
  };

  const removeAllPageBreaks = (data: any) => {
    if (!data || !data.sections) {
      console.error("Les données ne sont pas structurées comme prévu");
      toast.error("Impossible de supprimer les sauts de page", { toastId: "data-structure-error" });
      return;
    }
    const updatedData = JSON.parse(JSON.stringify(data));
    let hasChanges = false;
    
    const processObject = (obj: any): any => {
      if (!obj || typeof obj !== 'object') return obj;
      
      if (Array.isArray(obj)) {
        return obj.map(item => processObject(item));
      }
      
      const result = { ...obj };
      
      if ('page_break' in result) {
        const isLockedType = ["Front cover", "Summary", "Duration summary", "Commercial", "Product description"].includes(result.type);
        
        if (result.page_break === true && !isLockedType) {
          result.page_break = false;
          hasChanges = true;
        }
      }
      
      for (const key in result) {
        if (result[key] && typeof result[key] === 'object') {
          result[key] = processObject(result[key]);
        }
      }
      return result;
    };
    
    updatedData.sections = updatedData.sections.map((section: any) => {
      return processObject(section);
    });
    
    if (hasChanges) {
      setDataContent(updatedData);
      setHasUnappliedChanges(true); // Indiquer qu'il y a des changements
      toast.success("Tous les sauts de page ont été désactivés", { toastId: "page-breaks-removed" });
    } else {
      toast.info("Aucun saut de page n'a été trouvé", { toastId: "no-page-breaks-found" });
    }
  };
  
  return (
    <>
      {pdfUrl && !isLoading ? (
        <>
          {/* Navbar du pdf */}
          <div className="flex justify-between space-x-4 bg-uimm-blue-2 items-center px-3 p-2 fixed w-full z-10">
            <div className="flex relative gap-8">
              <IcomoonReact
                icon="PDF-rempli"
                iconSet={iconSet}
                color={"#ffffff"}
                className="h-8 w-8 mt-1"
              />
              {searchParams.get("element_type") == "programs" ? (
                <button
                  onClick={() => setIsOpenPageBrakHandler((prev) => !prev)}
                  className="px-3 py-2 text-white bg-uimm-blue-3 rounded"
                >
                  Pages et saut de page ▼
                </button>
              ):null}
              {isOpenPageBrakHandler && dataContent !== null ? (
                <>
                  <div className="flex flex-col justify-between items-center fixed z-30 top-14 left-20 bg-uimm-white shadow-md rounded p-3">
                    
                    <button
                      onClick={() => removeAllPageBreaks(dataContent)}
                      disabled={isLoading}
                      className="mt-2 text-sm px-2 py-1 bg-uimm-white text-uimm-red border border-uimm-red rounded transition-colors disabled:bg-gray-400 w-full"
                    >
                      {"Supprimer tous les sauts de page"}
                    </button>
                    
                    <button
                      onClick={applyPageBreaks}
                      disabled={!hasUnappliedChanges}
                      className={`my-4 text-sm px-2 py-1 ${
                        hasUnappliedChanges 
                          ? "bg-uimm-blue-1 text-white"
                          : "bg-uimm-gray-2 text-uimm-blue-1 border border-uimm-blue-1"
                      } rounded transition-colors disabled:bg-gray-400 w-full`}
                    >
                      {isLoading ? "Application..." : "Appliquer les sauts de page"}
                    </button>
                    
                    <PdfEditorSidebar
                      hasClickedApply={hasClickedApply}
                      formData={dataContent}
                      setHasUnappliedChanges={setHasUnappliedChanges}
                      startResizing={startResizing}
                      toggleAccordion={toggleAccordion}
                      accordionState={accordionState}
                      sidebarLoading={sidebarLoading}
                      addItemLoading={addItemLoading}
                      activePageBreaks={activePageBreaks}
                    />
                  </div>
                  <div
                    className="fixed -top-[75vh] -left-1/2 w-[250vw] h-[250vh] bg-gray-900 bg-opacity-20 z-20"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsOpenPageBrakHandler(false);
                    }}
                  />
                </>
              ) : null}
            </div>
  
            <div className="flex space-x-10">
              {/* Contrôles de zoom avec indicateur de rendu en attente */}
              <div className="flex space-x-3 items-center">
                <button
                  onClick={handleZoomOut}
                  className="text-white text-4xl mr-3 -mt-1"
                  disabled={isZoomPending}
                >
                  -
                </button>
                <button
                  onClick={handleZoomIn}
                  className="text-white text-3xl"
                  disabled={isZoomPending}
                >
                  +
                </button>
                {isZoomPending && (
                  <span className="text-white text-xs ml-2">
                    Rendu en cours...
                  </span>
                )}
              </div>
              {/* Menu déroulant pour sélectionner la page */}
              <div className="">
                <button
                  onClick={() => setDropdownOpen((prev) => !prev)}
                  className="px-3 py-2 text-white bg-uimm-blue-3 rounded"
                >
                  Pages ▼
                </button>
                {dropdownOpen && (
                  <div
                    className={`absolute bg-white border rounded shadow-lg mt-1 w-28 h-[400px] ${
                      totalPages > 10 ? "overflow-auto" : ""
                    } }`}
                  >
                    {Array.from({ length: totalPages }, (_, i) => (
                      <button
                        key={i}
                        onClick={() => handlePageSelect(i + 1)}
                        className="px-4 py-2 text-black hover:bg-gray-200 w-full text-left"
                      >
                        Page {i + 1}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="flex space-x-1">
              {/* Bouton de téléchargement du PDF */}
              <button
                onClick={downloadPDF}
                className=" text-white text-2xl"
              >
                <Download className="w-7 h-7" fillcolor={"#ffffff"} />
              </button>
              {/* Bouton de retour */}
              <button onClick={() => router.back()} className="px-2 mb-1">
                <MdClose className="w-7 h-7 mt-1" color="#ffffff" />
              </button>
            </div>
          </div>
  
          {/* Affichage du PDF ou écran de chargement */}
          <div
            id="pdf-container"
            className="place-items-center bg-uimm-fond pb-5 pt-20 space-y-10"
          ></div>
        </> 
      ) : (
        <div className="min-h-screen grid place-items-center">
          <div>
            <PdfLoader className="h-32 w-32 text-black m-auto" />
            <p>
              {isLoading ? "Mise à jour du PDF" : "Génération du pdf"}
              <span className="first-row">.</span>
              <span className="second-row">.</span>
              <span className="third-row">.</span>
            </p>
          </div>
        </div>
      )}
    </>
  );
}