import { useEffect, useState } from "react";

export const HandlerBreak = ({
  activePageBreaks,
  dataContent,
  setHasUnappliedChanges,
  hasClickedApply,
}: {
  activePageBreaks: boolean;
  dataContent: any;
  setHasUnappliedChanges: React.Dispatch<React.SetStateAction<boolean>>;
  hasClickedApply: boolean;
}) => {
  const [pageBreak, setPageBreak] = useState(dataContent.page_break);
  const [hasClicked, setHasClicked] = useState(false);

  useEffect(() => {
    setPageBreak(dataContent.page_break);
  }, [dataContent.page_break]);

  useEffect(() => {
    if (hasClickedApply) {
      setHasClicked(false);
    }
  }, [hasClickedApply]);
  
  const togglePageBreak = () => {
    const newValue = !pageBreak;
    setPageBreak(newValue);
    setHasUnappliedChanges(true);
    setHasClicked(true);
    dataContent.page_break = newValue;
  };

  const isLockedType = [
    "Front cover",
    "Summary",
    "Duration summary",
    "Commercial",
    "Product description",
    "Stage"
  ].includes(dataContent.type);

  return (
    <div className="relative w-full group">
      <div
        className={`w-full h-[1px] mt-3 mb-3 border-t ${
          pageBreak ? "border-solid border-uimm-gray-1" : "border-none"
        }`}
        style={
          !pageBreak
            ? {
                borderTop: "1px dashed",
                borderImage:
                  "repeating-linear-gradient(to right, #424242 0, #424242 4px, transparent 4px, transparent 12px) 100% 1",
                borderImageSlice: 1,
              }
            : undefined
        }
      />


      {!isLockedType && (
        <div
          className={`absolute left-1/2 -translate-x-1/2 top-0
            group-hover:block transition-opacity duration-200
            rounded-md text-xs whitespace-nowrap p-1
            cursor-pointer ${hasClicked ? "bg-uimm-blue-1" : "bg-uimm-gray-1"} text-white hidden
          `}
        >
          <button onClick={togglePageBreak}>
            {pageBreak ? "Supprimer le saut de page" : "Ajouter un saut de page"}
          </button>
        </div>
      )}
    </div>
  );
};
