import { Copy } from "../../../../public/icons/rowCrud/Copy";
import { Download } from "../../../../public/icons/rowCrud/Download";

import { History } from "../../../../public/icons/rowCrud/History";
import iconSet from "../../../../public/fonts/selection.json";

import { usePathname } from "next/navigation";
import { Dispatch, SetStateAction } from "react";
import { Signal } from "../../../../public/icons/Signal";
import { User } from "next-auth";
import IcomoonReact from "icomoon-react";
import { ProduitFormData } from "../Modal/formsModal";
import Tooltip from "@/utils/tooltip/tooltip";
import { BlocDataInterface, CompetenceDataInterface, ModuleDataInterface } from "@/interfaces/dataInterface";

export default function HoverElements({
  type,
  formation,
  index,
  setIsOpenHistory,
  setIsDuplicateModalOpen,
  handleOpenAlertModal,
  setIsModalCommercialLinkOpen,
  handleOpenDuplicateModal,
  // ViewParentModal
  handleOpenViewParentModal,
  handleOpenPdf,
  isEditable,
  user,
}: {
  type: string;
  formation: any;
  index: number;
  setIsOpenHistory: any;
  setIsDeleteModalOpen: any;
  setIsDuplicateModalOpen: Dispatch<SetStateAction<boolean>>;
  handleOpenAlertModal: (id: number) => void;
  setIsModalCommercialLinkOpen?: Dispatch<SetStateAction<boolean>>;
  handleOpenDuplicateModal: (formation: any) => void;
  // ViewParentModal
  handleOpenViewParentModal: (formation: any) => void;
  handleOpenPdf: (formation: any) => void;
  isEditable: boolean;
  user: User;
}) {
  const pathName = usePathname();
  return (
    <>
      {type === "module" ? (
        <>
          <Tooltip text="Voir les parents">
            <button
              onClick={(e) => {
                e.stopPropagation(), handleOpenViewParentModal(formation as unknown as ModuleDataInterface);
              }}
            >
              <IcomoonReact
                icon="link-document"
                iconSet={iconSet}
                color={"#424242"}
                className="h-5 w-5 "
              ></IcomoonReact>
            </button>
          </Tooltip>
          <Tooltip text="Dupliquer">
            <button
              onClick={(e) => {
                e.stopPropagation(), handleOpenDuplicateModal(formation);
              }}
            >
              <Copy
                className="w-5 h-5 cursor-pointer"
                fillcolor={"#424242"}
              ></Copy>
            </button>
          </Tooltip>
          <Tooltip text="Historique">
            <button
              onClick={(e) => {
                e.stopPropagation(), setIsOpenHistory(formation.id);
              }}
            >
              <History
                className="w-5 h-5 cursor-pointer rounded-r-md"
                fillcolor={"#424242"}
              ></History>
            </button>
          </Tooltip>
          {!isEditable && false ? (
            <Tooltip text="Signaler un problème">
              <button
                onClick={(e) => {
                  e.stopPropagation(), handleOpenAlertModal(formation.id);
                }}
              >
                <Signal
                  className="w-5 h-5 cursor-pointer rounded-r-md"
                  fillcolor={"#424242"}
                />
              </button>
            </Tooltip>
          ) : null}
        </>
      ) : null}

      {type === "competence" ? (
        <>
          <Tooltip text="Voir les parents">
            <button
              onClick={(e) => {
                e.stopPropagation(), handleOpenViewParentModal(formation as unknown as CompetenceDataInterface);
              }}
            >
              <IcomoonReact
                icon="link-document"
                iconSet={iconSet}
                color={formation.status !== "publie" ? "#424242" : "#fff"}
                className="h-5 w-5 "
              ></IcomoonReact>
            </button>
          </Tooltip>
          <Tooltip text="Dupliquer">
            <button
              onClick={(e) => {
                e.stopPropagation(), handleOpenDuplicateModal(formation);
              }}
            >
              <Copy
                className="w-5 h-5 cursor-pointer"
                fillcolor={"#424242"}
              ></Copy>
            </button>
          </Tooltip>
          <Tooltip text="Historique">
            <button
              onClick={(e) => {
                e.stopPropagation(), setIsOpenHistory(formation.id);
              }}
            >
              <History
                className="w-5 h-5 cursor-pointer rounded-r-md"
                fillcolor={"#424242"}
              ></History>
            </button>
          </Tooltip>
          {!isEditable && false ? (
            <Tooltip text="Signaler un problème">
              <button
                onClick={(e) => {
                  e.stopPropagation(), handleOpenAlertModal(formation.id);
                }}
              >
                <Signal
                  className="w-5 h-5 cursor-pointer rounded-r-md"
                  fillcolor={"#424242"}
                />
              </button>
            </Tooltip>
          ) : null}
        </>
      ) : null}

      {type === "bloc" ? (
        <>
          <Tooltip text="Voir les parents">
            <button
              onClick={(e) => {
                e.stopPropagation(), handleOpenViewParentModal(formation as unknown as BlocDataInterface);
              }}
            >
              <IcomoonReact
                icon="link-document"
                iconSet={iconSet}
                color={formation.status !== "publie" ? "#424242" : "#fff"}
                className="h-5 w-5 "
              ></IcomoonReact>
            </button>
          </Tooltip>
          <Tooltip text="Dupliquer">
            <button
              onClick={(e) => {
                e.stopPropagation(), handleOpenDuplicateModal(formation);
              }}
            >
              <Copy
                className="w-5 h-5 cursor-pointer"
                fillcolor={"#424242"}
              ></Copy>
            </button>
          </Tooltip>
          <Tooltip text="Historique">
            <button
              onClick={(e) => {
                e.stopPropagation(), setIsOpenHistory(formation.id);
              }}
            >
              <History
                className="w-5 h-5 cursor-pointer rounded-r-md"
                fillcolor={"#424242"}
              ></History>
            </button>
          </Tooltip>
          {!isEditable && false ? (
            <button
              onClick={(e) => {
                e.stopPropagation(), handleOpenAlertModal(formation.id);
              }}
            >
              <Signal
                className="w-5 h-5 cursor-pointer rounded-r-md"
                fillcolor={"#424242"}
              />
            </button>
          ) : null}
        </>
      ) : null}

      {type === "certification" ? (
        <>
          <Tooltip text="Dupliquer">
            <button
              onClick={(e) => {
                e.stopPropagation(), handleOpenDuplicateModal(formation);
              }}
            >
              <Copy
                className="w-5 h-5 cursor-pointer"
                fillcolor={"#424242"}
              ></Copy>
            </button>
          </Tooltip>
          <Tooltip text="Historique">
            <button
              onClick={(e) => {
                e.stopPropagation(), setIsOpenHistory(formation.id);
              }}
            >
              <History
                className="w-5 h-5 cursor-pointer rounded-r-md"
                fillcolor={"#424242"}
              ></History>
            </button>
          </Tooltip>
          {!isEditable && false ? (
            <button
              onClick={(e) => {
                e.stopPropagation(), handleOpenAlertModal(formation.id);
              }}
            >
              <Signal
                className="w-5 h-5 cursor-pointer rounded-r-md"
                fillcolor={"#424242"}
              />
            </button>
          ) : null}
        </>
      ) : type === "formation" ? (
        <>
          <Tooltip text="Afficher le pdf">
            <button
              onClick={(e) => {
                e.stopPropagation(), handleOpenPdf(formation);
              }}
            >
              <IcomoonReact
                icon="PDF-rempli"
                iconSet={iconSet}
                color={formation.status !== "publie" ? "#424242" : "#fff"}
                className="h-5 w-5 "
              />
            </button>
          </Tooltip>
          {isEditable ? (
            <Tooltip text="Dupliquer">
              <button
                onClick={(e) => {
                  e.stopPropagation(), handleOpenDuplicateModal(formation);
                }}
              >
                <Copy
                  className="w-5 h-5 cursor-pointer"
                  fillcolor={formation.status !== "publie" ? "#424242" : "#fff"}
                ></Copy>
              </button>
            </Tooltip>
          ) : null}

          {/* {isEditable && formation.status !== "publie" ? (
            <Link href={pathName + "/editor/" + formation.id}>
              <Edit
                className="w-5 h-5 cursor-pointer"
                fillcolor={formation.status !== "publie" ? "#424242" : "#fff"}
              ></Edit>
            </Link>
          ) : (
            <Link href={pathName + "/editor/" + formation.id}>
              <Open
                className="w-5 h-5 cursor-pointer"
                fillcolor={formation.status !== "publie" ? "#424242" : "#fff"}
              ></Open>
            </Link>
          )} */}
          {/* <button onClick={() => console.log("download")}>
            <IcomoonReact
              icon="open_in_new"
              iconSet={iconSet}
              className={`w-[17px] h-[17px] mb-0.5  ${
                formation.status !== "publie"
                  ? "!text-uimm-blue-1"
                  : "!text-uimm-white"
              } `}
            />
          </button> */}
          <Tooltip text="Historique">
            <button
              onClick={(e) => {
                e.stopPropagation(), setIsOpenHistory(formation.id);
              }}
            >
              <History
                className="w-5 h-5 cursor-pointer rounded-r-md"
                fillcolor={formation.status !== "publie" ? "#424242" : "#fff"}
              ></History>
            </button>
          </Tooltip>
          {true ? (
            <Tooltip text="Signaler un problème">
              <button
                onClick={(e) => {
                  e.stopPropagation(), handleOpenAlertModal(formation.id);
                }}
              >
                <Signal
                  className="w-5 h-5 cursor-pointer rounded-r-md"
                  fillcolor={formation.status !== "publie" ? "#424242" : "#fff"}
                />
              </button>
            </Tooltip>
          ) : null}
        </>
      ) : type === "produit" ? (
        <>
          <Tooltip text="Afficher le pdf">
            <button
              onClick={(e) => {
                e.stopPropagation(), handleOpenPdf(formation);
              }}
            >
              <IcomoonReact
                icon="PDF-rempli"
                iconSet={iconSet}
                color={formation.status !== "publie" ? "#424242" : "#fff"}
                className="h-5 w-5 "
              />
            </button>
          </Tooltip>
          <Tooltip text="Dupliquer">
            <button
              onClick={(e) => {
                e.stopPropagation(), handleOpenDuplicateModal(formation);
              }}
            >
              <Copy
                className="w-5 h-5 cursor-pointer"
                fillcolor={formation.status !== "publie" ? "#424242" : "#fff"}
              ></Copy>
            </button>
          </Tooltip>

          {/* {isEditable && formation.status !== "publie" ? (
            <Link href={pathName + "/editor/" + formation.id}>
              <Edit
                className="w-5 h-5 cursor-pointer"
                fillcolor={formation.status !== "publie" ? "#424242" : "#fff"}
              ></Edit>
            </Link>
          ) : (
            <Link href={pathName + "/editor/" + formation.id}>
              <Open
                className="w-5 h-5 cursor-pointer"
                fillcolor={formation.status !== "publie" ? "#424242" : "#fff"}
              ></Open>
            </Link>
          )} */}
          {/* <button onClick={() => console.log("download")}>
            <IcomoonReact
              icon="open_in_new"
              iconSet={iconSet}
              className={`w-[17px] h-[17px] mb-0.5  ${
                formation.status !== "publie"
                  ? "!text-uimm-blue-1"
                  : "!text-uimm-white"
              } `}
            />
          </button> */}
          <Tooltip text="Historique">
            <button
              onClick={(e) => {
                e.stopPropagation(), setIsOpenHistory(formation.id);
              }}
            >
              <History
                className="w-5 h-5 cursor-pointer rounded-r-md"
                fillcolor={formation.status !== "publie" ? "#424242" : "#fff"}
              ></History>
            </button>
          </Tooltip>
          {true ? (
            <Tooltip text="Signaler un problème">
              <button
                onClick={(e) => {
                  e.stopPropagation(), handleOpenAlertModal(formation.id);
                }}
              >
                <Signal
                  className="w-5 h-5 cursor-pointer rounded-r-md"
                  fillcolor={formation.status !== "publie" ? "#424242" : "#fff"}
                />
              </button>
            </Tooltip>
          ) : null}
        </>
      ) : type === "programme" ? (
        <>
          <Tooltip text="Afficher le pdf">
            <button
              onClick={(e) => {
                e.stopPropagation(), handleOpenPdf(formation);
              }}
            >
              <IcomoonReact
                icon="PDF-rempli"
                iconSet={iconSet}
                color={formation.status !== "publie" ? "#424242" : "#fff"}
                className="h-5 w-5 "
              />
            </button>
          </Tooltip>
          <Tooltip text="Dupliquer">
            <button
              onClick={(e) => {
                e.stopPropagation(), handleOpenDuplicateModal(formation);
              }}
            >
              <Copy
                className="w-5 h-5 cursor-pointer"
                fillcolor={"#424242"}
              ></Copy>
            </button>
          </Tooltip>
          {/* <Tooltip text="Télécharger">
            <button onClick={() => console.log("download")}>
              <Download className="w-6 h-6" fillcolor={"#424242"} />
            </button>
          </Tooltip> */}
          <Tooltip text="Historique">
            <button
              onClick={(e) => {
                e.stopPropagation(), setIsOpenHistory(formation.id);
              }}
            >
              <History
                className="w-5 h-5 cursor-pointer rounded-r-md"
                fillcolor={"#424242"}
              ></History>
            </button>
          </Tooltip>
          {!isEditable && false ? (
            <Tooltip text="Signaler un problème">
              <button
                onClick={(e) => {
                  e.stopPropagation(), handleOpenAlertModal(formation.id);
                }}
              >
                <Signal
                  className="w-5 h-5 cursor-pointer rounded-r-md"
                  fillcolor={"#424242"}
                />
              </button>
            </Tooltip>
          ) : null}
        </>
      ) : null}
      {type === "fiche-commerciale" ? (
        <>
          <Tooltip text="Dupliquer">
            <button
              onClick={(e) => {
                e.stopPropagation(), handleOpenDuplicateModal(formation);
              }}
            >
              <Copy
                className="w-5 h-5 cursor-pointer"
                fillcolor={"#424242"}
              ></Copy>
            </button>
          </Tooltip>

          {!isEditable && false ? (
            <Tooltip text="Signaler un problème">
              <button
                onClick={(e) => {
                  e.stopPropagation(), handleOpenAlertModal(formation.id);
                }}
              >
                <Signal
                  className="w-5 h-5 cursor-pointer rounded-r-md"
                  fillcolor={"#424242"}
                />
              </button>
            </Tooltip>
          ) : null}
          <Tooltip text="Afficher le pdf">
            <button
              onClick={(e) => {
                e.stopPropagation(), handleOpenPdf(formation);
              }}
            >
              <IcomoonReact
                icon="PDF-rempli"
                iconSet={iconSet}
                color={formation.status !== "publie" ? "#424242" : "#fff"}
                className="h-5 w-5 "
              />
            </button>
          </Tooltip>

          {/* <button onClick={() => console.log("download")}>
            <Download className="w-6 h-6" fillcolor={"#424242"} />
          </button> */}
          <Tooltip text="Historique">
            <button
              onClick={(e) => {
                e.stopPropagation(), setIsOpenHistory(formation.id);
              }}
            >
              <History
                className="w-5 h-5 cursor-pointer rounded-r-md"
                fillcolor={"#424242"}
              ></History>
            </button>
          </Tooltip>
          {!isEditable && false ? (
            <Tooltip text="Signaler un problème">
              <button
                onClick={(e) => {
                  e.stopPropagation(), handleOpenAlertModal(formation.id);
                }}
              >
                <Signal
                  className="w-5 h-5 cursor-pointer rounded-r-md"
                  fillcolor={"#424242"}
                />
              </button>
            </Tooltip>
          ) : null}
        </>
      ) : null}
      {type === "fiche-contractuelle" ? (
        <>
          <Tooltip text="Dupliquer">
            <button
              onClick={(e) => {
                e.stopPropagation(), handleOpenDuplicateModal(formation);
              }}
            >
              <Copy
                className="w-5 h-5 cursor-pointer"
                fillcolor={"#424242"}
              ></Copy>
            </button>
          </Tooltip>

          {!isEditable && false ? (
            <Tooltip text="Signaler un problème">
              <button
                onClick={(e) => {
                  e.stopPropagation(), handleOpenAlertModal(formation.id);
                }}
              >
                <Signal
                  className="w-5 h-5 cursor-pointer rounded-r-md"
                  fillcolor={"#424242"}
                />
              </button>
            </Tooltip>
          ) : null}
          <Tooltip text="Afficher le pdf">
            <button
              onClick={(e) => {
                e.stopPropagation(), handleOpenPdf(formation);
              }}
            >
              <IcomoonReact
                icon="PDF-rempli"
                iconSet={iconSet}
                color={formation.status !== "publie" ? "#424242" : "#fff"}
                className="h-5 w-5 "
              />
            </button>
          </Tooltip>

          {/* <button onClick={() => console.log("download")}>
            <Download className="w-6 h-6" fillcolor={"#424242"} />
          </button> */}
          <Tooltip text="Historique">
            <button
              onClick={(e) => {
                e.stopPropagation(), setIsOpenHistory(formation.id);
              }}
            >
              <History
                className="w-5 h-5 cursor-pointer rounded-r-md"
                fillcolor={"#424242"}
              ></History>
            </button>
          </Tooltip>
          {!isEditable && false ? (
            <Tooltip text="Signaler un problème">
              <button
                onClick={(e) => {
                  e.stopPropagation(), handleOpenAlertModal(formation.id);
                }}
              >
                <Signal
                  className="w-5 h-5 cursor-pointer rounded-r-md"
                  fillcolor={"#424242"}
                />
              </button>
            </Tooltip>
          ) : null}
        </>
      ) : null}
      {/* <>
            <button onClick={() => setIsDuplicateModalOpen(true)}>
              <Copy
                className="w-5 h-5 cursor-pointer"
                fillcolor={
                  formation.status === "valide" || formation.origin === "Local"
                    ? "#424242"
                    : "#424242"
                }
              ></Copy>
            </button>
          {type === "programme" ? <Download className="w-6 h-6" /> : null}
          <Link href={pathName + "/editor/" + index}>
            <Edit
              className="w-5 h-5 cursor-pointer"
              fillcolor={
                formation.etat_id === 1 ||
                (formation.origin === "National" && user?.role !== "admin") ||
                (formation.origin === "Local" && user?.role !== "admin")
                  ? "#424242"
                  : "#424242"
              }
            ></Edit>
          </Link>
          {type === "kit" ? (
            <>
              <button>
                <IcomoonReact
                  icon="open_in_new"
                  iconSet={iconSet}
                  className="h-5 w-5 "
                />
              </button>
              <button onClick={() => setIsModalCommercialLinkOpen !== undefined ? setIsModalCommercialLinkOpen(true):null}>
                <IcomoonReact
                  icon="insert-link"
                  iconSet={iconSet}
                  className="h-5 w-5 "
                />
              </button>
              <button onClick={(e) => {e.stopPropagation(), handleOpenAlertModal(formation.id)}}>
                <Signal
                  className="w-5 h-5 cursor-pointer rounded-r-md"
                  fillcolor={"#424242"}
                />
              </button>
            </>
          ) : null}
          <button onClick={() => setIsHistorySidebarOpen((prev) => !prev)}>
            <History
              className="w-6 h-6 cursor-pointer rounded-r-md"
              fillcolor={
                formation.status === "valide" ||
                (!isEditable&& formation.origin === "National") ||
                formation.origin === "Local"
                  ? "#424242"
                  : "#424242"
              }
            ></History>
          </button>
          {formation.status !== "archive" ? (
            <button onClick={() => setIsDeleteModalOpen(index)}>
              <ArchiveIcon className="w-4 h-4 cursor-pointer"></ArchiveIcon>
            </button>
          ) : (
            <button onClick={() => setIsDeleteModalOpen(index)}>
              <IcomoonReact
                icon="unarchive"
                iconSet={iconSet}
                className="w-5 h-5 cursor-pointer"
              />
            </button>
            
          )}
          
            <button onClick={() => setIsDeleteModalOpen(index)}>
              <ArchiveIcon className="w-4 h-4 cursor-pointer"></ArchiveIcon>
            </button>
          ) : (
            <button onClick={() => setIsDeleteModalOpen(index)}>
              <IcomoonReact
                icon="unarchive"
                iconSet={iconSet}
                className="w-5 h-5 cursor-pointer"
              />
            </button>
            
          )}
        </> */}
    </>
  );
}
