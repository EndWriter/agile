import { Dispatch, SetStateAction } from "react";
import { FakeImage } from "../../../../../../public/icons/FakeImage";
import { LittleFakeImage } from "../../../../../../public/icons/LittleFakeImage";
import { FakeImageLong } from "../../../../../../public/icons/FakeImageLong";

export default function PageSelector({
  setPageType,
  pageType,
  index,
}: {
  setPageType: Dispatch<SetStateAction<number | undefined>>;
  pageType: number | undefined;
  index: number;
}) {
  return (
    <div className="grid items-center gap-4 xl:grid-cols-2 [&>div]:mx-auto  justify-center ">
      <Free_page_1
        setPageType={setPageType}
        index={index}
        pageType={pageType}
      />
      <Free_page_2
        setPageType={setPageType}
        index={index}
        pageType={pageType}
      />
      <Free_page_3
        setPageType={setPageType}
        index={index}
        pageType={pageType}
      />
      <Free_page_4
        setPageType={setPageType}
        index={index}
        pageType={pageType}
      />
    </div>
  );
}

const title = (name: string, little?: boolean) => {
  return (
    <div className="px-4 bg-uimm-blue-3 mt-2 z-0 flex-shrink flex justify-center rounded-md text-center relative">
      <div className="h-1 rounded-md opacity-70 w-1/2 absolute top-[43%] left-2 -z-20 bg-uimm-greydisable"></div>
      <p
        className={`text-white text-shadow-blue-3 w-auto px-0 font-bold  relative z-20  block ${
          little ? "text-sm" : "text-xl"
        }`}
      >
        {name}
      </p>
    </div>
  );
};

const cadre = (
  title: string,
  backgroundColor: string,
  textColor: string,
  lineColor: string,
  lineWidth: string,
  height: string,
  numberOfLines: number
) => {
  return (
    <div
      className={`px-4  mt-2 ${height} flex justify-center w-full items-center z-0 rounded-md text-center relative ${backgroundColor}`}
    >
      <div className="absolute flex flex-col  justify-center opacity-70 -z-20 w-full space-y-1 left-2 [&>div]:rounded-md ">
        {Array.from({ length: numberOfLines }).map((_, index) => (
          <div className={`h-1  ${lineWidth} ${lineColor}`} key={index}></div>
        ))}

        <div className={`h-1 w-[80%] ${lineColor}`}></div>
      </div>
      <p
        className={`text-shadow-blue-1 font-bold  z-0 text-xl -py-1 ${textColor}`}
      >
        {title}
      </p>
    </div>
  );
};

const piedDePage = () => {
  return (
    <div className="flex flex-row  px-2 space-x-2">
      <div className="h-6 w-6 bg-uimm-gray-2"></div>
      <div className=" opacity-70 w-full  flex-col flex justify-around space-y-1 h-full [&>div]:rounded-md ">
        <div className="h-[2px] w-[94%] bg-uimm-gray-2"></div>
        <div className="h-[2px] w-[94%] bg-uimm-gray-2"></div>
        <div className="h-[2px] w-[94%] bg-uimm-gray-2"></div>
        <div className="h-[2px] w-[80%] bg-uimm-gray-2"></div>
      </div>
    </div>
  );
};

const imgText = (title: string, containerClasses: string, little?: boolean) => {
  return (
    <div
      className={`flex flex-row items-center justify-center rounded-md  mt-2 px-2 border border-uimm-gray-2 space-x-2 ${containerClasses}`}
    >
      <LittleFakeImage size={little ? 20 : 30} />
      {cadre(
        title,
        "bg-none",
        little ? "text-shadow-gray-2 !text-sm" : "text-shadow-gray-2",
        "bg-uimm-gray-2",
        "w-[94%]",
        little ? "h-6 !mt-0" : "h-10 !mt-0",
        little ? 1 : 2
      )}
    </div>
  );
};

const header = () => {
  return (
    <div className="border rounded-md relative min-w-[80%] h-8 border-uimm-greydisable">
      <div className="h-1 rounded-md absolute top-[43%] left-2 w-1/2  bg-uimm-greydisable"></div>
    </div>
  );
};

export const Free_page_1 = ({
  setPageType,
  pageType,
  index,
}: {
  setPageType: Dispatch<SetStateAction<number | undefined>>;
  index: number;
  pageType: number | undefined;
}) => {
  return (
    <div
      onClick={() => setPageType(0)}
      className={`border-2 flex bg-uimm-white flex-col mx-auto cursor-pointer px-3 hover:grayscale-0 w-80 py-2 ${
        pageType === 0
          ? "border-black border-3 grayscale-0"
          : "border-uimm-gray-2 grayscale-[40%]"
      }`}
    >
      {header()}
      {title("Titre de la page")}
      {cadre(
        "Cadre 1",
        "bg-uimm-blue-1",
        "text-shadow-blue-1",
        "bg-uimm-greydisable",
        "w-[94%]",
        "h-16",
        4
      )}
      {cadre(
        "Cadre 2",
        "bg-uimm-blue-3",
        "text-shadow-blue-3",
        "bg-uimm-greydisable",
        "w-[94%]",
        "h-20 !mt-1",
        5
      )}
      <div className="relative mt-4">
        <FakeImage />
        <p className="text-shadow-gray-2 absolute inset-0 flex items-center justify-center font-bold  text-xl -py-1">
          Image
        </p>
      </div>
      {cadre(
        "Cadre 3",
        "bg-none",
        "text-shadow-gray-2",
        "bg-uimm-gray-2",
        "w-[94%]",
        "h-16 !mt-0",
        4
      )}
      {piedDePage()}
    </div>
  );
};

const Free_page_2 = ({
  setPageType,
  pageType,
  index,
}: {
  setPageType: Dispatch<SetStateAction<number | undefined>>;
  index: number;
  pageType: number | undefined;
}) => {
  return (
    <div
      onClick={() => setPageType(1)}
      className={`border-2 flex flex-col mx-auto bg-uimm-white cursor-pointer px-3 hover:grayscale-0 w-80 py-2 ${
        pageType === 1
          ? "border-black border-3 grayscale-0"
          : "border-uimm-gray-2 grayscale-[40%]"
      }`}
    >
      {header()}
      {title("Titre de la page")}
      <div className="flex flex-row justify-around w-full space-x-2 items-center">
        {cadre(
          "Cadre 1",
          "bg-uimm-blue-1",
          "text-shadow-blue-1",
          "bg-uimm-greydisable",
          "w-[90%]",
          "h-36",
          12
        )}
        {cadre(
          "Cadre 2",
          "bg-uimm-blue-3",
          "text-shadow-blue-3",
          "bg-uimm-greydisable",
          "w-[90%]",
          "h-36",
          14
        )}
      </div>
      <div className="relative mt-4">
        <FakeImage />
        <p className="text-shadow-gray-2 absolute inset-0 flex items-center justify-center font-bold  text-xl -py-1">
          Image
        </p>
      </div>
      {cadre(
        "Cadre 3",
        "bg-none",
        "text-shadow-gray-2",
        "bg-uimm-gray-2",
        "w-[94%]",

        "h-16 !mt-1",
        4
      )}
      {piedDePage()}
    </div>
  );
};

const Free_page_3 = ({
  setPageType,
  pageType,
  index,
}: {
  setPageType: Dispatch<SetStateAction<number | undefined>>;
  index: number;
  pageType: number | undefined;
}) => {
  return (
    <div
      onClick={() => setPageType(2)}
      className={`border-2 flex flex-col mx-auto bg-uimm-white cursor-pointer px-3 hover:grayscale-0 w-80 py-2 ${
        pageType === 2
          ? "border-black border-3 grayscale-0"
          : "border-uimm-gray-2 grayscale-[40%]"
      }`}
    >
      {header()}
      {title("Titre de la page")}
      {cadre(
        "Cadre 1",
        "bg-uimm-blue-1",
        "text-shadow-blue-1",
        "bg-uimm-greydisable",
        "w-[94%]",
        "h-12 ",
        3
      )}
      {cadre(
        "Cadre 2",
        "bg-none",
        "text-shadow-gray-2",
        "bg-uimm-gray-2",
        "w-[94%]",

        "h-10 !mt-1",
        2
      )}
      {imgText("Cadre 3", "mt-0")}
      {imgText("Cadre 4", " mt-1")}
      {imgText("Cadre 5", " mt-1")}
      {imgText("Cadre 5", " mt-1 mb-4")}
      {piedDePage()}
    </div>
  );
};

const Free_page_4 = ({
  setPageType,
  pageType,
  index,
}: {
  setPageType: Dispatch<SetStateAction<number | undefined>>;
  index: number;
  pageType: number | undefined;
}) => {
  return (
    <div
      onClick={() => setPageType(3)}
      className={`border-2 flex flex-col mx-auto bg-uimm-white cursor-pointer px-3 hover:grayscale-0 w-80 py-2 ${
        pageType === 3
          ? "border-black border-3 grayscale-0"
          : "border-uimm-gray-2 grayscale-[40%]"
      }`}
    >
      {header()}
      {title("Titre de la page")}
      <div className="relative mt-4 mb-5">
        <FakeImageLong />
        <p className="text-shadow-gray-2 absolute inset-0 flex items-center justify-center font-bold text-xl -py-1">
          Image
        </p>
      </div>
      {piedDePage()}
    </div>
  );
};

export const Little_Free_page_1 = () => {
  return (
    <div
      className={`border flex bg-uimm-white flex-col cursor-pointer px-1.5  w-52 py-1 border-uimm-gray-2 `}
    >
      {header()}
      {title("Titre de la page", true)}
      {cadre(
        "Cadre 1",
        "bg-uimm-blue-1",
        "text-shadow-blue-1 !text-sm",
        "bg-uimm-greydisable",
        "w-[47%]",
        "h-10",
        2
      )}
      {cadre(
        "Cadre 2",
        "bg-uimm-blue-3",
        "text-shadow-blue-3 !text-sm",
        "bg-uimm-greydisable",
        "w-[47%]",
        "h-10 !mt-0.5",
        2
      )}
      <div className="relative mt-2">
        <FakeImage />
        <p className="text-shadow-gray-2 absolute inset-0 flex items-center justify-center font-bold text-sm -py-0.5">
          Image
        </p>
      </div>
      {cadre(
        "Cadre 3",
        "bg-none",
        "text-shadow-gray-2 !text-sm",
        "bg-uimm-gray-2",
        "w-[47%]",
        "h-8 !mt-0",
        2
      )}
      {piedDePage()}
    </div>
  );
};

export const Little_Free_page_2 = () => {
  return (
    <div
      className={`border flex flex-col bg-uimm-white cursor-pointer px-1.5  w-52 py-1 border-uimm-gray-2 `}
    >
      {header()}
      {title("Titre de la page", true)}
      <div className="flex flex-row justify-around w-full space-x-1 items-center">
        {cadre(
          "Cadre 1",
          "bg-uimm-blue-1",
          "text-shadow-blue-1 !text-sm ",
          "bg-uimm-greydisable",
          "w-[45%]",
          "h-10",
          2
        )}
        {cadre(
          "Cadre 2",
          "bg-uimm-blue-3",
          "text-shadow-blue-3 !text-sm ",
          "bg-uimm-greydisable",
          "w-[45%]",
          "h-10",
          2
        )}
      </div>
      <div className="relative mt-2">
        <FakeImage />
        <p className="text-shadow-gray-2 absolute inset-0 flex items-center justify-center font-bold text-sm -py-0.5">
          Image
        </p>
      </div>
      {cadre(
        "Cadre 3",
        "bg-none",
        "text-shadow-gray-2 !text-sm",
        "bg-uimm-gray-2",
        "w-[47%]",
        "h-8 !mt-0.5",
        2
      )}
      {piedDePage()}
    </div>
  );
};

export const Little_Free_page_3 = () => {
  return (
    <div
      className={`border flex flex-col bg-uimm-white cursor-pointer px-1.5  w-56 py-1 border-uimm-gray-2 `}
    >
      {header()}
      {title("Titre de la page", true)}
      {cadre(
        "Cadre 1",
        "bg-uimm-blue-1",
        "text-shadow-blue-1 !text-sm",
        "bg-uimm-greydisable",
        "w-[47%]",
        "h-6",
        1.5
      )}
      {cadre(
        "Cadre 2",
        "bg-none",
        "text-shadow-gray-2 !text-sm",
        "bg-uimm-gray-2",
        "w-[47%]",
        "h-5 !mt-0.5",
        1
      )}
      {imgText("Cadre 3", "!mt-0", true)}
      {imgText("Cadre 4", "!mt-0.5", true)}
      {imgText("Cadre 5", "!mt-0.5", true)}
      {imgText("Cadre 6", "!mt-0.5 mb-1", true)}
      {piedDePage()}
    </div>
  );
};

export const Little_Free_page_4 = () => {
  return (
    <div
      className={`border flex flex-col bg-uimm-white cursor-pointer px-1.5  w-56 py-1 border-uimm-gray-2 `}
    >
      {header()}
      {title("Titre de la page", true)}
      <FakeImageLong />
      {piedDePage()}
    </div>
  );
};
