import { Dispatch, SetStateAction } from "react";
import { MdClose } from "react-icons/md";

export default function ConfirmHoursDuration({
  isOpen,
  setIsOpen,
  valideChange,
}: {
  isOpen: {
    isOpen: boolean;
    validation: boolean;
  };
  setIsOpen: Dispatch<
    SetStateAction<{
      isOpen: boolean;
      validation: boolean;
    }>
  >;
  valideChange: Function;
}) {
  return (
    <div
      className={` min-h-[calc(100vh+5rem)] h-full  w-screen  overflow-y-auto fixed items-center z-20  -top-5 left-0 justify-center bg-uimm-gray-1/70`}
    >
      <div
        className={`min-h-[100%] translate-x-2 grid place-items-center !overflow-auto h-full  w-full relative z-50`}
      >
        <div
          className={` grid  bg-uimm-white h-auto w-[400px] lg:w-[800px] mx-auto rounded-md  p-4 `}
        >
          <div className="flex flex-row items-center justify-between w-full">
            <h2 className="text-lg font-semibold">
              Indiquer les durées en heures
            </h2>
            <button
              type="button"
              onClick={() =>
                setIsOpen({ isOpen: false, validation: isOpen.validation })
              }
            >
              <MdClose className="w-5 h-5" />
            </button>
          </div>
          <p className="p-2">
            Attention, si vous éditez la durée en heures, la durée en ¼, ½ et
            journées ne sera plus affichée.<br></br>
            Privilégiez cette modalité pour les modules à planification
            particulière.
          </p>

          <div className="flex justify-between space-x-4">
            <button
              onClick={() =>
                setIsOpen({ isOpen: false, validation: isOpen.validation })
              }
              className={`p-3 mt-4 bg-uimm-blue-1 w-52 text-center  text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30 cursor-pointer 
                               `}
            >
              Annuler
            </button>
            <button
              onClick={() => valideChange()}
              className={`p-3 mt-4 bg-uimm-blue-1 w-52 text-center  text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30 cursor-pointer 
                               `}
            >
              Valider
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
