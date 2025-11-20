import { DropdownOptionIcon } from "@/interfaces/dropdownOptionInterface";
import { DropdownIconProps } from "@/interfaces/dropdownPropsInterface";
import React, { useEffect, useState } from "react";
import { MdArrowDropDown } from "react-icons/md";
import { Check } from "../../../../public/icons/Check";
import DropdownActions from "./DropdownActions";
import ChildrenLoader from "@/components/(dashboard)/Modal/Create/Loader/ChildrenLoader";

/**
 * Composant fonctionnel DropdownIcon
 * @param param0
 * @returns
 */
const DropdownIcon: React.FC<DropdownIconProps> = ({
  isOpen,
  onToggle,
  width,
  options,
  label,
  handleOptionClick,
  setFilter,
  showLabel = true,
  bigFilter,
  loading,
  defaultConfig,
  setOpenDropdown,
}) => {
  const [isSelectedState, setIsSelectedState] = useState<
    number[] | undefined
  >();
  useEffect(() => {
    // Find in the defaultConfig if an option is selected
    if (defaultConfig !== undefined && defaultConfig !== null) {
      const indexArray: number[] = [];
      // Iterate over each options values to find matches
      options?.forEach((value, index: number) => {
        if (label == "Produits") {
          if (!(defaultConfig instanceof Array)) {
            defaultConfig = [defaultConfig] as any;
          }
          (defaultConfig as any).forEach(
            (config: { key: string; value: string }) => {
              // Custom case for key is_custom, check if value exist and match actual label
              if (config.key == "is_custom") {
                if (
                  config.value == "true" &&
                  (value.nom == "Sur mesure" || value.nom == "Du sur mesure")
                ) {
                  indexArray.push(index);
                } else if (config.value == "false" && value.nom == "Standard") {
                  indexArray.push(index);
                }
              } else if (
                config.key == "accreditation_month_duration" &&
                value.nom == "Habilitation"
              ) {
                indexArray.push(index);
              } else if (
                config.key == "is_accreditation" &&
                value.nom == "Au moins une habilitation"
              ) {
                indexArray.push(index);
              }
            }
          );
          // Else check each property of the options to see if they are include in the defaultConfig
        } else {
          const isInclude = Object.values(value).some((property) => {
            if (label == "Site") {
              property = property.toString().replace(",", "/");
            }
            if (
              defaultConfig.value == undefined ||
              defaultConfig.value == null
            ) {
              return false;
            }
            // Specific gestion to not lowercase the sites
            let lowercaseProperty;
            if (label !== "Site") {
              lowercaseProperty = property.toString().toLowerCase();
            } else {
              lowercaseProperty = property.toString().replace(",", "/");
            }
            return defaultConfig.value.includes(lowercaseProperty as never);
          });

          if (isInclude) {
            indexArray.push(index);
          }
        }
      });
      // Apply the modification
      setIsSelectedState([...indexArray] as any);
    } else {
      setIsSelectedState(undefined);
    }
  }, [defaultConfig]);

  /**
   * Détermine si le menu déroulant doit faire défiler les options
   */
  const shouldScroll = options !== undefined ? options.length > 5 : false;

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
    } else {
      /**
       * Sinon, utilise setFilter pour définir le filtre avec le nom de l'option sélectionnée
       */
      console.log(
        "un problème est survenu, handleOptionClick ne semble pas initialisé"
      );
    }
  };
  const handleDropdownAction = (index: number) => {
    // resetFilters();
    handleOptionClick !== undefined
      ? handleOptionClick({
          id: index,
          nom:
            options !== undefined && options[index] !== undefined
              ? options[index].nom
              : "",
        })
      : null;
  };
  /**
   * Rendu du composant
   */
  return (
    <div className="relative flex flex-row items-center justify-start space-x-2">
      {/* Affiche l'étiquette du menu déroulant si showLabel est vrai */}
      {showLabel && (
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
                className={`font-normal  text-start text-xs lg:text-sm ${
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
              className={`font-normal  text-start text-xs lg:text-sm ${
                isSelectedState !== undefined && isSelectedState.length > 0
                  ? " !font-bold"
                  : null
              }`}
            >
              {label}
            </span>
          )}
          <MdArrowDropDown className="w-3 h-3 lg:w-5 lg:h-5 cursor-pointer" />
        </button>
      )}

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
            className={`absolute top-full ${
              showLabel ? "mt-1" : "mt-2"
            } bg-uimm-gray-3 backdrop-blur-sm backdrop -left-[30%] rounded-lg shadow-sm z-30 shadow-uimm-gray-1 ${width} overflow-y-hidden`}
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
            
              {loading == undefined || (loading !== undefined && !loading) ? (
                <ul>
                  {/* Itère sur les options pour les afficher dans la liste */}

                  {options?.map((option, index) => (
                    <li
                      key={index}
                      className="hover:bg-uimm-gray-1/10 cursor-pointer p-2"
                      onClick={(e) => {
                        e.stopPropagation(), handleClick(option, index);
                      }}
                    >
                      {option.icon && (
                        <div className="flex flex-row items-center justify-between">
                          <span className="flex flex-row items-center space-x-2">
                            {/* Affiche l'icône de l'option */}
                            {option.icon}

                            {/* Affiche le nom de l'option */}
                            <span className=" !text-sm text-uimm-gray-1 xl:text-lg pl-1 min-w-24">
                              {option.nom}
                            </span>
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
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="min-h-16">
                  <ChildrenLoader />
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default DropdownIcon;
