import Link from "next/link";
import { MdClose } from "react-icons/md";

export default function ModifContentAlert({
  isOpen,
  setIsOpen,
  linkName,
}: {
  isOpen: boolean;
  setIsOpen: Function;
  linkName: string;
}) {
  if (isOpen)
    return (
      <div
        className={` min-h-[calc(100vh+5rem)] h-full  w-screen  overflow-y-auto fixed items-center z-10  -top-5 left-0 justify-center bg-uimm-gray-1/70`}
      >
        <div
          className={`min-h-[100%] translate-x-2 grid place-items-center !overflow-auto h-full  w-full relative z-50`}
        >
          <div
            className={` grid  bg-uimm-white h-auto w-[400px] lg:w-[800px] mx-auto rounded-md  p-4 `}
          >
            <div className="flex flex-row items-center justify-between w-full">
              <h2 className="text-lg font-semibold">Modifier un contenu</h2>
              <button type="button" onClick={() => setIsOpen(false)}>
                <MdClose className="w-5 h-5" />
              </button>
            </div>
            <p className="p-2">
              Attention, vous vous apprêtez à aller modifier ce contenu. Vous
              devrez le ré-importer dans cet assemblage pour l’utiliser dans sa
              nouvelle version.<br></br> Les assemblages précédemment construits
              utiliseront toujours la version qui y avait été ajoutée.
            </p>
            <div className="flex justify-center space-x-4">
              <button
                type="submit"
                onClick={() => setIsOpen(false)}
                className={`p-3 mt-4 bg-uimm-white border-uimm-blue-1 border w-52 text-uimm-blue-1 font-semibold rounded-md  hover:shadow-md hover:shadow-uimm-gray-1/30 cursor-pointer ${
                  false ? "opacity-50 cursor-default hover:shadow-none " : ""
                }`}
              >
                Annuler
              </button>
              <Link
                href={linkName}
                className={`p-3 mt-4 bg-uimm-blue-1 w-52 text-center  text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30 cursor-pointer ${
                  false
                    ? "opacity-50 cursor-default hover:shadow-none hover:bg-uimm-blue-1"
                    : ""
                }`}
              >
                Continuer
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  return null;
}
