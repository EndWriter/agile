import { MdKeyboardArrowDown } from "react-icons/md";
import { ProduitFormData } from "@/components/(dashboard)/Modal/formsModal";
import { EditorProgrammeFormData } from "../ProgramTypes";
import { findTypeOf } from "@/utils/typeHandler/findTypeOf";
import { getIconByTypeAndPage } from "@/utils/iconsFunctions";
import { File } from "../../../../../public/icons/editor/File";
import { HandlerBreak } from "@/utils/pdf/HandlerBreak";
import PdfProductSidebar from "./PdfProductSidebar";
import Tooltip from "@/utils/tooltip/tooltip";

export default function PdfSidebar({
  formData,
  accordionState,
  sectionIndex,
  toggleAccordion,
  pageCounter,
  isEditable,
  activePageBreaks,
  setHasUnappliedChanges,
  hasClickedApply,
}: {
  formData: EditorProgrammeFormData["sections"][0];
  accordionState: string[];
  sectionIndex: number;
  toggleAccordion: (path: string) => void;
  pageCounter: number;
  isEditable: boolean;
  activePageBreaks: boolean;
  setHasUnappliedChanges: React.Dispatch<React.SetStateAction<boolean>>;
  hasClickedApply: boolean;
}) {
  return (
    <div className={`gap-2 relative my-2 max-h-[10000px]`}>
      <div className={`group relative`}>
        <div className="flex justify-between">
          <div className="flex space-x-2 items-center">
            <p className={`line-clamp-1 text-left`}>{formData.section.name}</p>
          </div>
        </div>
      </div>

      <div className={`grid gap-1 mt-1 ml-0.5 2xl:ml-2`}>
        {formData.chapters?.map((chapter, chapterIndex) => {
          if (chapter.type === "Product description") {
            const product: ProduitFormData = chapter.json as ProduitFormData;

            const type = findTypeOf(
              product?.type !== null ? product.type : "MODULE",
              false,
              false
            );
            let elementIndex =
              sectionIndex + "_" + chapter.type + "_" + chapterIndex;
            return (
              <>
              <PdfProductSidebar
                hasClickedApply={hasClickedApply}
                setHasUnappliedChanges={setHasUnappliedChanges}
                key={`${sectionIndex}_${chapterIndex}`}
                formData={product}
                elementIndex={elementIndex}
                toggleAccordion={toggleAccordion}
                accordionState={accordionState}
                activePageBreaks={
                  (product.link_object?.link_object as any)?.page_break
                }
                sectionIndex={sectionIndex}
                chapterIndex={chapterIndex}
              />
              <HandlerBreak
                hasClickedApply={hasClickedApply}
                setHasUnappliedChanges={setHasUnappliedChanges}
                dataContent={chapter}
                activePageBreaks={(chapter as any).page_break}
              />
              </>
              
            );
          }
          return (
            <div
              key={`${sectionIndex}_${chapter.type}_${chapterIndex}`}
              className="grid relative w-[100%]"
            >
              <div className="flex gap-2 items-center">
                <File className="w-5 h-5 flex-shrink-0" fillcolor="#424242" />
                <a
                  href={`#${sectionIndex}`}
                  className={`line-clamp-1 text-left group-hover:truncate group-hover:w-6 xl:group-hover:w-12 2xl:group-hover:w-16 group-hover:delay-200 cursor-default`}
                >
                  {chapter.title.length > 30 ? (
                    <Tooltip text={chapter.title}>
                      <p className={`line-clamp-1 text-left`}>{chapter.title}</p>
                    </Tooltip>
                  ):( 
                    <p className={`line-clamp-1 text-left`}>{chapter.title}</p>
                  )}
                </a>
              </div>
              <HandlerBreak
                hasClickedApply={hasClickedApply}
                setHasUnappliedChanges={setHasUnappliedChanges}
                dataContent={chapter}
                activePageBreaks={(chapter as any).page_break}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
