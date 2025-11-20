"use client";

import DropdownEtat from "@/components/(dropdown)/DropdownContent/DropdownEtat";
import DropdownEtatProgramme from "@/components/(dropdown)/DropdownContent/DropdownEtatProgramme";
import Tippy from "@tippyjs/react";
import "tippy.js/dist/tippy.css";
import "./TableRow.css";
import { useEffect, useState } from "react";

import { CertificationIcon } from "../../../../public/icons/fiches/CertificationIcon";

import { formatDate } from "@/utils/date/formatDate";
import { renderTooltipContent } from "./renderTooltipContent";
import { getDomainImage } from "@/utils/getDomainImage";
import { TableFiltersProps } from "@/interfaces/tableInterface";
import { BlocIcon } from "../../../../public/icons/fiches/BlocIcon";
import { CompetencesIcon } from "../../../../public/icons/fiches/CompetencesIcon";
import { ModulesIcon } from "../../../../public/icons/fiches/ModulesIcon";
import { Compass } from "../../../../public/icons/rowCrud/Compass";
import HoverElements from "./HoverElements";
import DuplicateElementModal from "../Modal/DuplicateElementModal";
// ViewParentModal
import ViewParentModal from "../Modal/ViewParentModal";
import SignalementAlert from "../Modal/SignalementAlert";
import IcomoonReact from "icomoon-react";
import iconSet from "../../../../public/fonts/selection.json";
import {
  getEtatIcon,
  getIconByTypeAndPage,
  getStatutIcon,
} from "@/utils/iconsFunctions";

import { CustomSimpleLoader } from "../Modal/Create/Loader/CustomSimpleLoader";
import { ProgrammeIcon } from "../../../../public/icons/fiches/ProgrammeIcon";
import DropdownCommercialStatut from "@/components/(dropdown)/DropdownContent/DropdownCommercialStatut";
import { findTypeOf } from "@/utils/typeHandler/findTypeOf";
import { useSession } from "next-auth/react";
import { User } from "next-auth";
import { findTypeByChildren } from "@/utils/findTypeByChildren";
import { useInView } from "react-intersection-observer";
import { useRouter } from "next/navigation";
import {
  handleChangeCommercialStatusFetch,
  handleChangeStatusFetch,
} from "./tableRowFunctions";
import { IoMdInformation } from "react-icons/io";
import { getInitials } from "@/utils/getInitials";
import { ProfilIcon } from "../../../../public/icons/ProfilIcon";
import Tooltip from "@/utils/tooltip/tooltip";
import { changeNameStatus } from "@/utils/changeNameStatus";

/**
 * Fonction pour fusionner les données des formations avec les données supplémentaires
 * @param formations
 * @param extraFormations
 * @returns
 */
/**
 * Composant fonctionnel TableRow
 */
const TableRow: React.FC<TableFiltersProps> = ({
  isEditable,
  sortedFormations,
  setSortedFormations,
  ...props
}) => {
  /**
   * État pour stocker les formations
   */
  const [showEtatDropdown, setShowEtatDropdown] = useState<number | null>(null);
  const [showStatutDropdown, setShowStatutDropdown] = useState<number | null>(
    null
  );
  const [selectedRow, setSelectedRow] = useState<number>();
  const [duplicateOpen, setDuplicateOpen] = useState<boolean>(false);
  const [isOpenAlertModal, setIsOpenAlertModal] = useState<boolean>(false);
  const [idDuplicateModal, setIdDuplicateModal] = useState<number>(1);
  const [elementDuplicateModal, setElementDuplicateModal] =
  useState<string>("");
  // ViewParentModal
  const [viewParentModal, setViewParentModal] = useState<boolean>(false);
  const [idViewParentModal, setIdViewParentModal] = useState<number | null >(null);
  const [statusLoading, setStatusLoading] = useState<number | null>(null);
  const [commercialStatusLoading, setCommercialStatusLoading] = useState<
    number | null
  >(null);
  // Get the user
  const session = useSession();
  const user: User = session?.data?.user as User;
  const router = useRouter();
  // Get the element to upgrade the pagination number, from react-intersection-observer
  const { ref, inView } = useInView({
    threshold: 0.5,
    initialInView: false,
  });
  /* USE EFFECTS */

  useEffect(() => {
    setStatusLoading(null);
    setCommercialStatusLoading(null);
    setShowEtatDropdown(null);
    setShowStatutDropdown(null);
  }, [sortedFormations, props.filterConfig, props.sortConfig]);

  useEffect(() => {
    // Detect if pagination number need to be update base on the element inView

    if (!props.isLoading && inView.valueOf()) {
      props.setPaginationNumber !== undefined
        ? props.setPaginationNumber((prev) => prev + 1)
        : null;
    }
  }, [inView, sortedFormations]);

  useEffect(() => {
    // If a click outside of a dropdown is detected, remove the dropdown
    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [showStatutDropdown, showEtatDropdown]);

  /* FUNCTIONS */
  // Function to handle dropdown activation
  const handleClickOutside = (event: MouseEvent) => {
    const etatDropdownElement = document.getElementById(
      `etat-dropdown-${showEtatDropdown}`
    );

    const statusDropdownElement = document.getElementById(
      `status-dropdown-${showStatutDropdown}`
    );
    if (
      etatDropdownElement &&
      !etatDropdownElement.contains(event.target as Node)
    ) {
      setShowEtatDropdown(null);
    }

    if (
      statusDropdownElement &&
      !statusDropdownElement.contains(event.target as Node)
    ) {
      setShowStatutDropdown(null);
    }
  };
  // Function to open duplicate Modal
  const handleOpenDuplicateModal = (formation: any) => {
    setElementDuplicateModal(formation);
    setDuplicateOpen(true);
  };

  // ViewParentModal
  // Fonction servant à ouvrir la modal pour voir les parents
  // Fonction pour appeler l'id qui se trouve dans formation (phrase à revoir)
  const handleOpenViewParentModal = (formation: any) => {
    setViewParentModal(true);
    setIdViewParentModal(formation.id as number);
  }


  // Function to open Alert
  const handleOpenAlertModal = (id: number) => {
    setIsOpenAlertModal(true);
    setIdDuplicateModal(id);
  };

  // Function to open pdf on dedicated page
  const handleOpenPdf = (formation: any) => {
    router.push(
      "/dashboard/pdf/viewer?type=" +
        props.activeTab +
        "&formation_id=" +
        formation.id +
        "&element_type=" +
        findTypeOf(props.activeTab, true, true)
    );
  };
  // Function to change status
  const handleChangeStatus = async (abrege: string, id: number) => {
    handleChangeStatusFetch(
      abrege,
      id,
      props.activeTab,
      user,
      sortedFormations,
      setStatusLoading,
      setSortedFormations,
      setShowEtatDropdown
    );
  };
  // Function to change commercial status (only in program)
  const handleChangeCommercialStatus = async (abrege: string, id: number) => {
    handleChangeCommercialStatusFetch(
      abrege,
      id,
      user,
      sortedFormations,
      setCommercialStatusLoading,
      setSortedFormations,
      setShowStatutDropdown
    );
  };
  // RENDER EACH ROW
  const renderFormationRow = (formation: any, index: number) => (
    <div
      className={`flex flex-row overflow-y relative space-x-2 ${
        props.mode === "select" || props.mode !== "multiSelect"
          ? "cursor-pointer"
          : ""
      }`}
      onClick={(e) => {
        if (props.mode === "select") {
          setSelectedRow((prev) => (prev !== index ? index : undefined)),
            props.setProductElement !== undefined
              ? props.setProductElement({
                  id: formation.id,
                  type:
                    formation.type !== undefined && formation.type !== null
                      ? formation.type + "s"
                      : findTypeByChildren(formation),
                } as any)
              : null;
        } else if (props.mode == "multiSelect") {
          null;
        } else {
          const url = `/dashboard/${props.activeTab}/editor/${formation.id}`;
          if (e.ctrlKey || e.metaKey) {
            window.open(url, "_blank");
            return;
          }
          router.push(url);
        }
      }}
      key={index}
    >
      {props.mode === "multiSelect" ? (
        <input
          type="checkbox"
          onChange={() =>
            props.addChildren !== undefined
              ? props.addChildren(formation.id)
              : null
          }
          className="border-black checked:!text-white checked:invert-0 w-4 ring-black border-none  accent-uimm-white"
          checked={
            props.selectedElement !== undefined &&
            props.selectedElement.includes(formation.id)
              ? true
              : false
          }
        />
      ) : null}
      <div
        className={` ${
          (isEditable || props.activeTab == "similar") &&
          formation.status === "valide" &&
          props.activeTab !== "produit"
            ? "bg-white "
            : formation.status === "publie" && props.activeTab == "produit"
            ? "bg-uimm-blue-3 text-uimm-gray-3"
            : isEditable && formation.status === "archive"
            ? "bg-uimm-fond opacity-80 hover:opacity-100 text-uimm-gray-1"
            : isEditable &&
              (formation.status === "en_cours" ||
                formation.status === "brouillon")
            ? "bg-uimm-gray-3 border-dashed border border-uimm-gray-1 text-uimm-gray-1"
            : !isEditable && props.activeTab === "produit"
            ? "bg-uimm-blue-3 text-uimm-gray-3"
            : "bg-white text-uimm-blue-2"
        } ${
          props.selectedElement !== undefined &&
          props.selectedElement.includes(formation.id)
            ? "border-2 border-black"
            : ""
        }
        ${selectedRow === index ? "border-2 border-black" : ""}
        ${
          props.mode === "select" || props.mode === "multiSelect"
            ? "!bg-white !text-uimm-blue-2"
            : "text-uimm-gray-1"
        }
        flex flex-row relative items-center justify-end w-full h-[42px] 2xl:h-[32px] shadow-md pl-2 pr-4 py-1.5 rounded-[4px]`}
      >
        {(props.activeTab === "produit" ||
          props.activeTab === "programme" ||
          props.activeTab === "formation" ||
          props.activeTab == "module") &&
        formation?.is_custom ? (
          <>
            <div className="bg-uimm-rose-1 [clip-path:polygon(0%_85%,0%_0%,_85%_0%)] z-[5] rounded-tl-[4px] absolute left-0 w-9 h-9 top-0">
              <Compass className="w-4 h-4 ml-[3px] mt-1" fillcolor="white" />
            </div>
          </>
        ) : null}

        {getIconByTypeAndPage(
          props.activeTab,
          formation.type ?? "",
          formation.status
        )}

        <div key={formation.id} className="flex flex-row items-center w-full">
          <div className="relative -bottom-[10px]">
            {/* {getTypeIcon(formation.type)} */}
            {(props.activeTab === "produit" ||
              props.activeTab === "programme" ||
              props.activeTab === "formation") &&
            formation.accreditation_month_duration > 0 ? (
              <>
                <div className="bg-uimm-blue-1  rounded-full absolute -bottom-1 h-3 -right-1  my-0">
                  <IcomoonReact
                    icon="habilitation"
                    iconSet={iconSet}
                    className="w-3 h-3 relative -top-[55%]"
                    color="white"
                  />
                </div>
              </>
            ) : null}
          </div>

          <div
            key={formation.id}
            className={` ${
              isEditable &&
              formation.status === "valide" &&
              props.activeTab !== "produit"
                ? "bg-white"
                : formation.status === "publie" && props.activeTab == "produit"
                ? "bg-uimm-blue-3 text-uimm-gray-3"
                : isEditable && formation.status === "archive"
                ? "bg-uimm-fond opacity-80 hover:opacity-100"
                : isEditable &&
                  (formation.status === "en_cours" ||
                    formation.status === "brouillon")
                ? "bg-uimm-gray-3"
                : !isEditable && props.activeTab === "produit"
                ? "bg-uimm-blue-3 text-uimm-gray-3"
                : "bg-white text-uimm-blue-2"
            }
            ${
              props.mode === "select" || props.mode === "multiSelect"
                ? "!bg-white !text-uimm-blue-2"
                : ""
            } flex flex-row items-center w-full h-[38px] 2xl:h-[28px] font-semibold px-2   rounded-lg`}
          >
            <div className="flex flex-row items-center pr-2 space-x-2">
              <div>
                {props.isDropdownTypeActive &&
                props.activeTab !== "produit" &&
                props.activeTab !== "all" &&
                props.activeTab !== "similar" &&
                props.activeTab !== "produit-search" &&
                props.activeTab !== "formation" &&
                props.activeTab !== "formation-search" ? (
                  <div className="w-10 ml-2 lg:w-12 xl:w-16 2xl:w-16">
                    {formation.type}
                  </div>
                ) : null}
              </div>
              {!isEditable &&
              props.activeTab !== "similar" &&
              props.activeTab !== "produit-search" &&
              props.activeTab !== "formation-search" ? (
                <Tippy
                  content={renderTooltipContent(formation)}
                  duration={0}
                  arrow="false"
                  placement="bottom"
                  className="custom-tippy"
                ></Tippy>
              ) : (props.isDropdownAbregeActive ||
                  props.activeTab === "produit" ||
                  props.activeTab === "formation" ||
                  props.activeTab === "produit-search") &&
                formation.short_title !== undefined &&
                formation.short_title !== null ? (
                <span className="text-sm group w-16 lg:w-24 xl:w-28 2xl:w-32 truncate">
                  {formation.short_title}
                  {formation.short_title.length > 15 ? (
                    <p
                      className={`
                      group-hover:block  text-uimm-gray-1 absolute hidden shadow-md border px-2 py-1 -left-4 max-w-[350px] h-auto  !z-[900] bg-white rounded-md  ${
                        index < 2 ? "top-full" : "bottom-full"
                      }
                    `}
                      style={{
                        whiteSpace: "normal",
                        wordWrap: "break-word",
                        wordBreak: "break-word",
                        overflowWrap: "break-word",
                      }}
                    >
                      {formation.short_title}
                    </p>
                  ) : null}
                </span>
              ) : props.activeTab == "produit" ||
                props.activeTab === "formation" ||
                props.activeTab == "module" ||
                props.activeTab === "produit-search" ||
                props.activeTab === "formation-search" ? (
                <span className="text-sm group w-16 lg:w-24 xl:w-28 2xl:w-32 truncate"></span>
              ) : null}
            </div>

            <div className="flex flex-row relative items-center w-full max-h-32 mr-2 justify-between space-x-d4">
              <span
                className={`text-sm truncate group  w-40 lg:w-52 xl:w-64 3xl:w-[450px] ${
                  isEditable ? "2xl:w-68" : "2xl:w-72"
                }`}
              >
                {typeof formation.title == "string" ? formation.title : ""}
                {typeof formation.title == "string" &&
                formation.title.length > 15 ? (
                  <p
                    className={`
                      group-hover:block  text-uimm-gray-1 absolute hidden shadow-md border px-2 py-1 -left-4 max-w-[350px] h-auto  !z-[900] bg-white rounded-md  ${
                        index < 3 ? "top-full" : "bottom-full"
                      }
                    `}
                    style={{
                      whiteSpace: "normal",
                      wordWrap: "break-word",
                      wordBreak: "break-word",
                      overflowWrap: "break-word",
                    }}
                  >
                    {formation.title}
                  </p>
                ) : null}
              </span>
              <div
                className={`flex items-center justify-center w-full 3xl:w-auto ${
                  props.activeTab !== "produit" ? "" : "w-full"
                }   ${props.activeTab === "produit" ? " ml-4 md:ml-8 " : ""}
                 ${
                   props.activeTab === "programme"
                     ? " ml-4 md:ml-8 xl:ml-16 2xl:ml-20 xl:space-x-12"
                     : ""
                 }
                space-x-4`}
              >
                {props.isDropdownDomaineActive &&
                typeof formation.domain == "string" &&
                props.domainImageDictionnary !== undefined &&
                props.domainImageDictionnary[formation.domain] !== undefined ? (
                  <p className="w-8 text-center">
                    {props.domainImageDictionnary[formation.domain].code}
                  </p>
                ) : null}
                {props.isDropdownCertificationType ? (
                  <span className="text-sm truncate group w-20 lg:w-32 xl:w-40 2xl:w-64">
                    {formation.certif_type !== undefined &&
                    formation.certif_type !== null &&
                    typeof formation.certif_type == "string" &&
                    formation.certif_type.length > 30 ? (
                      <>
                        <p
                          className={`
                       group-hover:block  text-uimm-gray-1 absolute hidden shadow-md border px-2 py-1 -left-4 max-w-[350px] h-auto  !z-[900] bg-white rounded-md   ${
                         index < 2 ? "top-full" : "bottom-full"
                       }
                    `}
                        >
                          {formation.certif_type}
                        </p>
                        <p>{formation.certif_type}</p>
                      </>
                    ) : (
                      <p className="leading-3">
                        {formation.certif_type !== undefined &&
                        formation.certif_type !== null &&
                        typeof formation.certif_type == "string"
                          ? formation.certif_type
                          : "•"}
                      </p>
                    )}
                  </span>
                ) : null}
                {props.isDropdownOrigin ? (
                  <div className="w-10 ml-2 lg:w-12 xl:w-16 2xl:w-16">
                    {formation.origin}
                  </div>
                ) : null}
                {props.isDropdownCertifier ? (
                  <span className="text-sm w-20 truncate lg:w-20 xl:w-24 2xl:w-24">
                    {formation.certifier || "Non disponible"}
                  </span>
                ) : null}
                {props.isDropdownPublicActive ? (
                  props.activeTab === "formation" ? (
                    <span className="w-10 ml-2 lg:w-12 xl:w-16 2xl:w-16">
                      {Array.isArray(formation.public_type) &&
                      formation.public_type.length > 0
                        ? formation.public_type
                            .map(
                              (public_type: string, index: number) =>
                                public_type +
                                (index < formation.public_type.length - 1
                                  ? "/"
                                  : "")
                            )
                            .join("")
                        : ""}
                    </span>
                  ) : formation.public_type ? (
                    <span className="w-10 ml-2 lg:w-12 xl:w-16 2xl:w-16">
                      {formation.public_type}
                    </span>
                  ) : (
                    <span className="w-10 ml-2 lg:w-12 xl:w-16 2xl:w-16">
                      •
                    </span>
                  )
                ) : null}
                {props.isDropdownCompetenceTypeActive ? (
                  <div className="w-10 ml-8 lg:w-12 xl:w-16 2xl:w-16">
                    {formation.origin}
                  </div>
                ) : null}
                {props.isDropdownDureeActive ? (
                  typeof formation.quarter_day_duration == "number" ||
                  (typeof formation.hours_duration == "number" &&
                    formation.hours_duration != 0) ? (
                    <>
                      {props.activeTab !== "module" ? (
                        <>
                          {/* <span className="text-sm text-right w-8 lg:w-10 xl:w-12 2xl:w-16">
                            {(formation.hours_duration / 7).toFixed(1)}j
                          </span> */}
                          <span className="text-sm text-center w-11 lg:w-12 xl:w-28 ">
                            {formation.hours_duration}h
                          </span>
                        </>
                      ) : (
                        // Module duration show
                        <>
                          {" "}
                          <span className="text-sm text-right w-8 lg:w-10 xl:w-12 2xl:w-16">
                            {(typeof formation.quarter_day_duration == "number"
                              ? formation.quarter_day_duration / 4
                              : typeof formation.hours_duration == "number"
                              ? formation.hours_duration / 7
                              : 0
                            ).toFixed(1)}
                            j
                          </span>
                          <span className="text-sm text-center w-11 lg:w-12 xl:w-14 2xl:w-20 truncate">
                            {(typeof formation.quarter_day_duration == "number"
                              ? formation.quarter_day_duration * 1.75
                              : typeof formation.hours_duration == "number"
                              ? formation.hours_duration
                              : 0
                            ).toFixed(1)}
                            h
                          </span>
                        </>
                      )}
                    </>
                  ) : (
                    <span className="text-sm text-center w-20 lg:w-24 xl:w-28 ">
                      •
                    </span>
                  )
                ) : null}
                {/* {props.isDropdownAccreditationActive &&
                props.activeTab == "produit" ? (
                  <span className="text-sm text-center w-11 ml-0 lg:w-12 xl:w-14 2xl:w-20 truncate">
                    {formation.accreditation_month_duration} mois
                  </span>
                ) : null} */}
                {/* {props.isDropdownSiteActive ? (
                  <span className="w-10 ml-2 lg:w-12 xl:w-16 2xl:w-1">
                    {formation.site}
                  </span>
                ) : null} */}
                {props.activeTab == "produit-search" ||
                props.isDropdownInternalCode ? (
                  <span className="text-sm w-20 overflow-x-hidden lg:w-24 xl:w-32 2xl:w-32">
                    {formation.internal_code !== undefined &&
                    formation.internal_code !== null &&
                    formation.internal_code.length > 60 ? (
                      <p
                        className={` group-hover:block  text-uimm-gray-1 absolute hidden shadow-md border px-2 py-1 -left-4 max-w-[350px] h-auto  !z-[900] bg-white rounded-md 
                     ${index == 0 ? "top-full" : "bottom-full"}`}
                      >
                        {formation.internal_code || "•"}
                      </p>
                    ) : formation.internal_code !== undefined &&
                      formation.internal_code !== null ? (
                      formation.internal_code
                    ) : (
                      "•"
                    )}
                  </span>
                ) : null}

                {/* {props.isDropdownDiplomeActive ? (
                  <span className="text-sm w-20 lg:w-28 xl:w-32 2xl:w-36 truncate"></span>
                ) : null} */}
                {props.isDropdownExternalCreationDate ? (
                  <span className="text-sm w-20 lg:w-20 xl:w-24 2xl:w-24">
                    {formation.external_end_date || "Non disponible"}
                  </span>
                ) : null}
                {props.isDropdownExternalCode ? (
                  <span className="text-sm w-20 lg:w-20 xl:w-24 2xl:w-32">
                    {formation.external_code || "•"}
                  </span>
                ) : null}
                {props.isDropdownFinancementActive ? (
                  <span className="text-sm min-w-16 lg:min-w-20 xl:min-w-24 2xl:min-w-32 w-auto">
                    {formation.funders !== undefined &&
                    formation.funders !== null &&
                    formation.funders.length > 0 ? (
                      formation.funders.map(
                        (
                          funder: { id: number; name: string },
                          index: number
                        ) => (
                          <span key={index}>
                            {funder.name as string}
                            {index < formation.funders.length - 1 && ", "}
                          </span>
                        )
                      )
                    ) : (
                      <p>•</p>
                    )}
                  </span>
                ) : null}
              </div>
              <div className="flex flex-row justify-between items-center ">
                {props.isDropdownAuteurActive &&
                formation.owner !== undefined &&
                formation.owner !== null &&
                typeof formation.owner.first_name == "string" &&
                typeof formation.owner.last_name == "string" ? (
                  <span className="w-10 ml-2  lg:w-12 xl:w-16 2xl:w-16 pr-8">
                    <ProfilIcon
                      initials={getInitials(
                        formation.owner.first_name +
                          " " +
                          formation.owner.last_name
                      )}
                      white={false}
                      rounded={true}
                      className="!text-uimm-white !bg-uimm-blue-1 !border-uimm-blue-1"
                    />
                  </span>
                ) : null}
              </div>
              <div className="flex flex-row ml-auto justify-between items-center ">
                {props.isDropdownClientActive ? (
                  <span className="text-sm group ml-auto truncate w-40 lg:w-40 xl:w-44 2xl:w-44">
                    <p
                      className={`
                          group-hover:block  text-uimm-gray-1 absolute hidden shadow-md border px-2 py-1 -left-4 max-w-[350px] h-auto  !z-[900] bg-white rounded-md  ${
                            index < 2 ? "top-full" : "bottom-full"
                          }
                      `}
                    >
                      {formation.offer}
                    </p>
                    {formation.offer}
                  </span>
                ) : null}
                {props.isDropdownCommercialStatutActive ? (
                  <div
                    className="relative ml-auto grid place-items-center"
                    id={`status-dropdown-${formation.id}`}
                  >
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowStatutDropdown(
                          showStatutDropdown === formation.id
                            ? null
                            : formation.id
                        );
                      }}
                    >
                      {commercialStatusLoading ? (
                        <CustomSimpleLoader className="!w-6 !h-6  fill-uimm-blue-1" />
                      ) : (
                        getStatutIcon(
                          formation.clientwise_status,
                          formation.status === "valide" ? true : undefined
                        )
                      )}
                    </button>

                    <DropdownCommercialStatut
                      isOpen={showStatutDropdown === formation.id}
                      onToggle={() => {
                        setShowStatutDropdown(formation.id);
                      }}
                      setSortedFormations={setSortedFormations}
                      formation_id={formation.id}
                      width={` ${
                        index >= sortedFormations.length - 5 &&
                        sortedFormations.length > 10
                          ? "!top-0 translate-y-[0%] !mb-6"
                          : "!mt-6"
                      } w-full min-w-40 -translate-x-[42%] translate-y-[-8%] z-50 text-uimm-blue-2`}
                      showLabel={false}
                      routeId={formation.id}
                      handleChangeStatus={handleChangeCommercialStatus}
                      defaultConfig={null as any}
                      setOpenDropdown={setShowStatutDropdown as any}
                    />
                  </div>
                ) : null}
              </div>
              <div className="relative flex ml-auto justify-end min-w-36 group h-5 w-auto">
                <span
                  className={`text-sm ml-auto  text-right
                  ${
                    props.mode !== "multiSelect" && props.mode !== "select"
                      ? "group-hover:hidden"
                      : null
                  }
                  `}
                >
                  {formation.last_modif !== null &&
                  formation.last_modif !== undefined
                    ? formatDate(formation.last_modif)
                    : "Non disponible"}
                </span>
                {props.mode !== "multiSelect" && props.mode !== "select" ? (
                  <div className="hidden items-center rounded-r-md justify-end group-hover:flex space-x-2">
                    <HoverElements
                      formation={formation}
                      type={props.activeTab}
                      index={index}
                      user={user}
                      setIsOpenHistory={props.setIsOpenHistory}
                      setIsDeleteModalOpen={props.setIsModalDeleteOpen}
                      setIsDuplicateModalOpen={setDuplicateOpen}
                      handleOpenAlertModal={handleOpenAlertModal}
                      setIsModalCommercialLinkOpen={
                        props.setIsModalCommercialLinkOpen
                      }
                      handleOpenDuplicateModal={handleOpenDuplicateModal}
                      // ViewParentModal
                      handleOpenViewParentModal={handleOpenViewParentModal}
                      handleOpenPdf={handleOpenPdf}
                      isEditable={isEditable as boolean}
                    />
                  </div>
                ) : null}
              </div>
            </div>
          </div>
          {showEtatDropdown == formation.id &&
          props.mode !== "multiSelect" &&
          props.mode !== "select" &&
          props.activeTab == "programme" ? (
            <DropdownEtatProgramme
              setFilter={() => console.log("filter not active")}
              showPublie={true}
              isOpen={showEtatDropdown === formation.id}
              onToggle={() => {
                setShowEtatDropdown(formation.id);
              }}
              setSortedFormations={setSortedFormations}
              type={"editeur"}
              formation_id={formation.id}
              width={` ${
                index >= sortedFormations.length - 5 &&
                sortedFormations.length > 10
                  ? "!top-0 translate-y-[0%] !mb-6"
                  : "!mt-6"
              } w-full min-w-40 -translate-x-[85%] translate-y-[-5%] z-50 text-uimm-blue-2`}
              showLabel={false}
              routeStatus={props.activeTab}
              handleChangeStatus={handleChangeStatus}
              // dropdownRef={etatDropdownRef}
              defaultConfig={null as any}
              setOpenDropdown={setShowEtatDropdown as any}
            />
          ) : null}

          {showEtatDropdown == formation.id &&
          props.mode !== "multiSelect" &&
          props.mode !== "select" &&
          props.activeTab !== "programme" &&
          isEditable ? (
            <DropdownEtat
              setFilter={() => console.log("filter not active")}
              showPublie={true}
              isOpen={showEtatDropdown === formation.id}
              onToggle={() => {
                setShowEtatDropdown(formation.id);
              }}
              setSortedFormations={setSortedFormations}
              type={"editeur"}
              formation_id={formation.id}
              width={` ${
                index >= sortedFormations.length - 5 &&
                sortedFormations.length > 10
                  ? "!top-0 -translate-y-[110%] !mb-6"
                  : "!mt-6"
              } w-full min-w-40 -translate-x-[85%] translate-y-[-5%] z-50 text-uimm-blue-2`}
              showLabel={false}
              routeStatus={props.activeTab}
              handleChangeStatus={handleChangeStatus}
              // dropdownRef={etatDropdownRef}
              defaultConfig={null as any}
              setOpenDropdown={setShowEtatDropdown as any}
            />
          ) : null}
        </div>

        {props.mode !== "multiSelect" &&
        props.mode !== "select" &&
        isEditable ? (
          <div
            className="flex flex-row items-center  space-x-4"
            id={`etat-dropdown-${formation.id}`}
          >
            {statusLoading === formation.id ? (
              <div>
                <CustomSimpleLoader className="fill-uimm-blue-1 !w-6 !h-6" />
              </div>
            ) : (
              <button
                onClick={(e) => {
                  e.stopPropagation();

                  if (
                    props.activeTab !== "programme" ||
                    formation.owner.id == user.id
                  ) {
                    setShowEtatDropdown(
                      showEtatDropdown === formation.id ? null : formation.id
                    );
                  }
                }}
                className="w-6 h-6 grid pl-2  place-items-center"
              >
                <Tooltip
                  text={changeNameStatus(
                    formation.status as string,
                    props.activeTab == "programme" ? true : false
                  )}
                >
                  {getEtatIcon(
                    formation.status !== undefined
                      ? formation.status
                      : formation.status === "brouillon",
                    props.activeTab == "produit" &&
                      formation.status === "publie"
                      ? true
                      : false
                  )}
                </Tooltip>
                {/* <PublierIcon /> */}
              </button>
            )}
          </div>
        ) : null}
        {props.activeTab === "similar" ? (
          <Tooltip text={changeNameStatus(formation.status as string, false)}>
            <div className="flex flex-row items-center  space-x-4">
              {getEtatIcon(
                formation.status !== undefined
                  ? formation.status
                  : formation.status === "brouillon",
                false
              )}
            </div>
          </Tooltip>
        ) : null}
        {props.activeTab === "news" ? (
          <p>aaaa</p>
        ) : null}
      </div>
    </div>
  );
  return (
    <>
      <div
        className={`flex flex-col  justify-start space-y-4 w-full overflow-x-none ${
          props.mode === "multiSelect" ||
          props.mode === "select" ||
          props.activeTab === "commercial-link"
            ? "min-h-[31vh] max-h-[40vh] 3xl:max-h-[60vh] overflow-y-scroll"
            : "min-h-[100vh] xl:pt-24"
        }`}
      >
        <div className="flex flex-col justify-center pb-[200px] space-y-3 min-w-max">
          {props.isLoading ? (
            Array.from({
              length: props.mode === "multiSelect" ? 3 : 12,
            }).map((_, index) => (
              <div
                key={index}
                className="flex flex-row items-center w-full bg-gray-400 z-0 animate-pulse text-uimm-gray-3 h-9 px-2 py-1.5 rounded-lg"
              ></div>
            ))
          ) : sortedFormations !== undefined &&
            sortedFormations !== null &&
            sortedFormations.length > 0 &&
            sortedFormations[0] !== undefined ? (
            sortedFormations.map((item: any, index: number) => {
              return (
                <div key={index}>
                  {index == sortedFormations.length - 3 ? (
                    <div
                      ref={ref}
                      className=" h-0 !mt-0 "
                      key={"search_" + index}
                    ></div>
                  ) : null}
                  {renderFormationRow(item, index)}
                </div>
              );
            })
          ) : (
            <>
              <p
                className={`m-auto text-xl font-semibold uppercase  ${
                  props.mode !== "select" && props.mode !== "multiSelect"
                    ? "mt-32"
                    : "mt-4"
                }`}
              >
                Aucun contenu n&apos;a été trouvé
              </p>
            </>
          )}
          {props.paginationLoading ? (
            <div className="flex flex-row items-center w-full bg-gray-400 z-0 animate-pulse text-uimm-gray-3 h-9 px-2 py-1.5 rounded-lg"></div>
          ) : null}
        </div>
        {duplicateOpen ? (
          <DuplicateElementModal
            text=""
            isOpen={duplicateOpen}
            setIsOpen={setDuplicateOpen}
            item={elementDuplicateModal}
            type={props.activeTab}
            modalAddingLoading={props.modalAddingLoading}
            setSortedFormations={setSortedFormations}
            setModalAddingLoading={props.setModalAddingLoading}
            user={user}
          />
        ) : null}
        {/* ViewParentModal */}
        {viewParentModal ? (
          <ViewParentModal
            tab={props.activeTab}
            id={idViewParentModal}
            isOpen={viewParentModal}
            setIsOpen={setViewParentModal}
          />
        ) : null}
        <SignalementAlert
          elementId={idDuplicateModal}
          type={props.activeTab}
          user={user}
          isOpen={isOpenAlertModal}
          setIsOpen={setIsOpenAlertModal}
        />
        {/* <TextCustomTextarea /> */}
      </div>
    </>
  );
};

export default TableRow;
