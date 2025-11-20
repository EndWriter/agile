import { Dispatch, SetStateAction } from "react";
import { CtaPlusIcon } from "../../../../public/icons/CtaPlusIcon";

export default function AddSidebarElement({
  id,
  type,
  setShowAddElementModal,
  isActive,
}: {
  id: number;
  type: string;
  setShowAddElementModal: Dispatch<SetStateAction<boolean>>;

  isActive: boolean;
}) {
  if (isActive) {
    return (
      <>
        <button
          onClick={() => setShowAddElementModal(true)}
          className={`absolute inset-x-0 transition-opacity duration-200 delay-100 -bottom-0 opacity-0 group-hover/father:opacity-100 cursor-pointer`}
        >
          <div
            className={`group-hover/father:flex group-hover/father:delay-400 hidden w-full bg-white items-center justify-start h-[1px] relative mt-1`}
          >
            <div className="absolute inset-0 flex items-center justify-start">
              <div className="w-5 h-5 bg-white border-2 border-gray-500 rounded-full flex items-center justify-center">
                <CtaPlusIcon className="w-3 h-3 text-gray-700" />
              </div>
            </div>
          </div>
        </button>
      </>
    );
  }
  return null;
}
