import { MdClose } from "react-icons/md";
import IcomoonReact from "icomoon-react";
import iconSet from "../../../../public/fonts/selection.json";
import { ProgrammeFormData } from "./formsModal";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

export default function ProgrammeSave({
  formData,
  isOpen,
  setIsOpen,
  user,
  addElement,
  type,
  dataSave,
  countOfPreEval,
  countOfExam,
}: {
  formData: ProgrammeFormData;
  isOpen: boolean;
  setIsOpen: Function;
  user: any;
  type: string;
  dataSave: any;
  addElement: (type: string) => void;
  countOfPreEval: number;
  countOfExam: number;
}) {
  const router = useRouter();

  if (type === "programme") {
    if (countOfExam != null && countOfPreEval != null) {
      if (countOfPreEval > 1) {
        toast.info(`Vous avez ${countOfPreEval} évaluations préformatives.`);
      } else if (countOfPreEval === 1) {
        toast.info(`Vous avez ${countOfPreEval} évaluation préformative.`);
      } else if (countOfPreEval === 0) {
        toast.info("Vous n'avez pas d'évaluations préformatives.", {
          autoClose: 8000,
        });
      }

      if (countOfExam > 1) {
        toast.info(`Vous avez ${countOfExam} examens.`);
      } else if (countOfExam === 1) {
        toast.info(`Vous avez ${countOfExam} examen.`);
      } else if (countOfExam === 0) {
        toast.info("Vous n'avez pas d'examen.", {
          autoClose: 8000,
        });
      }
    }
  }

  return (
    <div
      className={`min-h-[calc(100vh+5rem)] h-full w-screen overflow-y-auto fixed items-center z-10 -top-8 left-0 justify-center bg-uimm-gray-1/70 ${
        isOpen ? "flex" : "hidden"
      }`}
    >
      <div
        className={`min-h-full translate-x-2 grid top-12 place-items-start !overflow-auto h-full py-16 w-full relative z-50`}
      >
        <div
          className={`grid bg-uimm-white h-auto w-auto xl:w-[40%] mx-auto rounded-md py-4 px-6`}
        >
          <div className="flex flex-row mb-2 items-center justify-between w-full">
            <h2 className="text-lg font-semibold">
              Sauvegarder les modifications ?
            </h2>
            <button type="button" onClick={() => setIsOpen(false)}>
              <MdClose className="w-5 h-5" />
            </button>
          </div>
          <div className="flex justify-center">
            <div className="grid xl:flex xl:gap-3">
              <button
                onClick={() => addElement(type)}
                className={`p-3 bg-uimm-white mt-4 w-52 mx-auto text-uimm-blue-1 font-semibold border-2 border-uimm-blue-1 rounded-md hover:bg-uimm-gray-3 hover:shadow-md hover:shadow-uimm-gray-1/30 cursor-pointer`}
                disabled={false}
              >
                <IcomoonReact
                  icon="save"
                  iconSet={iconSet}
                  color="#199FE2"
                  className="w-[20px] h-[20px] mb-0.5 mr-1"
                />
                Enregistrer et quitter
              </button>
              <button
                onClick={() => router.push("/dashboard/" + type)}
                className={`p-3 bg-uimm-blue-1 mt-4 w-52 mx-auto text-uimm-gray-3 font-semibold border-2 border-uimm-blue-1 hover:border-uimm-corrige rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30 cursor-pointer`}
                disabled={false}
              >
                Quitter sans sauvegarder
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
