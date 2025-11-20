"use client";
import { Edit } from "../../../../public/icons/rowCrud/Edit";
import iconSet from "../../../../public/fonts/selection.json";
import IcomoonReact from "icomoon-react";
import { ArchiveIcon } from "../../../../public/icons/etat/ArchiveIcon";
import { Dispatch, SetStateAction, useState } from "react";
import { User } from "next-auth";
import {
  ProductDataInterface,
  ProductExportDataInterface,
} from "@/interfaces/dataInterface";
import { useSession } from "next-auth/react";
import { toast } from "react-toastify";
import { getIconByTypeAndPage } from "@/utils/iconsFunctions";
import { formatDate } from "@/utils/date/formatDate";
import { getDomainImage } from "@/utils/getDomainImage";
import Tooltip from "@/utils/tooltip/tooltip";
import checkErrorAfterFetch from "@/utils/errorHandler/checkErrorAfterFetch";
import { getHeader } from "@/utils/fetch/getHeader";

export default function RenderPublicationRow({
  product,

  handleChangeExport,
  connectedUser,
  isEditable,
  activeExports,
}: {
  product: ProductExportDataInterface;
  handleChangeExport: (id: number, name: string) => void;
  connectedUser: User;
  isEditable: boolean;
  activeExports: string[];
}) {
  const [seeExports, setSeeExports] = useState<boolean>(false);

  const handleExportChange = async (name: string) => {
    if (!product) return;

    try {
      const response = await fetch(
        `${process.env.NEXT_API_DOMAIN}api/exports/update/${product.id}/${name}`,
        {
          headers: getHeader(connectedUser),
        }
      );

      const data = await response.json();
      const testResponse = checkErrorAfterFetch(response, data);
      if (response.ok && testResponse) handleChangeExport(product.id, name);
    } catch (error) {
      toast.error("Une erreur est survenue" + error, {
        toastId: "erreur export",
      });
      console.error("Erreur lors de la mise à jour de l'export:", error);
    }
  };
  return (
    <div className="grid w-[94vw] xl:w-auto space-y-2 xl:grid-cols-[60%_40%] 2xl:grid-cols-[55%_45%] ">
      <div className="h-[42px]  items-center 2xl:h-[32px] rounded-md space-x-2 bg-uimm-blue-3">
        <div className="flex   w-full  rounded-[4px]">
          <div className="flex 2xl:h-[32px]   items-center w-full">
            <div className="text-uimm-white flex flex-row items-center w-full font-bold px-2 py-1.5 rounded-lg">
              <div className="flex flex-row relative items-center w-full justify-between ">
                <span className="text-sm truncate group uppercase w-8 ">
                  {getIconByTypeAndPage("produit", product.type, "publie")}
                </span>
              </div>
              <div className="flex flex-row text-uimm-white relative items-center w-full justify-between ">
                <span className="text-sm truncate group w-32 ">
                  {product.short_title}
                </span>
              </div>
              <div className="flex flex-row text-uimm-white relative items-center pl-4 w-full justify-center ">
                <span className="text-sm truncate group w-32 ">
                  {product.title}
                </span>
              </div>
            </div>
            <div className="flex flex-row text-uimm-white items-center w-full font-bold px-2 py-1.5 rounded-lg">
              <div className="flex flex-row relative items-center w-full justify-center ">
                <span className="text-sm truncate group w-8">
                  {product.public_type}
                </span>
              </div>
            </div>
            <div className="flex flex-row text-uimm-white items-center w-full font-bold px-2 py-1.5 rounded-lg">
              <div className="flex flex-row relative items-center  justify-center w-8">
                <img
                  src={getDomainImage(product.domain) || "Non disponible"}
                  className="w-8 h-8"
                ></img>
              </div>
            </div>
            <div className="flex flex-row text-uimm-white items-center w-full font-bold px-2 py-1.5 rounded-lg">
              <div className="flex flex-row relative items-center w-full justify-center ">
                <span className="text-sm truncate group w-24">
                  {product.internal_code}
                </span>
              </div>
            </div>
            <div className="flex flex-row text-uimm-white items-center w-full font-bold px-2 py-1.5 rounded-lg">
              <div className="flex flex-row relative items-center w-full justify-center xl:justify-end ">
                <span className="text-sm text-right truncate group w-24">
                  {formatDate(product.last_modif)}
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={() => setSeeExports((prev) => !prev)}
            className="xl:hidden my-auto"
          >
            <Tooltip
              text={seeExports ? "Cacher les exports" : "Voir les exports"}
            >
              <IcomoonReact
                icon={seeExports ? "visibility-off" : "visibility-on"}
                iconSet={iconSet}
                className="w-6 h-6 mr-2 mb-0.5 my-auto text-uimm-white"
                color="#ffffff"
              />
            </Tooltip>
          </button>
        </div>
      </div>
      <div
        className={` ${
          !seeExports ? "opacity-0 h-0 xl:opacity-100  xl:h-auto" : ""
        }  w-full flex flex-row justify-around items-center`}
      >
        {activeExports !== null && activeExports.length > 0
          ? activeExports.map((name, index) => (
              <div key={index}>
                <input
                  onChange={() => handleExportChange(name)}
                  type="checkbox"
                  name={name}
                  className="checkbox "
                  checked={(product.exports as string[]).includes(name)}
                />
              </div>
            ))
          : null}
      </div>
    </div>
  );
}
