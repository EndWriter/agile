import { DropdownOptionIcon } from "@/interfaces/dropdownOptionInterface";
import { DropdownIconProps } from "@/interfaces/dropdownPropsInterface";
import React, { useEffect, useState } from "react";
import { MdArrowDropDown } from "react-icons/md";
import { Check } from "../../../../public/icons/Check";
import DropdownActions from "./DropdownActions";

/**
 * Composant fonctionnel DropdownText
 * @param param0
 * @returns
 */
const DropdownText: React.FC<DropdownIconProps> = ({
  isOpen,
  onToggle,
  width,
  options,
  label,
  abregeClassname,
  handleOptionClick,
  bigFilter,
  defaultConfig,
  setOpenDropdown,
}) => {
  const [isSelectedState, setIsSelectedState] = useState<number[] | undefined>(
    []
  );
  /**
   * Détermine si le menu déroulant doit faire défiler les options
   */
  const shouldScroll = options !== undefined ? options.length > 5 : false;
  useEffect(() => {
    // Find in the defaultConfig if an option is selected
    if (defaultConfig !== undefined && defaultConfig !== null) {
      const indexArray: number[] = [];
      // Iterate over each options values to find match
      options?.forEach((value, index: number) => {
        let isInclude = false;
        isInclude = Object.values(value).some((property) => {
          if (property !== null) {
            return (defaultConfig.value as any).includes(
              property.toString() as never
            );
          }
          return false; // If no match found, return false to stop the iteration
        });
        if (isInclude) {
          indexArray.push(index);
        }
      });

      // Apply the modification
      setIsSelectedState([...indexArray] as any);
    } else {
      setIsSelectedState([]);
    }
  }, [defaultConfig]);

  /**
   * Fonction appelée lors du clic sur une option
   * @param option
   */
  const handleClick = (option: DropdownOptionIcon, index: number) => {
    if (handleOptionClick) {
      /**
       * Si handleOptionClick est défini, l'appelle avec l'option sélectionnée
       */
      let newIsSelectedState: number[];
      if (isSelectedState !== undefined && isSelectedState?.includes(index)) {
        const indexFinded: number = isSelectedState.indexOf(index);
        indexFinded !== -1 ? isSelectedState.splice(indexFinded, 1) : null;
        newIsSelectedState = isSelectedState;
        setIsSelectedState(isSelectedState);
      } else {
        newIsSelectedState =
          isSelectedState !== undefined && Array.isArray(isSelectedState)
            ? isSelectedState
            : [];

        newIsSelectedState.push(index);
        setIsSelectedState(newIsSelectedState);
      }
      handleOptionClick(option);
    } else {
      /**
       * Sinon, utilise setFilter pour définir le filtre avec le nom de l'option sélectionnée
       */
      console.log(
        "un problème est survenu, handleOptionClick ne semble pas initialisé"
      );
    }
  };
  const handleDropdownAction = () => {
    // resetFilters();
  };
  /**
   * Rendu du composant
   */
  return (
    <div className="relative flex flex-row items-center justify-start space-x-2">
      {/* Affiche l'étiquette du menu déroulant */}
      <button
        className="flex"
        type="button"
        onClick={(e) => {
          e.preventDefault(), onToggle();
        }}
      >
        {bigFilter &&
        isSelectedState !== undefined &&
        isSelectedState?.length > 1 ? (
          <div className="group relative">
            <p
              className={`font-normal  w-auto min-w-52 text-start text-xs lg:text-sm ${
                isSelectedState !== undefined && isSelectedState.length > 0
                  ? " !font-bold"
                  : null
              }`}
            >
              ... ({isSelectedState.length})
            </p>
            <p className="group-hover:block !z-[999] text-black absolute hidden  border-2 w-auto min-w-32 -left-full border-uimm-gray-1 px-4 py-1 right-0 font-semibold  bg-white rounded-md top-full">
              {label}
            </p>
          </div>
        ) : (
          <span
            className={`font-normal w-auto text-start text-xs lg:text-sm ${
              isSelectedState !== undefined && isSelectedState.length > 0
                ? " !font-bold"
                : null
            }`}
          >
            {label}
          </span>
        )}
        {/* Icône pour ouvrir/fermer le menu déroulant */}
        <MdArrowDropDown className="w-3 h-3 lg:w-5 lg:h-5 cursor-pointer" />
      </button>

      {/* Affiche le menu déroulant si isOpen est vrai */}
      {isOpen && (
        <>
          <div
            className="fixed -top-[75vh] -left-1/2 w-[250vw] h-[250vh] bg-gray-900 bg-opacity-10 z-20"
            onClick={(e) => {
              e.stopPropagation(), setOpenDropdown(null);
            }}
          />
          <div
            className={`absolute top-full mt-1 z-30 bg-uimm-gray-3 rounded-lg shadow-md shadow-uimm-gray-1 ${width} overflow-y-hidden`}
          >
            <div
              className={`${shouldScroll ? "overflow-y-auto" : ""} rounded-lg`}
              style={{
                maxHeight:
                  shouldScroll && !bigFilter
                    ? "180px"
                    : bigFilter
                    ? "320px"
                    : "auto",
              }}
            >
              {/* {bigFilter ? (
                <DropdownActions
                  options={options !== undefined ? options : []}
                  setIsSelectedState={setIsSelectedState}
                  isSelectedState={
                    isSelectedState !== undefined ? isSelectedState : []
                  }
                  handleDropdownAction={handleDropdownAction}
                />
              ) : null} */}
              <ul>
                {/* Itère sur les options pour les afficher dans la liste */}
                {options?.map((option, index) => (
                  <li
                    key={index}
                    className="hover:bg-uimm-gray-1/10 cursor-pointer p-2"
                    onClick={() => handleClick(option, index)}
                  >
                    <div className="flex flex-row items-center justify-between">
                      <div className="flex flex-row items-center justify-between w-auto space-x-2">
                        {/* Affiche l'abrégé de l'option avec une classe CSS optionnelle */}
                        <span
                          className={`font-semibold xl:text-lg !text-sm ${abregeClassname}`}
                        >
                          {option.abrege}
                        </span>

                        {/* Affiche le nom complet de l'option */}
                        <span className="font-semibold min-w-32 xl:text-lg !text-sm text-uimm-gray-2">
                          {option.nom || option.abrege}
                        </span>
                        {isSelectedState !== undefined ? (
                          isSelectedState.includes(index) ? (
                            <Check
                              width={14}
                              height={14}
                              className="mt-1 ml-3"
                            />
                          ) : (
                            <div className="w-[14px] h-[12px] mt-1 ml-3"></div>
                          )
                        ) : (
                          <div className="w-[14px] h-[14px] mt-1 ml-3"></div>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default DropdownText;
