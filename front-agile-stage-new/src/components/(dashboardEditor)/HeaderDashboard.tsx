"use client";
import { getIconForAuteur } from "../(dropdown)/DropdownContent/DropdownAuteur";
import { History } from "../../../public/icons/rowCrud/History";
import iconSet from "@/../public/fonts/selection.json";

import { Signal } from "../../../public/icons/Signal";

import SignalementAlert from "../(dashboard)/Modal/SignalementAlert";
import DropdownUpdate from "../(dropdown)/DropdownContent/DropdownUpdate";
import { CustomSimpleLoader } from "../(dashboard)/Modal/Create/Loader/CustomSimpleLoader";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { findTypeOf } from "@/utils/typeHandler/findTypeOf";
import { formatDate } from "@/utils/formatDate";
import { useSession } from "next-auth/react";
import { User } from "next-auth";
import IcomoonReact from "icomoon-react";
import { DurationFormData } from "../(dashboard)/Modal/formsModal";
import DropdownProgrammeUpdate from "../(dropdown)/DropdownContent/DropdownUpdateProgramme";
import ProgrammeSetting from "../(dashboard)/Modal/ProgrammeSetting";

import ProgrammeSave from "../(dashboard)/Modal/ProgrammeSave";
import { getEtatIcon, getIconByTypeAndPage } from "@/utils/iconsFunctions";
import DropdownStatutComponent from "../(dropdown)/DropdownContent/DropdownStatutComponent";
import HandleValidateUpdateModal from "../(dashboard)/Modal/validation/handleValidateUpdateModal";
import { MdClose } from "react-icons/md";
import { handleChangeStatusFetch } from "../(dashboard)/TableRow/tableRowFunctions";
import { fetchUpdateElement } from "@/utils/dashboard/update/fetchUpdateElement";
import { changeNameStatus } from "@/utils/changeNameStatus";
import Tooltip from "@/utils/tooltip/tooltip";
import CommercialSetting from "../(dashboard)/Modal/CommercialSetting";
import { findDurationToShow } from "@/utils/editor/page/findDurationToShow";
import { getHeader } from "@/utils/fetch/getHeader";

const HeaderDashboard = ({
  item,
  params,
  type,
  loading,
  setIsOpenHistory,
  isEditable,
  handleOpenPdf,
  blockRequest,
  setBlockRequest,
  durationFormData,
  handleChangeModalSave,
  handleChange,
  imageSrc,
}: {
  item: any;
  params: { tab: string; id: number };
  type: string;
  loading: boolean;
  setIsOpenHistory: (id: number) => void;
  isEditable: boolean;
  handleOpenPdf?: any;
  blockRequest: boolean;
  setBlockRequest: Dispatch<SetStateAction<boolean>>;
  durationFormData: DurationFormData;
  handleChangeModalSave: boolean;
  handleChange: (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
    id?: number
  ) => void;
  imageSrc: { index: string; file: File }[];
}) => {
  const session = useSession();
  const user: User = session?.data?.user as User;
  const idUser = session !== null ? user.id : null;
  const [isOpen, setIsOpen] = useState(false);
  const [showEtatDropdown, setShowEtatDropdown] = useState<boolean>(false);
  const [openValidateUpdateModal, setOpenValidateUpdateModal] =
    useState<boolean>(false);
  const [newStatus, setNewStatus] = useState<string>(
    item !== undefined && item.status !== undefined ? item.status : "brouillon"
  );
  const router = useRouter();
  const request = findTypeOf(type, true, true);

  const [fetchLoading, setFetchLoading] = useState<boolean>(false);
  const [calculateDurationToShow, setCalculateDurationToShow] =
    useState<string>(
      findDurationToShow(type, type, item, durationFormData as any)
    );
  const [showModalSettings, setShowModalSettings] = useState<boolean>(false);
  const [showModalSave, setShowModalSave] = useState<boolean>(false);
  const [itemLoading, setItemLoading] = useState<boolean>(true);
  const [formDataSetting, setFormDataSetting] = useState<null | {
    offer: string;
    title: string;
    public_type: string;
    domain: string;
    id: number;
    status: string;
    internal_code: string;
    clientwise_status: string;
    created_by: { first_name: string; last_name: string };
  }>(null);
  const [isStatut, setIsStatut] = useState(
    item !== undefined ? item.clientwise_status : ""
  );
  useEffect(() => {
    setFormDataSetting({
      offer: item.offer,
      title: item.title,
      public_type: item.public_type,
      domain: item.domain,
      id: item.id,
      status: item.status,
      internal_code: item.internal_code,
      clientwise_status: item.clientwise_status,
      created_by: item.created_by,
    });
  }, [item]);

  // Use effect to handle the maj of a duration
  useEffect(() => {
    const result = findDurationToShow(
      type,
      type,
      item,
      durationFormData as any
    );
    setCalculateDurationToShow(result);
  }, [
    item["quarter_day_duration"],
    item["hours_duration"],
    item["duration"],
    durationFormData,
  ]);

  const handleUpdateElement = async (
    statut: string,
    idUser: string,
    goodToGo?: boolean,
    pdf?: boolean,
    save?: boolean,
    status?: boolean,
    countOfPreEval?: number,
    countOfExam?: number
  ) => {
    fetchUpdateElement(
      item,
      statut,
      user,
      blockRequest,
      durationFormData,
      request,
      imageSrc,
      router,
      setOpenValidateUpdateModal,
      setNewStatus,
      setShowModalSave,
      setFetchLoading,
      handleOpenPdf,
      type,
      goodToGo,
      pdf,
      save,
      status,
      countOfPreEval,
      countOfExam,
      isEditable
    );
  };
  const addElement = (type: string) => {
    handleUpdateElement(
      newStatus !== "" ? newStatus : item.status,
      user.id,
      true,
      false,
      true
    );
  };

  const countOfPreEval =
    item !== undefined
      ? Array.isArray(item.sections) && item.sections[1]?.chapters
        ? item.sections[1].chapters.length
        : 0
      : 0;

  const countOfExam =
    item !== undefined
      ? Array.isArray(item.sections) && item.sections[4]?.chapters
        ? item.sections[4].chapters.length
        : 0
      : 0;

  const handleChangeCommercialStatus = (abrege: string, id: number) => {
    const statusURL = `${"programs/commercial_status/"}${id}/${abrege}`;
    const changeStatus = async (routeStatus: string) => {
      const response = await fetch(
        process.env.NEXT_API_DOMAIN + "api/" + statusURL,
        {
          method: "GET",
          headers: getHeader(user),
        }
      );
      if (!response.ok) {
        toast.error(
          "Une erreur est survenue lors du changement de statut commercial"
        );
      }
      const data = await response.json();
      setIsStatut(data.content.clientwise_status);
    };
    setFormDataSetting((prev) => {
      if (prev == null) {
        return null;
      }
      return { ...prev, clientwise_status: abrege };
    });
    changeStatus(statusURL);
  };
  // Loading Header
  if (loading) {
    return (
      <div className="w-full space-y-[0.5px]">
        <div
          className={`xl:grid flex 2xl:grid-rows-1 3xl:grid-rows-1 lg:grid-flow-col  shadow-lg shadow-black   h-auto py-2 xl:py-0 xl:h-10
       text-uimm-gray-1  px-8 w-full items-center justify-between ${
         !isEditable && params.tab === "produit"
           ? "bg-uimm-white"
           : "bg-[#ffff]"
       }`}
        >
          <div className="hidden xl:grid xl:grid-cols-2 xl:min-w-[20vw] xl:grid-flow-col w-full gap-6 ml-12">
            <div className="flex flex-row items-center w-[70%] bg-gray-400 z-0 animate-pulse text-uimm-gray-3 h-5 px-2 py-1.5 rounded-lg"></div>
            <div className="flex flex-row items-center w-[70%] bg-gray-400 z-0 animate-pulse text-uimm-gray-3 h-5 px-2 py-1.5 rounded-lg"></div>
          </div>
          <div className="hidden xl:grid xl:grid-cols-2 xl:min-w-[20vw] xl:grid-flow-col w-full gap-6 ml-6">
            <div className="flex flex-row items-center w-[70%] bg-gray-400 z-0 animate-pulse text-uimm-gray-3 h-5 px-2 py-1.5 rounded-lg"></div>
            <div className="flex flex-row items-center w-[70%] bg-gray-400 z-0 animate-pulse text-uimm-gray-3 h-5 px-2 py-1.5 rounded-lg"></div>
          </div>
          <div className="grid grid-cols-3 w-full gap-6 ml-6 justify-items-end items-center">
            <div className="flex xl:hidden flex-row  items-center w-full bg-gray-400 z-0 animate-pulse text-uimm-gray-3 h-5 px-2 py-1.5 rounded-lg"></div>
            <div className="flex flex-row items-center w-full bg-gray-400 z-0 animate-pulse text-uimm-gray-3 h-5 px-2 py-1.5 rounded-lg"></div>
            <div className="flex relative space-x-8 ">
              <button onClick={() => setShowEtatDropdown(true)}>
                {/* Écrire la logique d'envoi ici en appellant une fonction depuis de le header */}
                <CustomSimpleLoader className="!w-6 !h-6 fill-uimm-blue-1"></CustomSimpleLoader>
              </button>
            </div>
            {!isEditable && false ? (
              <div className="flex space-x-8 items-start">
                <button onClick={() => setIsOpen(true)}>
                  <Signal
                    className="w-6 h-6"
                    fillcolor={
                      !isEditable && params.tab === "produit"
                        ? "#fff"
                        : "#424242"
                    }
                  />
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    );
  }
  // Visible loader
  return (
    <div className="xl:w-[calc(100vw-3rem)]  fixed left-0 xl:left-12 w-full top-12 xl:top-0 z-40 space-y-[0.5px]">
      {openValidateUpdateModal ? (
        <HandleValidateUpdateModal
          setIsOpen={setOpenValidateUpdateModal}
          setBlockRequest={setBlockRequest}
          setShowModalSave={setShowModalSave}
        />
      ) : null}
      <div
        className={`grid grid-rows-1 grid-flow-col xl:flex space-x-2 2xl:space-x-4  shadow-sm shadow-uimm-gray-1 h-auto py-2 xl:py-0 xl:h-10
       text-uimm-gray-1  px-8 w-full items-center justify-between ${
         !isEditable && params.tab === "produit"
           ? "bg-uimm-white"
           : "bg-[#ffff]"
       }
       `}
      >
        <div className="flex space-x-4 items-center ">
          <div className="relative group flex">
            {type == "programme" ? (
              <IcomoonReact
                icon="programme-client"
                iconSet={iconSet}
                className="w-5 h-5 absolute top-1 -left-1"
              />
            ) : (
              <div className=" my-auto">
                {getIconByTypeAndPage(
                  type,
                  type == "formation" || type == "produit"
                    ? typeof item.type == "string"
                      ? (item.type as string)
                      : type
                    : type,
                  item.status !== "publie" ? item.status : "valide"
                )}
              </div>
            )}
            <p className="font-semibold text-lg pl-5">
              {item?.title.substring(0, 50) || "Titre en chargement ... "}
            </p>

            {item.title.length >= 50 ? (
              <p className=" group-hover:block  text-uimm-gray-1 absolute hidden shadow-md border px-2 py-1 -left-4 max-w-[350px] h-auto  !z-[900] bg-white rounded-md  top-full">
                {item.title || "Titre en chargement ... "}
              </p>
            ) : null}
          </div>
        </div>
        {params.tab !== "fiche-commerciale" &&
        params.tab !== "fiche-contractuelle" ? (
          <>
            <div className="hidden xl:flex">
              <div className="flex space-x-4">
                <p
                  className={`
                        text-uimm-gray-2
                    `}
                >
                  Durée
                </p>
                <p className="font-semibold">
                  {calculateDurationToShow ?? "Pas de durée spécifiée"}
                </p>
              </div>
            </div>
          </>
        ) : null}
        {params.tab !== "kit-commercial" &&
        item["internal_code"] !== undefined ? (
          <div className="flex space-x-2">
            <p className={`text-uimm-gray-2`}>Code Interne</p>
            <p className="font-semibold max-w-[300px] truncate">
              {item["internal_code"]}
            </p>
          </div>
        ) : null}
        {params.tab !== "bloc" &&
        params.tab !== "competence" &&
        params.tab !== "fiche-commerciale" &&
        params.tab !== "fiche-contractuelle" &&
        item["external_code"] !== undefined ? (
          <div className=" hidden xl:flex space-x-2">
            <p
              className={`${
                !isEditable && params.tab === "produit"
                  ? "text-uimm-white"
                  : "text-uimm-gray-2"
              }`}
            >
              Code National
            </p>
            <p className="font-semibold">{item["external_code"]}</p>
          </div>
        ) : null}

        <div
          className={`flex ${
            params.tab == "fiche-commerciale" || "fiche-contractuelle"
              ? "ml-auto"
              : null
          }`}
        >
          <button onClick={() => setIsOpenHistory(item["id"])}>
            <History className="w-6 h-6" fillcolor={"#424242"} />
          </button>
          <p className="font-semibold ml-1">
            {formatDate(item.last_modif, true, true)}
          </p>
        </div>
        {params.tab !== "fiche-commerciale" || "fiche-contractuelle" ? (
          <div className="hidden items-center xl:flex space-x-2">
            <p className={`${"text-uimm-gray-2"} mr-2`}>Auteur</p>
            {item.created_by !== undefined && item.created_by !== null
              ? getIconForAuteur(item.created_by, false, true)
              : "Aucun auteur trouvé"}
          </div>
        ) : null}

        {params.tab !== "fiche-commerciale" &&
        params.tab !== "fiche-contractuelle" &&
        params.tab !== "formation" &&
        params.tab == "programme" ? (
          <div className="flex space-x-2">
            <p className="text-uimm-gray-2">Client</p>
            {formDataSetting && (
              <p className="font-semibold">{formDataSetting.offer}</p>
            )}
          </div>
        ) : null}
        <div className="flex relative space-x-2 ">
          {!fetchLoading ? (
            <>
              <div className="relative ml-2 grid place-items-center">
                {type == "offre" ? (
                  <DropdownStatutComponent
                    item={item}
                    clientwise_status={isStatut}
                    idUser={idUser}
                    handleChangeCommercialStatus={handleChangeCommercialStatus}
                  />
                ) : null}
              </div>
              <button
                onClick={() => {
                  if (!isEditable || item.status == "publie") {
                    return;
                  }
                  if (
                    [
                      "produit",
                      "programme",
                      "formation",
                      "module",
                      "competence",
                      "bloc",
                      "certification",
                    ].includes(type)
                  ) {
                    setShowEtatDropdown((prev) => !prev);
                  }
                }}
              >
                {/* Écrire la logique d'envoi ici en appellant une fonction depuis de le header */}
                <Tooltip
                  text={changeNameStatus(
                    item.status as string,
                    type == "programme" ? true : false
                  )}
                >
                  {getEtatIcon((item as any).status)}
                </Tooltip>
                {params.tab === "programme" ? (
                  <DropdownProgrammeUpdate
                    showPublie={true}
                    isOpen={showEtatDropdown}
                    onToggle={() => {
                      setShowEtatDropdown(true);
                    }}
                    type={"editeur"}
                    width={`
                      !mt-6
                      w-full min-w-40 -translate-x-[85%] translate-y-[-5%] z-50 text-uimm-blue-2
                    `}
                    showLabel={false}
                    handleOptionClick={(option) =>
                      handleUpdateElement(
                        option.abrege !== null && option.abrege !== undefined
                          ? option.abrege
                          : "",
                        idUser as string,
                        false,
                        false,
                        false,
                        true
                      )
                    }
                    routeStatus={type}
                    defaultConfig={{} as any}
                    setOpenDropdown={setShowEtatDropdown as any}
                  />
                ) : (
                  <DropdownUpdate
                    showPublie={true}
                    isOpen={showEtatDropdown}
                    onToggle={() => {
                      setShowEtatDropdown(true);
                    }}
                    type={"editeur"}
                    width={`
                      !mt-6
                    w-full min-w-40 -translate-x-[85%] translate-y-[-5%] z-50 text-uimm-blue-2`}
                    showLabel={false}
                    handleOptionClick={(option) => {
                      {
                        handleChange({
                          target: { name: "status", value: option.abrege },
                        } as any);
                        handleChangeStatusFetch(
                          option.abrege !== null && option.abrege !== undefined
                            ? option.abrege
                            : "",
                          item.id,
                          type,
                          user,
                          [],
                          setFetchLoading as any,
                          () => {
                            console.log("Function pour pas que ça casse");
                          },
                          setShowEtatDropdown as any,
                          true
                        );
                      }
                    }}
                    routeStatus={type}
                    defaultConfig={{} as any}
                    setOpenDropdown={setShowEtatDropdown as any}
                  />
                )}
              </button>
              {showModalSettings ? (
                type == "programme" ? (
                  <ProgrammeSetting
                    showValue={true}
                    isOpen={showModalSettings}
                    setIsOpen={setShowModalSettings}
                    durationFormData={durationFormData}
                    user={user}
                    type={type}
                    setFormDataSetting={setFormDataSetting}
                    formDataSetting={formDataSetting}
                  />
                ) : type == "fiche-commerciale" ? (
                  <CommercialSetting
                    showValue={true}
                    isOpen={showModalSettings}
                    setIsOpen={setShowModalSettings}
                    durationFormData={durationFormData}
                    user={user}
                    item={item}
                    handleChange={handleChange}
                  />
                ) : type == "fiche-contractuelle" ? (
                  <CommercialSetting
                    showValue={true}
                    isOpen={showModalSettings}
                    setIsOpen={setShowModalSettings}
                    durationFormData={durationFormData}
                    user={user}
                    item={item}
                    handleChange={handleChange}
                  />
                ) : null
              ) : null}
              {showModalSave ? (
                <ProgrammeSave
                  formData={item}
                  isOpen={showModalSave}
                  setIsOpen={setShowModalSave}
                  addElement={addElement}
                  user={user}
                  type={type}
                  dataSave={item}
                  countOfPreEval={countOfPreEval}
                  countOfExam={countOfExam}
                />
              ) : null}
              {type == "programme" ||
              type == "formation" ||
              type == "produit" ||
              type == "fiche-commerciale" ||
              type == "fiche-contractuelle" ? (
                <>
                  <Tooltip text="Afficher le pdf">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleUpdateElement(
                          item["status"],
                          idUser as string,
                          false,
                          true,
                          isEditable
                        );
                      }}
                    >
                      <IcomoonReact
                        icon="PDF-rempli"
                        iconSet={iconSet}
                        className="w-[17px] h-[17px] mb-0.5 !text-uimm-gray-1"
                      />
                    </button>
                  </Tooltip>
                  {(type == "programme" ||
                    type == "fiche-commerciale" ||
                    "fiche-contractuelle") &&
                  isEditable ? (
                    <>
                      <Tooltip text="Paramètres">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setShowModalSettings(true);
                          }}
                        >
                          <IcomoonReact
                            icon="settings"
                            iconSet={iconSet}
                            className="w-[17px] h-[17px] mb-0.5 !text-uimm-gray-1"
                          />
                        </button>
                      </Tooltip>
                    </>
                  ) : null}
                </>
              ) : null}
              {/* SAVE */}
              {isEditable ? (
                <Tooltip text="Enregistrer">
                  <button
                    data-test-id="save"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleUpdateElement(
                        item["status"],
                        idUser as string,
                        false,
                        false,
                        true,
                        false,
                        countOfPreEval,
                        countOfExam
                      );
                    }}
                  >
                    <IcomoonReact
                      icon="save"
                      iconSet={iconSet}
                      className="w-[20px] h-[20px] mb-0.5 !text-uimm-gray-1"
                    />
                  </button>
                </Tooltip>
              ) : null}
              {!isEditable ? (
                <Tooltip text="Signaler une erreur">
                  <div className="flex space-x-8 items-center">
                    <button onClick={() => setIsOpen(true)}>
                      <Signal
                        className="w-[17px] h-[17px]"
                        fillcolor={"#424242"}
                      />
                    </button>
                  </div>
                </Tooltip>
              ) : null}
              <Tooltip text="Quitter">
                <button
                  onClick={() => {
                    if (
                      !isEditable ||
                      (item.status == "publie" && type == "produit")
                    ) {
                      router.back();
                      return;
                    }
                    if (
                      (item.status !== "publie" &&
                        (type == "produit" || type == "programme")) ||
                      type !== "produit"
                    )
                      if (handleChangeModalSave) {
                        if (blockRequest) {
                          setOpenValidateUpdateModal(true);
                        } else {
                          setShowModalSave(true);
                        }
                      } else {
                        setFetchLoading(true);
                        router.back();
                      }
                  }}
                  className="flex items-start "
                >
                  <MdClose className="w-6 h-6 mx-auto" />
                </button>
              </Tooltip>
            </>
          ) : (
            <CustomSimpleLoader className="fill-uimm-blue-1 !w-6 !h-6" />
          )}
        </div>
        <SignalementAlert
          user={user}
          type={type}
          elementId={item.id}
          isOpen={isOpen}
          setIsOpen={setIsOpen}
        />
      </div>
    </div>
  );
};

export default HeaderDashboard;
