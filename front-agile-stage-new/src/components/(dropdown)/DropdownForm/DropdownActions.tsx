import React, { useEffect } from "react";
import { DropdownOptionIcon } from "@/interfaces/dropdownOptionInterface";

interface DropdownActionsProps {
  options: DropdownOptionIcon[];
  isSelectedState: number[];
  setIsSelectedState: React.Dispatch<
    React.SetStateAction<number[] | undefined>
  >;
  handleDropdownAction: Function;
}

const DropdownActions: React.FC<DropdownActionsProps> = ({
  options,
  isSelectedState,
  setIsSelectedState,
  handleDropdownAction,
}) => {
  const handleSelectAll = () => {
    if (isSelectedState.length !== options.length) {
      // Sélectionner tous les éléments
      const allIndexes = options.map((index, idx) => {
        handleDropdownAction(index);
        return idx;
      });
      setIsSelectedState(allIndexes);
    }
    handleDropdownAction();
  };

  const handleDeselectAll = () => {
    // Désélectionner tous les éléments
    const allIndexes = isSelectedState.map((index) =>
      handleDropdownAction(index)
    );

    setIsSelectedState([]);
  };

  return (
    <div className="flex flex-row underline pt-3 px-2 pb-1 text-md justify-between w-full">
      {/* Bouton Tout sélectionner */}
      <button
        className={`${
          isSelectedState.length === options.length
            ? "opacity-50 cursor-not-allowed"
            : ""
        }`}
        onClick={handleSelectAll}
        disabled={isSelectedState.length === options.length}
      >
        Tout sélectionner
      </button>

      {/* Bouton Tout désélectionner */}
      <button
        className={`${
          isSelectedState.length === 0 ? "opacity-50 cursor-not-allowed" : ""
        }`}
        onClick={handleDeselectAll}
        disabled={isSelectedState.length === 0}
      >
        Tout désélectionner
      </button>
    </div>
  );
};

export default DropdownActions;
