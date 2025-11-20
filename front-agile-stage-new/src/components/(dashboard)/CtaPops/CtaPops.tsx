import { CtaPlusIcon } from "../../../../public/icons/CtaPlusIcon";

const CtaPops = ({ setIsModalOpen }: { setIsModalOpen: Function }) => {
  return (
    <button
      onClick={() => {setIsModalOpen(true)}}
      className="fixed bottom-[2rem] right-[2rem] lg:bottom-[3.4rem] lg:right-[3rem] bg-uimm-blue-1 w-16 h-16 lg:w-20 lg:h-20 flex items-center justify-center rounded-full text-uimm-gray-3 text-4xl hover:bg-uimm-corrige shadow-md shadow-uimm-gray-1/70"
    >
      <CtaPlusIcon className="text-uimm-gray-3 w-5 h-5" />
    </button>
  );
};

export default CtaPops;
