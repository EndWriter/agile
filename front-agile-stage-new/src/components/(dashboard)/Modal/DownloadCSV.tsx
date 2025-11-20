"use client";
import { MdClose } from "react-icons/md";
import { Download } from "../../../../public/icons/rowCrud/Download";
import { useState } from "react";
import { toast } from "react-toastify";
import ChildrenLoader from "./Create/Loader/ChildrenLoader";
import { CustomSimpleLoader } from "./Create/Loader/CustomSimpleLoader";
import { getNameByTab } from "@/utils/getNameByTab";
import { findTypeOf } from "@/utils/typeHandler/findTypeOf";

export default function DownloadCSV({
  isOpen,
  setIsOpen,
  tab,
}: {
  isOpen: boolean;
  setIsOpen: Function;
  tab: string;
}) {
  const [loading, setLoading] = useState<boolean>(false);

  const fetchCsv = async () => {
    setLoading(true);
    const type = findTypeOf(tab, true, true);
    try {
      const response = await fetch(
        `${process.env.NEXT_API_DOMAIN}api/csv/${type}`
      );
      if (!response.ok) {
        toast.error("Erreur lors de la récupération des éléments");
        return;
      }

      const blob = await response.blob();
      if (typeof window !== "undefined") {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = tab + "s" + "_agile.csv";
        document.body.appendChild(link);
        link.click();

        link.remove();
        window.URL.revokeObjectURL(url);
      }
    } catch (err) {
      toast.error("Erreur lors de la récupération des éléments");
    } finally {
      setLoading(false);
      setIsOpen(false);
    }
  };

  if (isOpen)
    return (
      <div
        className={` min-h-[calc(100vh+5rem)] h-full  w-screen  overflow-y-auto fixed items-center z-20  -top-5 left-0 justify-center bg-uimm-gray-1/70`}
      >
        <div
          className={`min-h-[100%] grid place-items-center !overflow-auto h-full  w-full relative z-50`}
        >
          <div
            className={` grid  bg-uimm-white h-auto w-[400px] lg:w-[800px] mx-auto rounded-md  p-4 `}
          >
            <div className="flex flex-row items-center justify-between w-full">
              <h2 className="text-lg font-semibold">
                Télécharger la liste des contenus
              </h2>
              <button type="button" onClick={() => setIsOpen(false)}>
                <MdClose className="w-5 h-5" />
              </button>
            </div>
            <p className="p-2">
              En cliquant sur ce bouton, vous pourrez télécharger cette liste
              sous forme de csv.
            </p>

            <div className="flex justify-center space-x-4">
              <button
                onClick={() => fetchCsv()}
                className={`p-3 mt-4 flex items-center justify-center flex-row space-x-1 bg-uimm-blue-1 min-w-52 text-center  text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30 cursor-pointer `}
              >
                {!loading ? (
                  <>
                    <Download
                      fillcolor="white"
                      className="w-6 h-6 -ml-1 text-white"
                    />
                    <p>Télécharger en csv</p>
                  </>
                ) : (
                  <CustomSimpleLoader className="w-6 h-6 text-white fill-uimm-blue-1" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  return null;
}
