"use client";
import { SortIcon } from "../../../../public/icons/SortIcon";
import {
  ChangeEvent,
  Dispatch,
  SetStateAction,
  useEffect,
  useRef,
  useState,
} from "react";
import { MdClose, MdSearch } from "react-icons/md";
import CtaPops from "../CtaPops/CtaPops";
import DropdownDomaine from "@/components/(dropdown)/DropdownContent/DropdownDomaine";
import { User } from "next-auth";
import { useSession } from "next-auth/react";
import {
  ProductDataInterface,
  ProductExportDataInterface,
} from "@/interfaces/dataInterface";
import { useInView } from "react-intersection-observer";
import RenderPublicationRow from "./renderPublicationRow";
import IcomoonReact from "icomoon-react";
import iconSet from "../../../../public/fonts/selection.json";
import DropdownPublic from "@/components/(dropdown)/DropdownContent/DropdownPublic";
import { toast } from "react-toastify";
import findUserRights from "@/utils/user/findUserRights";
import checkErrorAfterFetch from "@/utils/errorHandler/checkErrorAfterFetch";
import { getHeader } from "@/utils/fetch/getHeader";
import { saveAs } from "file-saver";

export default function TablePublication({
  products,
  setData,
  isLoading,
  isEditable,
  filterConfig,
  sortConfig,
  setFilterConfig,
  setSortConfig,
  maxPaginationNumber,
  handleSortChange,
  handleFilterChange,
  inputSearchValue,
  setInputSearchValue,
  setPaginationNumber,
  resetFilters,
  maxElements,
}: {
  products: ProductDataInterface[];
  setData: Dispatch<SetStateAction<any>>;
  isLoading: boolean;
  isEditable: boolean;
  filterConfig: { key: string; value: string[] | number[] | boolean[] }[];
  sortConfig: {
    key: string;
    direction: string;
  } | null;
  maxPaginationNumber: number;
  setFilterConfig: Dispatch<
    SetStateAction<{ key: string; value: string[] | number[] | boolean[] }[]>
  >;
  setSortConfig: Dispatch<
    SetStateAction<{ key: string; direction: string } | null>
  >;
  handleSortChange: (key: string, state: string) => void;
  handleFilterChange: (key: string, value: string | number) => void;
  inputSearchValue: string;
  setInputSearchValue: Dispatch<SetStateAction<string>>;
  setPaginationNumber: Dispatch<SetStateAction<number>>;
  resetFilters: () => void;
  maxElements?: null | number;
}) {
  const [searchBarValue, setSearchBarValue] = useState<string>("");
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [activeExports, setActiveExports] = useState<string[]>([]);
  const handleDropdownClick = (dropdown: string) => {
    setOpenDropdown(openDropdown === dropdown ? null : dropdown);
  };
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);

  const searchInputRef = useRef<HTMLInputElement>(null);

  // Initialize the session to find the user
  const session = useSession();
  const connectedUser: User = session?.data?.user as User;

  isEditable = findUserRights(connectedUser, "publication");

  // Initialize the array of export to show
  // const activeExports = ["YPareo", "Site web", "Inter", "EDOF", "CARIF"];

  // Onscroll pagination
  const { ref, inView } = useInView({
    threshold: 0.5,
    initialInView: false,
  });

  useEffect(() => {
    setData((prev: []) => {
      return prev;
    });
  }, [products]);

  useEffect(() => {
    awaitFetchExports();
  }, []);

  useEffect(() => {
    // Detect if pagination number need to be update base on the element inView
    if (!isLoading && inView.valueOf()) {
      setPaginationNumber !== undefined
        ? setPaginationNumber((prev) => prev + 1)
        : null;
    }
  }, [inView, products]);

  const awaitFetchExports = async () => {
    const data = await fetchExports();
    setActiveExports(data);
  };

  const fetchExports = async () => {
    try {
      const response = await fetch(
        `${process.env.NEXT_API_DOMAIN}api/exports`,
        {
          headers: getHeader(connectedUser),
        }
      );

      const data = await response.json();
      const testResponse = checkErrorAfterFetch(response, data);
      if (response.ok && testResponse) {
        return data.content;
      } else return null;
    } catch (error) {
      toast.error("Une erreur est survenue" + error, {
        toastId: "erreur exports",
      });
      console.error("Erreur lors de la récupération des exports:", error);
    }
  };

  const handleInputSearchChange = (
    e: ChangeEvent<HTMLInputElement> | { target: { value: string } }
  ) => {
    const value = e.target.value;
    setSearchBarValue(value);

    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    debounceTimer.current = setTimeout(() => {
      setInputSearchValue?.(value);
    }, 500);
  };

  const handleChangeExport = (id: number, name: string) => {
    setData((prev: ProductExportDataInterface[]) => {
      // map on all products to update the exports
      return prev.map((product) => {
        if (product.id === id) {
          return {
            ...product,
            exports: product.exports.includes(name)
              ? product.exports.filter((element) => element !== name)
              : [...product.exports, name],
          };
        }
        return product;
      });
    });
  };

  // Function to download all the products by their exports
  const downloadElement = (name: string) => {
    console.log(name);
    if (name == "Site web") {
      toast.info("En cours de génération");
      fetchDownload("bgf/products", "fiches-diplomes.xlsx");
      return;
    } else if (name == "YPareo") {
      toast.info("En cours de génération");
      fetchDownload("catalog/zip", "catalogue.zip");
    } else if (name == "Inter") {
      toast.info("En cours de génération");
      fetchDownload("inter/csv", "export-inter.csv");
    }
    toast.info("En cours d'implémentation");
  };

  // Function to fetch downloadle site web / a adapter aux autres
  const fetchDownload = async (url: string, name: string) => {
    try {
      const response = await fetch(
        `${process.env.NEXT_API_DOMAIN}api/export/${url}`,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${connectedUser.token}`,
          },
        }
      );

      const file = await response.blob();
      if (response.ok) {
        saveAs(file, name);
      } else return null;
    } catch (error) {
      toast.error("Une erreur est survenue" + error, {
        toastId: "erreur exports",
      });
      console.error("Erreur lors de la récupération des exports:", error);
    }
  };

  return (
    <div className="grid  mt-4">
      <div className="px-2 lg:px-4 pb-4 space-y-4  ">
        <div className="pt-1 lg:pt-4">
          <div className=" ">
            <div className="xl:fixed   top-12 xl:top-0 pl-0 pt-4 bg-uimm-fond z-10 pb-4 pr-4 w-[calc(100vw-99px)] text-sm">
              <div className="flex flex-row w-full items-center gap-2">
                <div className={` bg-white w-full rounded-lg z-10 h-8 mb-4`}>
                  <input
                    ref={searchInputRef}
                    type="text"
                    name="search"
                    className={` p-2 py-2 border-[0.2px] rounded-[4px]   h-full transition-all w-full font-semibold text-base shadow-lg focus-visible:outline-none border-black`}
                    onChange={handleInputSearchChange}
                    value={searchBarValue}
                    placeholder="Rechercher un titre, un abrégé, un code national ou interne"
                  ></input>
                </div>
                <button
                  disabled={
                    // Check if any filter or search is active
                    inputSearchValue !== undefined &&
                    typeof inputSearchValue == "string" &&
                    inputSearchValue.length > 0
                      ? false
                      : filterConfig?.length !== undefined &&
                        filterConfig?.length !== null
                      ? false
                      : true
                  }
                  type="button"
                  onClick={() => {
                    setSearchBarValue("");
                    resetFilters !== undefined ? resetFilters() : null;
                  }}
                >
                  <IcomoonReact
                    icon="reset-filters"
                    className={`w-5 h-5 -translate-y-[10px] ${
                      // Check if any filter or search is active
                      filterConfig?.length !== undefined &&
                      filterConfig.length !== 0
                        ? filterConfig.length > 0
                          ? "opacity-100"
                          : "opacity-50"
                        : inputSearchValue !== undefined
                        ? typeof inputSearchValue == "string" &&
                          inputSearchValue.length > 0
                          ? "opacity-100"
                          : "opacity-50"
                        : null
                    }`}
                    iconSet={iconSet}
                  />
                </button>
              </div>
              <div className="grid justify-around space-y-2 xl:grid-cols-[55%_45%]  w-full">
                <div className="grid grid-flow-col justify-around w-[94vw]  xl:w-auto space-x-6">
                  <div
                    className={`flex  flex-row items-center justify-center space-x-2 `}
                  >
                    <p className="text-xs lg:text-sm">Type</p>
                    {/* Icône de tri pour le titre */}
                    <SortIcon
                      className="w-3 h-3 lg:w-5 lg:h-5"
                      onSortChange={(state) =>
                        handleSortChange !== undefined
                          ? handleSortChange("type", state)
                          : null
                      }
                    />
                  </div>
                  <div
                    className={`flex  flex-row items-center justify-center  space-x-2 `}
                  >
                    <p className="text-xs lg:text-sm">Title</p>
                    {/* Icône de tri pour le titre */}
                    <SortIcon
                      className="w-3 h-3 lg:w-5 lg:h-5"
                      onSortChange={(state) =>
                        handleSortChange !== undefined
                          ? handleSortChange("title", state)
                          : null
                      }
                    />
                  </div>
                  <div
                    className={`flex  flex-row items-center justify-center space-x-2 `}
                  >
                    <DropdownPublic
                      isOpen={openDropdown === "public"}
                      onToggle={() => handleDropdownClick("public")}
                      width="w-auto"
                      handleFilterChange={handleFilterChange}
                      defaultConfig={
                        filterConfig?.find(
                          (filter) => filter.key == "public"
                        ) as any
                      }
                      setOpenDropdown={setOpenDropdown}
                    />
                  </div>
                  <div
                    className={`flex flex-row items-center justify-center space-x-2 `}
                  >
                    <DropdownDomaine
                      isOpen={openDropdown === "domaine"}
                      onToggle={() => handleDropdownClick("domaine")}
                      width="w-auto"
                      handleFilterChange={handleFilterChange}
                      defaultConfig={
                        filterConfig?.find(
                          (filter) => filter.key == "domain_id"
                        ) as any
                      }
                      setOpenDropdown={setOpenDropdown}
                    />
                  </div>
                  <div className={`flex  flex-row items-center space-x-2 `}>
                    <p className="text-xs lg:text-sm">Code Interne</p>
                  </div>
                  <div className={`flex  flex-row items-center space-x-2 `}>
                    <p className="text-xs  lg:text-sm ">
                      Dernière modification
                    </p>
                    <SortIcon
                      className="w-3 h-3 lg:w-5 lg:h-5"
                      onSortChange={(state) =>
                        handleSortChange !== undefined
                          ? handleSortChange("updated_at", state)
                          : null
                      }
                    />
                  </div>
                </div>
                <div className="flex  w-auto flex-row [&>p]:xl:w-24 [&>p]:text-center xl:space-x-8 pr-0 justify-around">
                  {activeExports !== null && activeExports.length > 0
                    ? activeExports.map((name, index) => (
                        <div className="flex gap-1 items-center" key={index}>
                          <button
                            onClick={() => downloadElement(name)}
                            className="bg-uimm-white border-2  font-bold border-uimm-blue-1 text-uimm-blue-1 py-0.5 px-1 rounded-[4px]  hover:shadow-md hover:shadow-uimm-gray-1/30"
                          >
                            <IcomoonReact
                              icon="file-download"
                              iconSet={iconSet}
                              className="w-4 h-4 mr-1 text-uimm-blue-1"
                              color="#199fe2"
                            />
                            {name}
                          </button>
                          <SortIcon
                            className="w-3 h-3 lg:w-5 lg:h-5"
                            onSortChange={(state) =>
                              handleSortChange !== undefined
                                ? handleSortChange(name, state)
                                : null
                            }
                          />
                        </div>
                      ))
                    : null}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className={`grid min-h-screen overflow-x-scroll pb-[110px] xl:pt-[75px]  space-y-4 w-full `}
        >
          <div className=" space-y-4 min-w-max">
            {isLoading ? (
              Array.from({
                length: 12,
              }).map((_, index) => (
                <div
                  key={index}
                  className="flex flex-row items-center w-full bg-gray-400 z-0 animate-pulse text-uimm-gray-3 h-9 px-2 py-1.5 rounded-lg"
                ></div>
              ))
            ) : products !== undefined &&
              products !== null &&
              products.length > 0 &&
              products[0] !== undefined ? (
              products.map((productRow: any, index: number) => {
                return (
                  <div key={index}>
                    {index == products.length - 3 ? (
                      <div
                        ref={ref}
                        className=" h-0 !mt-0 "
                        key={"search_" + index}
                      ></div>
                    ) : null}
                    <RenderPublicationRow
                      product={productRow}
                      key={index}
                      handleChangeExport={handleChangeExport}
                      connectedUser={connectedUser}
                      isEditable={isEditable}
                      activeExports={activeExports}
                    />
                  </div>
                );
              })
            ) : (
              <>
                <p
                  className={`m-auto text-xl pl-8 font-semibold uppercase mt-32
                    `}
                >
                  Aucun contenu n&apos;a été trouvé
                </p>
              </>
            )}
          </div>
        </div>
        {/* <button
          type="submit"
          className={`p-3 mt-4 ${
            activeButton
              ? "bg-uimm-blue-1 text-uimm-gray-3 hover:bg-uimm-corrige hover:shadow-uimm-gray-1/30"
              : "bg-uimm-fond text-uimm-gray-2 shadow-md cursor-not-allowed"
          } w-64 mx-auto  font-semibold rounded-md  hover:shadow-md  cursor-pointer `}
          disabled={activeButton}
        >
          Enregistrer les modifications
        </button> */}
        {/* <CtaPops setIsModalOpen={setIsModalOpen} /> */}
      </div>
    </div>
  );
}
