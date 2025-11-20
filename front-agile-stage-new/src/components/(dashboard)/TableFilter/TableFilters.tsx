"use client";

import React, { useState, useRef, useEffect, ChangeEvent } from "react";
import { MdClose, MdSearch } from "react-icons/md";
import DropdownType from "@/components/(dropdown)/DropdownContent/DropdownType";
import DropdownDomaine from "@/components/(dropdown)/DropdownContent/DropdownDomaine";
import DropdownSite from "@/components/(dropdown)/DropdownContent/DropdownSite";
import DropdownPublic from "@/components/(dropdown)/DropdownContent/DropdownPublic";
import DropdownDuree from "@/components/(dropdown)/DropdownContent/DropdownDuree";
import DropdownAuteur from "@/components/(dropdown)/DropdownContent/DropdownAuteur";
import DropdownClient from "@/components/(dropdown)/DropdownContent/DropdownClient";
import { SortIcon } from "../../../../public/icons/SortIcon";
import { TableFiltersProps } from "@/interfaces/tableInterface";
import DownloadCSV from "../Modal/DownloadCSV";
import DropdownCompetenceType from "@/components/(dropdown)/DropdownContent/DropdownCompetenceType";
import DropdownCertificationType from "@/components/(dropdown)/DropdownContent/DropDownCertificationType";
import DropdownProduit from "@/components/(dropdown)/DropdownContent/DropdownProduit";
import DropdownFinancement from "@/components/(dropdown)/DropdownContent/DropdownFinancement";
import IcomoonReact from "icomoon-react";
import iconSet from "../../../../public/fonts/selection.json";
import { getNameByTab } from "@/utils/getNameByTab";
import DropdownContient from "@/components/(dropdown)/DropdownContent/DropdownContient";
import DropdownFilterEtat from "@/components/(dropdown)/DropdownContent/DropdownFilterEtat";
import DropdownFilterCommercialStatut from "@/components/(dropdown)/DropdownContent/DropdownFilterCommercialStatus";
import { useSession } from "next-auth/react";
import { User } from "next-auth";
import { HelpIcon } from "../../../../public/icons/HelpIcon";
import Tooltip from "@/utils/tooltip/tooltip";
import DropdownCertifiers from "@/components/(dropdown)/DropdownContent/DropDownCertifiers";
/**
 *  Composant fonctionnel TableFiltersRC
 * @param param0
 * @returns
 */
const TableFilters: React.FC<TableFiltersProps> = ({
  isEditable,
  setInputSearchValue,
  ...props
}) => {
  /**
   * État pour gérer quel menu déroulant est ouvert
   */

  const [downloadOpen, setDownloadOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isOpenSearchBar, setIsOpenSearchBar] = useState<boolean>(false);
  const [searchBarValue, setSearchBarValue] = useState<string>("");
  const [openFilters, setOpenFilters] = useState<boolean>(false);
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);
  /**
   * Référence pour le conteneur des dropdowns
   */
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setSearchBarValue(props.inputSearchValue ?? "");
  }, [props.inputSearchValue]);

  useEffect(() => {
    if (openFilters == false) setOpenDropdown(null);
  }, [openFilters]);

  const session = useSession();
  const user: User = session?.data?.user as User;
  /**
   * Fonction pour gérer le clic sur un menu déroulant
   * @param dropdown
   */
  const handleDropdownClick = (dropdown: string) => {
    setOpenDropdown(openDropdown === dropdown ? null : dropdown);
  };

  /**
   * Fonction pour gérer le clic en dehors des dropdowns afin de les fermer
   * @param event
   */
  const handleClickOutside = (event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node)
    ) {
      setOpenDropdown(null);
    }
  };

  const handleSearchBar = () => {
    setIsOpenSearchBar(!isOpenSearchBar);
    searchInputRef.current?.focus();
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

  /**
   * Effet pour ajouter un écouteur d'événement au document pour gérer les clics en dehors des dropdowns
   */
  useEffect(() => {
    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);
  /**
   * Rendu du composant
   */
  return (
    <div
      className={` ${
        props.mode !== "multiSelect" && props.mode !== "select"
          ? "xl:fixed top-0 xl:pl-20 xl:pt-4 bg-uimm-fond"
          : ""
      } pt-1  h-auto  pb-2  z-10 right-4    w-full`}
      ref={dropdownRef}
    >
      <div
        className={`
          bg-white rounded-lg w-auto flex  justify-center items-center z-20 ${
            props.mode === "multiSelect" || props.mode === "select"
              ? "h-full mb-4 xl:mx-0"
              : "h-8 mb-3 xl:mx-4 "
          }`}
      >
        <input
          ref={searchInputRef}
          type="text"
          name="search"
          className={` p-2 py-2 border-[0.2px] rounded-[4px]  h-full transition-all w-full font-semibold text-base shadow-lg focus-visible:outline-none border-black`}
          onChange={handleInputSearchChange}
          value={searchBarValue}
          placeholder="Rechercher un titre, un abrégé, un code national ou interne"
        ></input>
      </div>

      <div className="flex relative flex-nowrap xl:flex-row 2xl:space-x-4 space-x-2 w-full xl:w-auto px-4 3xl:w-full justify-center">
        <div
          className={`${
            props.activeTab === "produit"
              ? "2xl:flex-nowrap 2xl:justify-between   2xl:items-center"
              : "xl:flex-nowrap xl:justify-between   xl:items-center"
          }  flex-row flex flex-wrap  gap-2 ${
            props.activeTab === "produit" ? "2xl:gap-0" : "xl:gap-0"
          }
          w-full text-sm`}
        >
          <div
            className={` rounded-lg  justify-center w-full items-center transition-all z-20 absolute top-0 2xl:-top-[0.3rem] left-0`}
            style={{
              padding: isOpenSearchBar ? "0rem" : "0",
              width: isOpenSearchBar ? "100%" : "0%",
            }}
          >
            <input
              ref={searchInputRef}
              type="text"
              name="search"
              className={` ${
                isOpenSearchBar ? "p-2 border-[0.2px]" : "p-0 border-0"
              } rounded-lg h-8 w-full transition-all  font-semibold text-base shadow-lg focus-visible:outline-none border-black`}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  setIsOpenSearchBar(false);
                  handleInputSearchChange({ target: { value: "" } });
                }
              }}
              onChange={handleInputSearchChange}
              value={searchBarValue}
              placeholder="Rechercher parmi les formations ..."
            ></input>
            <button
              type="button"
              className={`absolute right-1  top-1.5 opacity-70 hover:opacity-100 ${
                isOpenSearchBar ? null : "hidden"
              }`}
              onClick={() => setIsOpenSearchBar(false)}
            >
              <MdClose className="w-5 h-5" />
            </button>
          </div>
          {props.mode !== "select" && props.mode !== "multiSelect" ? (
            <button
              type="button"
              className="xl:hidden flex gap-2 ml-1 mt-1 justify-center items-center"
              onClick={() => setOpenFilters((prev) => !prev)}
            >
              Filtres
              <IcomoonReact
                iconSet={iconSet}
                icon="sort-down"
                className="w-5 h-5 mt-0.5"
              />
            </button>
          ) : null}
          <div
            className={`${
              !openFilters &&
              props.mode !== "select" &&
              props.mode !== "multiSelect"
                ? "-translate-x-[400px]"
                : ""
            } flex  ${
              props.mode !== "select" && props.mode !== "multiSelect"
                ? "fixed flex-col -left-2 h-screen items-start top-12 transition-all xl:transition-none xl:w-full rounded-br-xl bg-uimm-white xl:bg-transparent p-4 pb-8 px-8 xl:p-0 z-10 xl:z-10 [&_span]:text-lg [&_p]:text-lg [&_span]:xl:!text-sm [&_p]:xl:!text-sm  xl:relative xl:top-0 xl:left-0 xl:flex-row xl:items-center xl:h-auto xl:!-translate-x-0 xl:w-ful"
                : "rounded-br-xl  bg-transparent p-0 :z-10 [&_span]:!text-sm [&_p]:!text-sm  relative top-0 left-0 flex-row items-center h-auto w-full"
            }   
          
          `}
          >
            {props.mode !== "select" && props.mode !== "multiSelect" ? (
              <div className="flex flex-row items-center xl:hidden mb-2 justify-between w-full">
                <h2 className="text-lg font-semibold">Filtres</h2>
                <button type="button" onClick={() => setOpenFilters(false)}>
                  <MdClose className="w-5 h-5" />
                </button>
              </div>
            ) : null}

            {/* ABRÉGÉ */}
            {props.isDropdownAbregeActive ? (
              <div className="flex flex-row items-center space-x-2 mr-2">
                <p className="text-xs lg:text-sm">Abrégé</p>
                {/* Icône de tri pour le nom abrégé */}
                <SortIcon
                  className="w-3 h-3 lg:w-5 lg:h-5"
                  onSortChange={(state) =>
                    props.onSortChange !== undefined
                      ? props.onSortChange("short_title", state)
                      : null
                  }
                />
              </div>
            ) : null}
            <div
              className={` ${
                props.mode !== "select" && props.mode !== "multiSelect"
                  ? "grid xl:flex 2xl:space-x-4 xl:space-x-2"
                  : "flex space-x-4"
              } flex-row `}
            >
              {/* TITRE */}
              <div
                className={`
                  ${
                    props.mode !== "select" && props.mode !== "multiSelect"
                      ? "grid xl:flex 2xl:space-x-4 xl:space-x-2"
                      : "flex space-x-4 !min-w-32"
                  }
                  flex-row items-center ${
                    isEditable &&
                    props.activeTab !== "produit" &&
                    props.activeTab !== "programme" &&
                    props.activeTab !== "formation"
                      ? "w-40 lg:w-52 2xl:w-68"
                      : "w-auto lg:w-16 xl:w-32 2xl:w-auto 3xl:w-auto  3xl:pr-10"
                  }`}
              >
                {props.activeTab !== "produit" &&
                props.activeTab !== "formation" ? (
                  <div className="flex flex-row items-center">
                    <p className="text-xs lg:text-sm flex gap-1">
                      <span className="font-semibold">
                        {props.maxElements == null
                          ? "... "
                          : props.maxElements + " "}
                      </span>
                      {getNameByTab(props.activeTab)}
                    </p>
                    <SortIcon
                      className="w-3 h-3 lg:w-5 ml-2 lg:h-5"
                      onSortChange={(state) =>
                        props.onSortChange !== undefined
                          ? props.onSortChange("title", state)
                          : null
                      }
                    />
                  </div>
                ) : null}
                {props.isDropdownProduitActive ? (
                  <>
                    <div className="flex flex-row items-center space-x-2">
                      <p className="text-xs lg:text-sm font-semibold -pr-4 translate-x-1">
                        {props.maxElements == null
                          ? "..." + " "
                          : props.maxElements + " "}
                      </p>
                      <DropdownProduit
                        isOpen={openDropdown === "produit"}
                        onToggle={() => handleDropdownClick("produit")}
                        width="w-auto"
                        handleFilterChange={props.handleFilterChange}
                        defaultConfig={
                          props.filterConfig?.filter(
                            (filter) =>
                              filter.key == "is_custom" ||
                              filter.key == "accreditation_month_duration"
                          ) as any
                        }
                        setOpenDropdown={setOpenDropdown}
                        routeStatus={props.activeTab}
                      />
                      {/* Icône de tri pour le titre */}
                      <SortIcon
                        className="w-3 h-3 lg:w-5 lg:h-5"
                        onSortChange={(state) =>
                          props.onSortChange !== undefined
                            ? props.onSortChange("title", state)
                            : null
                        }
                      />
                    </div>
                  </>
                ) : null}
                {/* Icône de tri pour le titre */}

                {props.isDropdownTypeActive ? (
                  <div className="flex flex-row xl:ml-2 items-center space-x-2">
                    <DropdownType
                      isOpen={openDropdown === "type"}
                      onToggle={() => handleDropdownClick("type")}
                      width="w-auto"
                      handleFilterChange={props.handleFilterChange}
                      defaultConfig={
                        props.filterConfig?.find(
                          (filter) => filter.key == "type"
                        ) as any
                      }
                      setOpenDropdown={setOpenDropdown}
                    />
                    {/* Icône de tri pour le type */}
                    <SortIcon
                      className="w-3 h-3 lg:w-5 lg:h-5"
                      onSortChange={(state) =>
                        props.onSortChange !== undefined
                          ? props.onSortChange("type", state)
                          : alert("Erreur On sort change")
                      }
                    />
                  </div>
                ) : null}
                {props.isDropdownContientActive ? (
                  <div className="flex flex-row items-center space-x-2">
                    <DropdownContient
                      isOpen={openDropdown === "contient"}
                      onToggle={() => handleDropdownClick("contient")}
                      width="w-64 xl:-translate-x-[15%]"
                      handleFilterChange={props.handleFilterChange}
                      defaultConfig={
                        props.filterConfig?.find(
                          (filter) => filter.key == "is_custom"
                        ) as any
                      }
                      setOpenDropdown={setOpenDropdown}
                    />
                    <SortIcon
                      className="w-3 h-3 lg:w-5 lg:h-5"
                      onSortChange={(state) =>
                        props.onSortChange !== undefined
                          ? props.onSortChange("is_custom", state)
                          : null
                      }
                    />
                  </div>
                ) : null}
              </div>
            </div>
            <div
              className={`
                ${
                  props.mode !== "select" && props.mode !== "multiSelect"
                    ? "grid xl:flex"
                    : "flex"
                }
                flex-row w-full  items-center  ${
                  props.activeTab === "produit" ? "2xl:ml-6" : "xl:ml-6"
                }  ${
                props.activeTab === "produit"
                  ? "2xl:justify-center 2xl:space-x-12 lg:space-x-4"
                  : "2xl:justify-center 2xl:space-x-12 lg:space-x-4"
              }`}
            >
              <div
                className={` 
                  ${
                    props.mode !== "select" && props.mode !== "multiSelect"
                      ? "grid xl:flex xl:justify-aroundx xl:ml-16 3xl:ml-24 xl:space-x-6"
                      : "flex justify-around ml-16 :ml-24 space-x-6"
                  }
                  `}
              >
                {/* NIVEAU DE DIPLÔME */}
                {/* {props.isDropdownDiplomeActive ? (
                  <DropdownDiplome
                    isOpen={openDropdown === "diplome"}
                    onToggle={() => handleDropdownClick("diplome")}
                    width="min-w-[500px] w-auto"
                    handleFilterChange={props.handleFilterChange}
                  />
                ) : null} */}
                {props.isDropdownCertificationTypeActive ? (
                  <DropdownCertificationType
                    isOpen={openDropdown === "certification_type"}
                    onToggle={() => handleDropdownClick("certification_type")}
                    width="min-w-[500px] w-auto"
                    handleFilterChange={props.handleFilterChange}
                    routeStatus={props.activeTab}
                    defaultConfig={
                      props.filterConfig?.find(
                        (filter) => filter.key == "certif_type"
                      ) as any
                    }
                    setOpenDropdown={setOpenDropdown}
                  />
                ) : null}
                {props.isDropdownOrganismeCertificateur ? (
                  <DropdownCertifiers
                    isOpen={openDropdown === "certifiers"}
                    onToggle={() => handleDropdownClick("certifiers")}
                    width="min-w-[500px] w-auto"
                    handleFilterChange={props.handleFilterChange}
                    routeStatus={props.activeTab}
                    defaultConfig={
                      props.filterConfig?.find(
                        (filter) => filter.key == "certifiers"
                      ) as any
                    }
                    setOpenDropdown={setOpenDropdown}
                  />
                ) : null}
                {/* NEXT_API_DOMAINE */}
                {props.isDropdownDomaineActive ? (
                  <div className="flex flex-row items-center space-x-2">
                    <DropdownDomaine
                      isOpen={openDropdown === "domaine"}
                      onToggle={() => handleDropdownClick("domaine")}
                      width="w-auto"
                      handleFilterChange={props.handleFilterChange}
                      defaultConfig={
                        props.filterConfig?.find(
                          (filter) => filter.key == "domain_id"
                        ) as any
                      }
                      setOpenDropdown={setOpenDropdown}
                    />
                    {/* Icône de tri pour le domaine */}
                    {props.activeTab !== "produit" ? (
                      <SortIcon
                        className="w-3 h-3 lg:w-5 lg:h-5"
                        onSortChange={(state) =>
                          props.onSortChange !== undefined
                            ? props.onSortChange("domain_id", state)
                            : null
                        }
                      />
                    ) : null}
                  </div>
                ) : null}

                {/* PUBLIC VISÉE */}
                {props.isDropdownPublicActive ? (
                  <DropdownPublic
                    isOpen={openDropdown === "public"}
                    onToggle={() => handleDropdownClick("public")}
                    width="w-auto"
                    handleFilterChange={
                      props.handleFilterChange !== undefined
                        ? props.handleFilterChange
                        : undefined
                    }
                    defaultConfig={
                      props.filterConfig?.find(
                        (filter) => filter.key == "public_type"
                      ) as any
                    }
                    setOpenDropdown={setOpenDropdown}
                  />
                ) : null}
              </div>
              <div
                className={`
                  ${
                    props.mode !== "select" && props.mode !== "multiSelect"
                      ? "grid xl:flex xl:justify-end  xl:space-x-8"
                      : "flex justify-end  space-x-8"
                  }
                   flex-row justify-start items-center  `}
              >
                {props.isDropdownCompetenceTypeActive ? (
                  <div className="flex flex-row items-center space-x-2">
                    <DropdownCompetenceType
                      isOpen={openDropdown === "origin"}
                      onToggle={() => handleDropdownClick("origin")}
                      width="w-auto min-w-32"
                      handleFilterChange={props.handleFilterChange}
                      defaultConfig={
                        props.filterConfig?.find(
                          (filter) => filter.key == "origin"
                        ) as any
                      }
                      setOpenDropdown={setOpenDropdown}
                    />
                    <SortIcon
                      className="w-3 h-3 lg:w-5 lg:h-5"
                      onSortChange={(state) =>
                        props.onSortChange !== undefined
                          ? props.onSortChange("origin", state)
                          : alert("Erreur On sort change")
                      }
                    />
                  </div>
                ) : null}
                {/* TEMPS EN JOURS / HEURES */}
                {props.isDropdownDureeActive ? (
                  <div
                    className={`
                      ${
                        props.mode !== "select" && props.mode !== "multiSelect"
                          ? "xl:w-26 xl:ml-0"
                          : "w-26 ml-6"
                      }
                      flex flex-row items-center space-x-2 "`}
                  >
                    <DropdownDuree
                      isOpen={openDropdown === "durée"}
                      onToggle={() => handleDropdownClick("durée")}
                      width="w-44"
                      handleFilterChange={props.handleFilterChange}
                      type={props.activeTab}
                      defaultConfig={
                        props.filterConfig?.find(
                          (filter) => filter.key == "duration"
                        ) as any
                      }
                      setOpenDropdown={setOpenDropdown}
                    />
                    {/* Icône de tri pour la durée */}
                    <SortIcon
                      className="w-3 h-3 lg:w-5 lg:h-5"
                      onSortChange={(state) =>
                        props.onSortChange !== undefined
                          ? props.onSortChange("duration", state)
                          : null
                      }
                    />
                  </div>
                ) : null}
                {/* SITES DE FORMATION */}
                {props.isDropdownSiteActive ? (
                  <DropdownSite
                    isOpen={openDropdown === "site"}
                    onToggle={() => handleDropdownClick("site")}
                    width="min-w-[350px] sm:min-w-[500px] translate-x-6 xl:translate-x-0 lg:min-w-[540px] w-auto"
                    handleFilterChange={props.handleFilterChange}
                    defaultConfig={
                      props.filterConfig?.find(
                        (filter) => filter.key == "sites"
                      ) as any
                    }
                    setOpenDropdown={setOpenDropdown}
                  />
                ) : null}
                <div
                  className={`
                  ${
                    props.mode !== "select" && props.mode !== "multiSelect"
                      ? "grid xl:flex xl:items-center xl:w-full xl:justify-around  xl:ml-0 2xl:space-x-12"
                      : "flex items-center w-full justify-around  ml-5 2xl:space-x-12"
                  } flex-row  `}
                >
                  {/* CODE INTERNE / RNCP */}
                  {props.isDropdownCodeActive ? (
                    <p className="text-xs lg:text-sm mr-2 truncate ">
                      Code {props.activeTab !== "programme" ? "Interne" : ""}
                    </p>
                  ) : null}
                  {props.isDropdownRNCPActive ||
                  props.isDropdownExternalCode ? (
                    <p className="text-xs lg:text-sm 2xl:pl-4 truncate">
                      Code national
                    </p>
                  ) : null}
                </div>
              </div>
              {props.isDropdownFinancementActive ? (
                <div className="flex flex-row items-center xl:ml-6 2xl:ml-0 xl:mr-4 space-x-2">
                  <DropdownFinancement
                    isOpen={openDropdown === "financement"}
                    onToggle={() => handleDropdownClick("financement")}
                    width="w-32"
                    handleFilterChange={props.handleFilterChange}
                    defaultConfig={
                      props.filterConfig?.find(
                        (filter) => filter.key == "funders"
                      ) as any
                    }
                    setOpenDropdown={setOpenDropdown}
                  />
                  {/* Icône de tri pour le client */}
                  <SortIcon
                    className="w-3 h-3 lg:w-5 lg:h-5"
                    onSortChange={(state) =>
                      props.onSortChange !== undefined
                        ? props.onSortChange("funders", state)
                        : null
                    }
                  />
                </div>
              ) : null}
              {/* ÉDITEUR FICHE PROGRAMME */}
              {props.isDropdownAuteurActive ? (
                <DropdownAuteur
                  isOpen={openDropdown === "auteur"}
                  onToggle={() => handleDropdownClick("auteur")}
                  width="w-60 translate-x-12"
                  handleFilterChange={props.handleFilterChange}
                  defaultConfig={
                    props.filterConfig?.find(
                      (filter) => filter.key == "owner_id"
                    ) as any
                  }
                  setOpenDropdown={setOpenDropdown}
                />
              ) : null}
            </div>
            {/* ENTREPRISE PARTENAIRE */}
            {props.isDropdownClientActive ? (
              <div className="flex flex-row items-center xl:space-x-2">
                <DropdownClient
                  isOpen={openDropdown === "client"}
                  onToggle={() => handleDropdownClick("client")}
                  width="w-44"
                  handleFilterChange={props.handleFilterChange}
                  defaultConfig={
                    props.filterConfig?.find(
                      (filter) => filter.key == "offer_id"
                    ) as any
                  }
                  setOpenDropdown={setOpenDropdown}
                />
                {/* Icône de tri pour le client */}
                <SortIcon
                  className="w-3 h-3 ml-1 xl:ml-0 lg:w-5 lg:h-5"
                  onSortChange={(state) =>
                    props.onSortChange !== undefined
                      ? props.onSortChange("offer_id", state)
                      : null
                  }
                />
              </div>
            ) : null}
            {props.isDropdownCommercialStatutActive &&
            props.mode !== "multiSelect" &&
            props.mode !== "select" ? (
              <div className="flex xl:ml-4 flex-row items-center xl:space-x-2">
                <DropdownFilterCommercialStatut
                  isOpen={openDropdown === "commercial_statut"}
                  onToggle={() => handleDropdownClick("commercial_statut")}
                  width="w-44 xl:-translate-x-[15%]"
                  showPublie={props.activeTab === "produit" ? true : false}
                  handleFilterChange={props.handleFilterChange}
                  routeStatus={props.activeTab}
                  defaultConfig={
                    props.filterConfig?.find(
                      (filter) => filter.key == "clientwise_status"
                    ) as any
                  }
                  setOpenDropdown={setOpenDropdown}
                />
                {/* Icône de tri pour le client */}
                <SortIcon
                  className="w-3 h-3 ml-1 xl:ml-0 lg:w-5 lg:h-5"
                  onSortChange={(state) =>
                    props.onSortChange !== undefined
                      ? props.onSortChange("clientwise_status", state)
                      : null
                  }
                />
              </div>
            ) : null}
            <div
              className={`
                ${
                  props.mode !== "select" && props.mode !== "multiSelect"
                    ? "grid xl:flex xl:items-center xl:justify-end xl:w-full   xl:ml-0 xl:space-x-12"
                    : "flex items-center w-full justify-end  ml-5 space-x-12"
                }
                 flex-row 2xl:space-x-4 xl:ml-2 xl:space-x-2 2xl:max-w-64`}
            >
              <div className="flex flex-row items-center space-x-2">
                <p className="text-xs w-auto lg:text-sm xl:truncate 2xl:w-12 3xl:w-full 3xl:whitespace-nowrap ">
                  Dernière modification
                </p>
                {/* Icône de tri pour le nom abrégé */}
                <SortIcon
                  className="w-3 h-3 lg:w-5 lg:h-5"
                  onSortChange={(state) =>
                    props.onSortChange !== undefined
                      ? props.onSortChange("updated_at", state)
                      : null
                  }
                />
              </div>
              {props.isDropdownEtatActive &&
              ((props.mode !== "multiSelect" &&
                props.mode !== "select" &&
                isEditable) ||
                props.activeTab == "similar") ? (
                <div className="flex flex-row items-center space-x-2">
                  <DropdownFilterEtat
                    isOpen={openDropdown === "etat"}
                    onToggle={() => handleDropdownClick("etat")}
                    width={`w-44 xl:-translate-x-[30%] ${
                      props.activeTab == "similar"
                        ? "xl:-translate-x-[70%]"
                        : ""
                    }`}
                    showPublie={
                      props.activeTab === "produit" ||
                      props.activeTab == "similar"
                        ? true
                        : false
                    }
                    handleFilterChange={props.handleFilterChange}
                    routeStatus={props.activeTab}
                    defaultConfig={
                      props.filterConfig?.find(
                        (filter) => filter.key == "status"
                      ) as any
                    }
                    setOpenDropdown={setOpenDropdown}
                  />
                  {/* Icône de tri pour le client */}
                  <SortIcon
                    className="w-3 h-3 lg:w-5 lg:h-5"
                    onSortChange={(state) =>
                      props.onSortChange !== undefined
                        ? props.onSortChange("status", state)
                        : null
                    }
                  />
                </div>
              ) : null}
            </div>
          </div>
        </div>
        {props.mode !== "multiSelect" && props.mode !== "select" ? (
          <>
            <Tooltip text="Annuler tous les filtres, tris et recherche">
              <div className="flex items-center space-x-2">
                {/* {props.activeTab !== "users" ? (
                  <button onClick={() => setDownloadOpen(true)}>
                    <Download className="w-6 h-6 cursor-pointer"></Download>
                  </button>
                ) : null} */}
                {/* RECHERCHE */}

                <button
                  disabled={
                    // Check if any filter or search is active
                    props.inputSearchValue !== undefined &&
                    typeof props.inputSearchValue == "string" &&
                    props.inputSearchValue.length > 0
                      ? false
                      : props.filterConfig?.length !== undefined &&
                        props.filterConfig?.length !== null
                      ? false
                      : true
                  }
                  type="button"
                  onClick={() => {
                    setSearchBarValue("");
                    props.resetFilters !== undefined
                      ? props.resetFilters()
                      : null;
                  }}
                >
                  <IcomoonReact
                    icon="reset-filters"
                    className={`w-5 h-5 -translate-y-[3px] ${
                      // Check if any filter or search is active
                      props.filterConfig?.length !== undefined &&
                      props.filterConfig.length !== 0
                        ? props.filterConfig.length > 0
                          ? "opacity-100"
                          : "opacity-50"
                        : props.inputSearchValue !== undefined
                        ? typeof props.inputSearchValue == "string" &&
                          props.inputSearchValue.length > 0
                          ? "opacity-100"
                          : "opacity-50"
                        : null
                    }`}
                    iconSet={iconSet}
                  />
                </button>
                {/* <button onClick={() => handleSearchBar()} type="button">
                  <MdSearch className="w-5 h-5 mb-0.5 cursor-pointer" />
                </button> */}
              </div>
            </Tooltip>
            {downloadOpen ? (
              <DownloadCSV
                tab={props.activeTab}
                isOpen={downloadOpen}
                setIsOpen={setDownloadOpen}
              />
            ) : null}
          </>
        ) : null}
      </div>
    </div>
  );
};

export default TableFilters;
