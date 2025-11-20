import Link from "next/link";
import { BackArrow } from "../../../../public/icons/BackArrow";
import { CertificationIcon } from "../../../../public/icons/fiches/CertificationIcon";
import { History } from "../../../../public/icons/rowCrud/History";
import { getIconForAuteur } from "@/components/(dropdown)/DropdownContent/DropdownAuteur";
import { ValideIcon } from "../../../../public/icons/etat/ValideIcon";
import { Params } from "../../../../public/icons/Params";
import { Tri } from "../../../../public/icons/editor/Tri";
import { TriImage } from "../../../../public/icons/editor/TriImage";
import { Viewer } from "../../../../public/icons/editor/Viewer";
import { Bold } from "../../../../public/icons/editor/Bold";
import { Italic } from "../../../../public/icons/editor/Italic";
import { List } from "../../../../public/icons/editor/List";
import { AddFormation } from "../../../../public/icons/editor/AddFormation";
import { AddPage } from "../../../../public/icons/editor/AddPage";
import { Share } from "../../../../public/icons/Share";
import { Download } from "../../../../public/icons/rowCrud/Download";
import { Print } from "../../../../public/icons/Print";

export default function FormationEditorHeader({
  selectedDisplay,
  setSelectedDisplay,
}: {
  selectedDisplay: number;
  setSelectedDisplay: Function;
  selectedStyle: number;
  setSelectedStyle: Function;
  params: { tab: string; id: string };
}) {
  return (
    <div className="w-full space-y-[0.5px]">
      <div className="flex shadow-2xl shadow-black h-10 text-uimm-gray-1 bg-[#ffff] items-center px-8 w-full justify-between">
        <div className="flex space-x-4 ">
          <Link href={"/dahsboard/module"}>
            <BackArrow
              className="w-6 h-6 "
              // fillcolor={
              //   formation.status !== "valide" ? "#424242" : "#fff"
              // }
            />
          </Link>
          <CertificationIcon className="w-6  h-6 mt-[1px] text-uimm-gray-1" />
          <p className="font-semibold text-lg">CQPM Soudeur Industriel</p>
        </div>
        <div className="flex space-x-4">
          <p className="text-uimm-gray-2">Durée</p>
          <p className="font-semibold">91j</p>
        </div>
        <p className="font-semibold">543h</p>
        <div className="flex space-x-2">
          <p className="text-uimm-gray-2">Code Interne</p>
          <p className="font-semibold">BSTP40134</p>
        </div>
        <div className="flex space-x-2">
          <p className="text-uimm-gray-2">Code National</p>
          <p className="font-semibold">BSTP40134</p>
        </div>
        <div className="flex">
          <History className="w-6 h-6" />
          <p className="font-semibold">12 mars 2024</p>
        </div>
        {/* <div className="flex items-center space-x-2">
          <p className="text-uimm-gray-2">Auteur</p>
          {getIconForAuteur(4, false)}
        </div> */}
        <div className="flex space-x-2">
          <p className="text-uimm-gray-2">Client</p>
          <p className="font-semibold">La fonte Ardennaise</p>
        </div>
        <div className="flex space-x-8 ">
          <button>
            <ValideIcon className="w-6 h-6 text-uimm-green-1" />
          </button>
          <button>
            <Params className="w-6 h-6" />
          </button>
        </div>
      </div>
      <div className="flex shadow-md h-10 bg-white text-uimm-gray-1 items-center px-8 w-full justify-between">
        <div className="flex space-x-6 h-full items-center">
          <div className="flex space-x-4 ">
            <button onClick={() => setSelectedDisplay(0)}>
              <Tri
                className="w-6 h-6"
                fillcolor={selectedDisplay === 0 ? "#424242" : "#B4B4B4"}
              />
            </button>

            <button onClick={() => setSelectedDisplay(1)}>
              <TriImage
                className="w-6 h-6"
                fillcolor={selectedDisplay === 1 ? "#424242" : "#B4B4B4"}
              />
            </button>

            <button onClick={() => setSelectedDisplay(2)}>
              <Viewer
                className="w-6 h-6"
                fillcolor={selectedDisplay === 2 ? "#424242" : "#B4B4B4"}
              />
            </button>
          </div>
          <div className="w-[2px] h-[70%] my-auto bg-uimm-gray-2"></div>
          <div className="flex space-x-4 ">
            <button>
              <AddFormation className="w-6 h-6" />
            </button>

            <button>
              <AddPage className="w-6 h-6" />
            </button>
          </div>
          <div className="w-[2px] h-[70%] my-auto bg-uimm-gray-2"></div>

          <div className="flex space-x-4 ">
            <button>
              <Bold className="w-4 h-4" fillcolor="#E8E8E8" />
            </button>

            <button>
              <Italic className="w-4 h-4" fillcolor="#E8E8E8" />
            </button>
            <button>
              <List className="w-4 h-4" fillcolor="#E8E8E8" />
            </button>
          </div>
        </div>

        <div className="flex space-x-8 ">
          <button>
            <Share className="w-6 h-6" />
          </button>
          <button>
            <Download className="w-6 h-6" />
          </button>
          <button>
            <Print className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
