import { Dispatch, SetStateAction } from "react";
import { MdClose } from "react-icons/md";

const HandleValidateUpdateModal = ({
  setIsOpen,
  setBlockRequest,
  setShowModalSave,
}: {
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  setBlockRequest: Dispatch<SetStateAction<boolean>>;
  setShowModalSave: Function;
}) => {
  return (
    <div
      className={` min-h-[calc(100vh+5rem)] h-full  w-screen  overflow-y-auto fixed items-center z-10  -top-5 left-0 justify-center bg-uimm-gray-1/70`}
    >
      <div
        className={`min-h-[100%] translate-x-2 grid place-items-center !overflow-auto h-full  w-full relative z-50`}
      >
        <div
          className={` grid  bg-uimm-white h-auto w-[500px] lg:w-[500px] mx-auto rounded-md  p-4 `}
        >
          <div className="flex flex-row items-center justify-between w-full">
            <h2 className="text-lg font-semibold">Valider vos modifications</h2>

            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
              }}
            >
              <MdClose className="w-5 h-5" />
            </button>
          </div>
          <p className="p-2 text-center">
            Certains des champs dépassent la limite autorisé de caractères.
            <br></br>
            Êtes-vous sur de vouloir valider ?
          </p>
          <div className="flex flex-row items-center justify-between mt-4">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className={`p-3 bg-uimm-blue-1 w-32   text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30 cursor-pointer ${
                false
                  ? "opacity-50 cursor-default hover:shadow-none hover:bg-uimm-blue-1"
                  : ""
              }`}
            >
              Annuler
            </button>
            <button
              type="submit"
              onClick={() => {
                setIsOpen(false),
                  setBlockRequest(false),
                  setShowModalSave(true);
              }}
              className={`p-3 bg-uimm-blue-1 w-32  text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30 cursor-pointer ${
                false
                  ? "opacity-50 cursor-default hover:shadow-none hover:bg-uimm-blue-1"
                  : ""
              }`}
            >
              Valider
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HandleValidateUpdateModal;
