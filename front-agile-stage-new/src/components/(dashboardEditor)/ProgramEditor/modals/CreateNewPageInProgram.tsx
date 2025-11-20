import { Dispatch, SetStateAction, useState } from "react";
import { MdClose } from "react-icons/md";
import {
  PageChapterType,
  PageChapterType1,
  PageChapterType2,
  PageChapterType3,
  PageChapterType4,
} from "@/components/(dashboard)/TableKitCommercial/interfaceKit";
import PageSelector from "@/components/(dashboard)/Modal/Create/PageSelector.tsx/PageSelector";

const CreateNewPageInProgram = ({
  isOpen,
  setIsOpen,
  handleAddPage,
}: {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  handleAddPage: Function;
}) => {
  const [pagesSelected, setPagesSelected] = useState<number[]>([]);
  const [pageType, setPageType] = useState<number>();

  return (
    <div
      className={` min-h-[calc(100vh+5rem)] h-full  w-screen  overflow-y-auto fixed items-center z-20  -top-8 left-0 justify-center bg-uimm-gray-1/70 ${
        isOpen ? "flex" : "hidden"
      }`}
    >
      <div
        className={`min-h-full  grid place-items-center !overflow-auto h-full py-16 w-full relative z-50`}
      >
        <div
          className={` grid  bg-uimm-white h-auto w-[95%] lg:w-[80%] items-center justify-center mx-auto rounded-md  p-4 `}
        >
          <div
            className={` overflow-y-auto items-center z-20 p-4 rounded-md justify-center bg-white flex" `}
          >
            <div className="flex flex-row items-center justify-between w-full">
              <h2 className="text-lg font-semibold">Ajouter une page</h2>
              <button type="button" onClick={() => setIsOpen(false)}>
                <MdClose className="w-5 h-5" />
              </button>
            </div>
            <div
              className={`min-h-full  grid place-items-start !overflow-auto h-full  w-full relative z-50`}
            >
              <div className="flex justify-center  rounded-md py-4 gap-2 flex-col 3xl:flex-row items-center">
                <PageSelector
                  setPageType={setPageType}
                  pageType={pageType}
                  index={pagesSelected.length + 1}
                />
                <div>
                  <button
                    onClick={() => {
                      handleAddPage(
                        pageType == 0
                          ? "Free page 1"
                          : pageType == 1
                          ? "Free page 2"
                          : "Free page 3"
                      );
                      setIsOpen(false);
                    }}
                    className={`p-3 mt-4 bg-uimm-blue-1 w-52 h-auto max-h-16 mx-auto text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30  ${"cursor-pointer"}`}
                  >
                    Ajouter une page
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateNewPageInProgram;
