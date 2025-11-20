import { Dispatch, SetStateAction, useState } from "react";
import PageSelector from "./PageSelector";
import { MdClose } from "react-icons/md";
import {
  PageChapterType,
  PageChapterType1,
  PageChapterType2,
  PageChapterType3,
  PageChapterType4,
} from "@/components/(dashboard)/TableKitCommercial/interfaceKit";
import { KitFormData } from "../../formsModal";

const CreateNewPage = ({
  isOpen,
  setIsOpen,
  handleChange,
  formData,
}: {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  handleChange: Function;
  formData: KitFormData;
}) => {
  const [pagesSelected, setPagesSelected] = useState<number[]>([]);
  const [pageType, setPageType] = useState<number>();

  const handleAddPage = (index: number) => {
    pagesSelected[index] = pageType !== undefined ? pageType : 0;
    setPagesSelected([...pagesSelected]);
    const previousPages = formData.pages;

    let pageToAdd: PageChapterType<any> =
      pageType == 0
        ? PageChapterType1
        : pageType == 1
        ? PageChapterType2
        : pageType == 2
        ? PageChapterType3
        : PageChapterType4;

    previousPages.push(pageToAdd);
    handleChange({ target: { name: "pages", value: previousPages } } as any);
  };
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
                      handleAddPage(pagesSelected.length);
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

export default CreateNewPage;
