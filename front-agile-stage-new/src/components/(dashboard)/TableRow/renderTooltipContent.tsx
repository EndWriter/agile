import {
  BlocDataInterface,
  CertificationDataInterface,
  CompetenceDataInterface,
  ModuleDataInterface,
} from "@/interfaces/dataInterface";
import { Formations } from "@/types/Formations";
import { formatDate } from "@/utils/date/formatDate";

/**
 * Rendu du contenu de l'infobulle
 * @param formation
 * @returns
 */
export const renderTooltipContent = (formation: any) => (
  <div className="px-1.5 text-left text-uimm-gray-3 w-56">
    <div className="font-semibold text-sm">
      {formation.extra_formations?.short_name}
    </div>
    <div className="text-sm">{formation.title}</div>
    <div className="text-sm">
      <span className="font-semibold">Durée : </span>
      {formation.half_day_duration}
    </div>
    <div className="text-sm">
      <span className="font-semibold">Code national : </span>
      {formation.national_code}
    </div>
    <div className="text-sm">
      <span className="font-semibold">Auteur : </span>
    </div>
    <div className="text-sm">
      Mis à jour le{" "}
      <span className="font-semibold">{formatDate(formation.updated_at)}</span>
    </div>
  </div>
);
