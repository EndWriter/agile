import { ReactElement } from "react";
import IcomoonReact from "icomoon-react";
import iconSet from "../../public/fonts/selection.json";
import { PublierIcon } from "../../public/icons/etat/PublierIcon";
import { ValideIcon } from "../../public/icons/etat/ValideIcon";
import { RelireIcon } from "../../public/icons/etat/RelireIcon";
import { EnCoursIcon } from "../../public/icons/etat/EnCoursIcon";
import { ArchiveIcon } from "../../public/icons/etat/ArchiveIcon";
import { CertificationIcon } from "../../public/icons/fiches/CertificationIcon";
import { BlocIcon } from "../../public/icons/fiches/BlocIcon";
import { CompetencesIcon } from "../../public/icons/fiches/CompetencesIcon";
import { ModulesIcon } from "../../public/icons/fiches/ModulesIcon";
import { File } from "../../public/icons/editor/File";
import { ProgrammeIcon } from "../../public/icons/fiches/ProgrammeIcon";

export const getStatutIcon = (
  etat: string,
  white?: boolean
): ReactElement | null => {
  switch (etat.toLowerCase()) {
    case "signed":
      return (
        <IcomoonReact
          icon="contrat-signe"
          iconSet={iconSet}
          className="w-5 h-5"
          color={"#01a59b"}
        />
      );
    case "not sent":
      return (
        <IcomoonReact
          icon="envoi-non"
          iconSet={iconSet}
          className="w-5 h-5 "
          color={"black"}
        />
      );

    case "sent":
      return (
        <IcomoonReact
          icon="envoi-oui"
          iconSet={iconSet}
          className="w-5 h-5 "
          color={"black"}
        />
      );
    case "declined":
      return (
        <IcomoonReact
          icon="contrat-refuse"
          iconSet={iconSet}
          className="w-5 h-5 "
          color="#e60000"
        />
      );

    default:
      return null;
  }
};

export const getEtatIcon = (
  etat: string,
  white?: boolean
): ReactElement | null => {
  switch (etat) {
    case "publie":
      return (
        <PublierIcon
          className={`w-5 h-5 ${
            white ? "text-uimm-white" : "text-uimm-gray-1"
          } `}
        />
      );
    case "valide":
      return <ValideIcon className="w-5 h-5 text-uimm-green-1" />;
    case "en_cours":
      return (
        <IcomoonReact
          icon="warning"
          iconSet={iconSet}
          color="#FF7200"
          className="w-5 h-5"
        />
      );
    case "archive":
      return <ArchiveIcon className="w-5 h-5 text-uimm-gray-1" />;
    case "brouillon":
      return (
        <IcomoonReact
          icon="edit-circle"
          iconSet={iconSet}
          className="w-5 h-5 text-uimm-gray-1"
        />
      );
    case "pret":
      return <ValideIcon className="w-5 h-5 text-uimm-green-1" />;
    default:
      return null;
  }
};

export const getTypeIcon = (type: string): ReactElement | null => {
  switch (type) {
    case "kit":
      return (
        <IcomoonReact
          icon="kit-commercial"
          iconSet={iconSet}
          className="w-5 h-5"
        />
      );
    case "programme":
      return (
        <IcomoonReact
          icon="programme-client"
          iconSet={iconSet}
          className="w-5 h-5"
        />
      );
    case "produit":
      return <CertificationIcon className="w-5 h-5" />;
    case "certification":
      return (
        <IcomoonReact
          iconSet={iconSet}
          icon="certification"
          className=" w-6 h-6 "
          color="#424242"
        />
      );
    case "bloc":
      return (
        <IcomoonReact
          iconSet={iconSet}
          icon="bloc"
          className=" w-6 h-6 "
          color="#424242"
        />
      );
    case "competence":
      return (
        <IcomoonReact
          iconSet={iconSet}
          icon="competence"
          className=" w-6 h-6 "
          color="#424242"
        />
      );
    case "module":
      return (
        <IcomoonReact
          iconSet={iconSet}
          icon="module"
          className=" w-6 h-6"
          color="#424242"
        />
      );
    case "file":
      return <File className="w-5 h-5" />;
    case "folder":
      return (
        <IcomoonReact icon="folder" iconSet={iconSet} className="w-5 h-5" />
      );
    case "fiche_commerciale":
      return (
        <IcomoonReact
          icon="fiche-commerciale"
          iconSet={iconSet}
          className="w-5 h-5"
        />
      );
    case "fiche-commerciale":
      return (
        <IcomoonReact
          icon="fiche-commerciale"
          iconSet={iconSet}
          className="w-5 h-5"
        />
      );
    case "stage":
      return (
        <IcomoonReact icon="stage" iconSet={iconSet} className="w-5 h-5" />
      );
    case "Free page 1":
      return <File className="w-5 h-5" />;
    case "Free page 2":
      return <File className="w-5 h-5" />;
    case "Free page 3":
      return <File className="w-5 h-5" />;
    default:
      return null;
  }
};

export const getHabilitationIcon = (name: string): ReactElement => {
  switch (name) {
    case "Du sur mesure":
      return (
        <div className="p-0.5 rounded-sm bg-uimm-red">
          <IcomoonReact
            icon="architecture"
            iconSet={iconSet}
            className="w-5 h-5 "
            color="white"
          />
        </div>
      );
    case "Au moins une habilitation":
      return (
        <div className="p-0.5 rounded-sm bg-uimm-blue-1">
          <IcomoonReact
            icon="habilitation"
            iconSet={iconSet}
            className="w-5 h-5 "
            color="white"
          />
        </div>
      );
    default:
      return (
        <IcomoonReact icon="cross" iconSet={iconSet} className="w-4 h-4 " />
      );
  }
};

export const getIconByTypeAndPage = (
  activeTab: string,
  type: string,
  status: string,
  size?: string
) => {
  if (size === undefined) size = "w-6 h-6";
  if (
    activeTab !== "produit" &&
    activeTab !== "formation" &&
    activeTab !== "formation-search"
  ) {
    return activeTab === "module" ||
      type === "MODULE" ||
      (activeTab == "all" && type == "module") ? (
      <IcomoonReact
        iconSet={iconSet}
        icon="module"
        className={size}
        color="#424242"
      />
    ) : activeTab === "certification" ||
      type === "CERTIFICATION" ||
      (activeTab == "all" && type == "certification") ? (
      <IcomoonReact
        iconSet={iconSet}
        icon="certification"
        className={size}
        color="#424242"
      />
    ) : activeTab === "bloc" ||
      type === "BLOCK" ||
      (activeTab == "all" && type == "block") ? (
      <IcomoonReact
        iconSet={iconSet}
        icon="bloc"
        className={size}
        color="#424242"
      />
    ) : activeTab === "competence" ||
      type === "SKILL" ||
      (activeTab == "all" && type == "skill") ? (
      <IcomoonReact
        iconSet={iconSet}
        icon="competence"
        className={size}
        color="#424242"
      />
    ) : activeTab === "programme" ? (
      <IcomoonReact
        iconSet={iconSet}
        icon="programme-client"
        className={size}
        color="#424242"
      />
    ) : activeTab == "fiche-commerciale" ? (
      <IcomoonReact
        icon="fiche-commerciale"
        iconSet={iconSet}
        className=" w-5 h-5 "
        color="#424242"
      />
    ) : activeTab == "fiche-contractuelle" ? (
      <IcomoonReact
        icon="fiche-contractuelle"
        iconSet={iconSet}
        className=" w-5 h-5 "
        color="#424242"
      />
    ) : null;
  } else if (activeTab == "produit") {
    return type == "MODULE" ? (
      <IcomoonReact
        iconSet={iconSet}
        icon="produit-module"
        className={size}
        color={status == "publie" ? "#ffffff" : "#424242"}
      />
    ) : type == "SKILL" ? (
      <IcomoonReact
        iconSet={iconSet}
        icon="produit-competence"
        className={size}
        color={status == "publie" ? "#ffffff" : "#424242"}
      />
    ) : type == "BLOCK" ? (
      <IcomoonReact
        iconSet={iconSet}
        icon="produit-bloc"
        className={size}
        color={status == "publie" ? "#ffffff" : "#424242"}
      />
    ) : (
      type == "CERTIFICATION" && (
        <IcomoonReact
          iconSet={iconSet}
          icon="produit-certification"
          className={size}
          color={status == "publie" ? "#ffffff" : "#424242"}
        />
      )
    );
  } else if (activeTab == "formation" || activeTab == "formation-search") {
    return type == "MODULE" ? (
      <IcomoonReact
        iconSet={iconSet}
        icon="formation-module"
        className={size}
        color={status == "publie" ? "#ffffff" : "#424242"}
      />
    ) : type == "SKILL" ? (
      <IcomoonReact
        iconSet={iconSet}
        icon="formation-competence"
        className={size}
        color={status == "publie" ? "#ffffff" : "#424242"}
      />
    ) : type == "BLOCK" ? (
      <IcomoonReact
        iconSet={iconSet}
        icon="formation-bloc"
        className={size}
        color={status == "publie" ? "#ffffff" : "#424242"}
      />
    ) : (
      type == "CERTIFICATION" && (
        <IcomoonReact
          iconSet={iconSet}
          icon="formation-certification"
          className={size}
          color={status == "publie" ? "#ffffff" : "#424242"}
        />
      )
    );
  }
};
