import { Dispatch, SetStateAction } from "react";
import { FaCircle, FaRegCircle, FaCheck } from "react-icons/fa6";

const ProgressSteps = ({
  isOpenStep,
  numberOfSteps,
  setCurrentStep,
  labels,
}: {
  isOpenStep: number;
  numberOfSteps: number;
  setCurrentStep: Dispatch<SetStateAction<number>>;
  labels?: string[];
}) => {
  return (
    <div className="flex items-center mx-auto my-auto !text-uimm-gray-1 ">
      {Array.from({ length: numberOfSteps }, (_, i) => (
        <div className="flex items-center" key={i}>
          <div className="relative group flex items-center text-xl">
            {isOpenStep > i ? (
              <button
                type="button"
                onClick={() => setCurrentStep(i)}
                className=""
              >
                <FaCircle className="text-uimm-green" />
              </button>
            ) : isOpenStep === i ? (
              <FaCircle className="text-uimm-blue-1 block my-auto" />
            ) : (
              <button
                type="button"
                onClick={() => setCurrentStep(i)}
                className="!text-uimm-gray-1 border-uimm-gray-1"
              >
                <FaRegCircle className="!text-uimm-gray-1 " color="#424242" />
              </button>
            )}
            {isOpenStep >= i && (
              <button
                type="button"
                onClick={() => setCurrentStep(i)}
                className=""
              >
                <FaCheck
                  style={{ stroke: "white", strokeWidth: "15" }}
                  className="absolute cursor-pointer text-sm font-bold text-uimm-white left-[3px] top-[3px] 2xl:top-[11px]"
                />
              </button>
            )}
            <p
              className={`text-[16px] hidden 2xl:block text-uimm-gray-2  px-2 py-1 mx-auto bottom-full max-w-[350px] h-auto whitespace-nowrap !z-[900]  rounded-md ${
                isOpenStep == i ? "!text-uimm-gray-1 font-semibold" : null
              }`}
            >
              {(labels as any)[i] ?? ""}
            </p>
            {labels && (
              <p
                onClick={() => setCurrentStep(i)}
                className="group-hover:block text-sm cursor-pointer text-uimm-gray-1 absolute hidden shadow-md left-1/2 transform -translate-x-1/2 border px-2 py-1 mx-auto bottom-full max-w-[350px] h-auto whitespace-nowrap !z-[900] bg-white rounded-md"
              >
                {labels[i]}
              </p>
            )}
          </div>
          {i !== numberOfSteps - 1 && (
            <svg height="20" className="my-auto w-12 2xl:w-16 mx-2">
              <line
                x1="0"
                y1="10.5"
                x2="50"
                y2="10.5"
                stroke={isOpenStep > i ? "#199fe2" : "#424242"}
                strokeWidth="1"
              />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
};

export default ProgressSteps;
