"use client";
import { DropdownOptionIcon } from "@/interfaces/dropdownOptionInterface";
import { DropdownIconProps } from "@/interfaces/dropdownPropsInterface";
import React, { useEffect, useState } from "react";
import { MdArrowDropDown } from "react-icons/md";
import { Check } from "../../../../public/icons/Check";

/**
 * Composant fonctionnel DropdownUniq
 * @param param0
 * @returns
 */
const DropdownUniq: React.FC<DropdownIconProps> = ({
  isOpen,
  onToggle,
  width,
  options,
  label,
  handleOptionClick,
  simple,
  defaultConfig,
  setOpenDropdown,
}) => {
  const [isSelectedState, setIsSelectedState] = useState<
    number[] | undefined | number
  >(simple ? undefined : []);
  /**
   * Détermine si le menu déroulant doit faire défiler les options
   */
  const shouldScroll = options !== undefined ? options.length > 5 : false;
  useEffect(() => {
    // Find in the defaultConfig if an option is selected
    if (defaultConfig !== undefined && defaultConfig !== null) {
      const indexArray: number[] = [];
      // Iterate over each options values to find matches
      options?.forEach((value, index: number) => {
        const isInclude = Object.values(value).some((property) => {
          if (label == "Durée") {
            if (property instanceof Array) {
              return property[0] == defaultConfig.value[0];
            }
          }
          return defaultConfig.value.includes(property.toString() as never);
        });
        if (isInclude) {
          indexArray.push(index);
        }
      });
      // Apply the modification
      if (simple) {
        setIsSelectedState(indexArray[0] as any);
      } else {
        setIsSelectedState(indexArray as any);
      }
    } else {
      setIsSelectedState(undefined);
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
      handleOptionClick(option);

      let newIsSelectedState: number[];
      if (!simple) {
        if (
          isSelectedState !== undefined &&
          Array.isArray(isSelectedState) &&
          isSelectedState?.includes(index)
        ) {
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
      } else {
        setIsSelectedState((prev) => {
          
          return prev == index || (Array.isArray(prev) && prev.includes(index))
            ? undefined
            : index;
        });
      }
    } else {
      /**
       * Sinon, utilise setFilter pour définir le filtre avec le nom de l'option sélectionnée
       */
      console.log(
        "un problème est survenu, handleOptionClick ne semble pas initialisé"
      );
    }
  };

  /**
   * Rendu du composant
   */
  return (
    <div className="relative flex flex-row items-center justify-start space-x-2">
      {/* Affiche l'étiquette du menu déroulant */}
      <button
        className="flex"
        onClick={(e) => {
          e.preventDefault(), onToggle();
        }}
      >
        <span
          className={`font-normal  text-start text-xs lg:text-sm ${
            isSelectedState !== undefined &&
            !simple &&
            (isSelectedState as []).length > 0
              ? " !font-bold"
              : null
          }
          ${isSelectedState !== undefined && simple ? " !font-bold" : null}
          `}
        >
          {label}
        </span>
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
            className={`absolute top-full z-30 mt-1 bg-uimm-gray-3 rounded-lg shadow-md shadow-uimm-gray-1 ${width} overflow-y-hidden`}
          >
            <div
              className={`${shouldScroll ? "overflow-y-auto" : ""} rounded-lg`}
              style={{ maxHeight: shouldScroll ? "180px" : "auto" }}
            >
              <ul>
                {/* Itère sur les options pour les afficher dans la liste */}
                {options?.map((option, index) => (
                  <li
                    key={index}
                    className="hover:bg-uimm-gray-1/10 cursor-pointer px-3 py-2"
                    onClick={() => handleClick(option, index)}
                  >
                    <div className="flex flex-row items-center justify-between">
                      <div className="flex flex-row items-center space-x-2">
                        {/* Affiche le nom de l'option */}
                        <span className="font-semibold">{option.nom}</span>
                      </div>
                      {isSelectedState !== undefined &&
                      !simple &&
                      Array.isArray(isSelectedState) &&
                      isSelectedState.length > 0 ? (
                        isSelectedState.includes(index) ? (
                          <Check width={14} height={14} className="mt-1 ml-3" />
                        ) : (
                          <div className="w-[14px] h-[12px] mt-1 ml-3"></div>
                        )
                      ) : simple && isSelectedState === index ? (
                        <Check width={14} height={14} className="mt-1 ml-3" />
                      ) : (
                        <div className="w-[14px] h-[14px] mt-1 ml-3"></div>
                      )}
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

export default DropdownUniq;
