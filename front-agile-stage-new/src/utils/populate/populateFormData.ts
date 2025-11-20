import {
  BlocFormData,
  CertificationFormData,
  CompetenceFormData,
  DurationFormData,
  FormationFormData,
  KitFormData,
  ModuleFormData,
  ProduitFormData,
} from "@/components/(dashboard)/Modal/formsModal";
import buildDurationForm from "@/components/(dashboardEditor)/ProgramEditor/functions/BuildDurationForm";
import { findTypeOf } from "../typeHandler/findTypeOf";
import { KitDataInterface } from "@/components/(dashboard)/TableKitCommercial/interfaceKit";
import { User } from "next-auth";
import {
  BlocDataInterface,
  CertificationDataInterface,
  CompetenceDataInterface,
  FormationDataInterface,
  ModuleDataInterface,
  ProductDataInterface,
  ProgrammeDataInterface,
} from "@/interfaces/dataInterface";
import { findTypeByChildren } from "../findTypeByChildren";

// Helper function to add page break properties to objects
const addPageBreakProperty = (obj: any) => {
  if (obj && typeof obj === "object") {
    obj.page_break = false;
    return obj;
  }
  return obj;
};

export function populateModuleFormData(moduleData: ModuleDataInterface): any {
  const calculateDuration =
    typeof moduleData.quarter_day_duration == "number"
      ? moduleData.quarter_day_duration * 7
      : typeof moduleData.hours_duration == "number"
      ? moduleData.hours_duration
      : 0;
  return {
    id: moduleData.id,
    title: moduleData.title,
    short_title: moduleData.short_title,
    domain: moduleData.domain,
    order: moduleData.order ?? 0,
    internal_code: moduleData.internal_code,
    duration: calculateDuration,
    quarter_day_duration: moduleData.quarter_day_duration,
    hours_duration: moduleData.hours_duration,
    is_custom: moduleData.is_custom,
    teaching_modality_type: moduleData.teaching_modality_type,
    status: moduleData.status,
    is_visible: true,
    last_modif: moduleData.last_modif,
    fields: moduleData.fields,
    idUser: moduleData.idUser,
    hour_types: moduleData.hour_types,
    module_types: moduleData.module_types,
    created_by: moduleData.created_by,
    page_break: false,
  };
}

export function populateCompetenceFormData(
  competenceData: CompetenceDataInterface
): CompetenceFormData {
  let hours_duration: number = 0;
  const modules: CompetenceFormData["modules"] = competenceData.modules.map(
    (module: ModuleDataInterface, index: number) => {
      let item =
        typeof module !== "number"
          ? populateModuleFormData(module)
          : addPageBreakProperty(module);

      if (
        item.hours_duration !== undefined &&
        item.hours_duration !== null &&
        typeof item.hours_duration == "number"
      ) {
        hours_duration +=
          item.hours_duration !== undefined ? item.hours_duration : 0;
      }
      if (
        item.quarter_day_duration !== undefined &&
        item.quarter_day_duration !== null &&
        typeof item.quarter_day_duration == "number"
      ) {
        hours_duration +=
          item.quarter_day_duration !== undefined
            ? item.quarter_day_duration * 1.75
            : 0;
      }
      return item;
    }
  );

  const result = {
    id: competenceData.id,
    title: competenceData.title,
    origin: competenceData.origin,
    order: competenceData.order ?? 0,
    status: competenceData.status,
    internal_code: competenceData.internal_code,
    external_code: competenceData.external_code,
    hours_duration: hours_duration,
    certifier: competenceData.certifier,
    external_url: competenceData.external_url,
    external_end_date: competenceData.external_end_date,
    external_creation_date: competenceData.external_creation_date,
    is_visible: true,
    last_modif: competenceData.last_modif,
    modules: modules,
    idUser: competenceData.idUser,
    created_by: competenceData.created_by,
    page_break: false,
  };

  return result;
}

export function populateBlocFormData(
  blocData: BlocDataInterface
): BlocFormData {
  let hours_duration: number = 0;
  const competences: BlocFormData["competences"] = blocData.skills.map(
    (competence, index) => {
      let item =
        typeof competence !== "number"
          ? populateCompetenceFormData(competence)
          : addPageBreakProperty(competence);

      hours_duration +=
        item.hours_duration !== undefined ? item.hours_duration : 0;
      return item;
    }
  );

  const result = {
    id: blocData.id,
    title: blocData.title,
    internal_code: blocData.internal_code,
    external_url: blocData.external_url,
    external_creation_date: blocData.external_creation_date,
    external_end_date: blocData.external_end_date,
    external_code: blocData.external_code,
    hours_duration: hours_duration,
    order: blocData.order ?? 0,
    status: blocData.status,
    last_modif: blocData.last_modif,
    is_visible: true,
    certifier: blocData.certifier,
    competences: competences,
    idUser: blocData.idUser,
    created_by: blocData.created_by,
    page_break: false,
  };

  return result;
}

export function populateCertificationFormData(
  certificationData: CertificationDataInterface
): CertificationFormData {
  let hours_duration: number = 0;
  const blocs: CertificationFormData["blocs"] = certificationData.blocks.map(
    (bloc, index) => {
      let item =
        typeof bloc !== "number"
          ? populateBlocFormData(bloc)
          : addPageBreakProperty(bloc);

      hours_duration +=
        item.hours_duration !== undefined ? item.hours_duration : 0;
      return item;
    }
  );
  const result = {
    id: certificationData.id,
    title: certificationData.title,
    type: certificationData.type || (certificationData as any).certif_type,
    qualification_level:
      certificationData.qualification_level !== undefined
        ? certificationData.qualification_level
        : 8,
    public_type: certificationData.public_type,
    status: certificationData.status,
    internal_code: certificationData.internal_code,
    external_url: certificationData.external_url,
    hours_duration: hours_duration,
    external_creation_date: certificationData.external_creation_date,
    external_end_date: certificationData.external_end_date,
    external_code: certificationData.external_code,
    certifier: certificationData.certifier,
    last_modif: certificationData.last_modif,
    is_visible: true,
    level: certificationData.level,
    blocs: blocs,
    order: 0,
    idUser: certificationData.idUser,
    created_by: certificationData.created_by,
    page_break: false,
  };

  return result;
}

export function populateKitData(kitData: KitDataInterface): KitFormData {
  const json = JSON.parse(kitData.json);
  return {
    id: kitData.id,
    title: kitData.title,
    pages: json.pages,
    last_modif: kitData.last_modif,
    public_type: kitData.public_type,
    type: kitData.type,
    status: kitData.status,
  };
}

export function populateProduitFormData(
  productData: ProductDataInterface
): ProduitFormData {
  const result = {
    id: productData.id,
    title: productData.title,
    internal_code: productData.internal_code,
    short_title: productData.short_title,
    custom_offer: productData.custom_offer,
    domain: productData.domain,
    price_type: productData.price_type,
    selling_price: productData.selling_price,
    margin: productData.margin,
    tva: productData.tva,
    admin_site: productData.admin_site,
    teaching_modalities: productData.teaching_modalities,
    publication_type: productData.publication_type,
    status: productData.status,
    similar_products_relation: productData.similar_products_relation as any,
    commercial_chapters: productData.commercial_chapters,
    public_type: productData.public_type,
    link_object: populateFormData(
      productData.link_object as any,
      "formation",
      undefined
    ),
    funders: productData.funders,
    hours_duration: productData.hours_duration,
    last_modif: productData.last_modif,
    type: productData.type,
    fields: productData.fields ?? [],
    partners: productData.partners ?? [],
    idUser: productData.idUser,
    access_level: productData.access_level,
    exports: productData.exports,
    created_by: productData.created_by,
    page_break: false,
  };

  return result;
}

export function populateFormationFormData(
  formationData: FormationDataInterface
): FormationFormData {
  if (formationData == null) return null as any;

  const result = {
    id: formationData.id,
    title: formationData.title,
    type: formationData.type,
    internal_code: formationData.internal_code,
    short_title: formationData.short_title,
    status: formationData.status,
    is_long_formation: formationData.is_long_formation,
    sites: formationData.sites,
    multisites_constraints: formationData.multisites_constraints,
    is_custom: formationData.is_custom,
    public_type: formationData.public_type,
    accreditation_month_duration: formationData.accreditation_month_duration,
    domain: formationData.domain,
    level: formationData.level,
    level_description: formationData.level_description,
    subdomain: formationData.subdomain,
    link_object: populateFormData(
      formationData.link_object as any,
      findTypeOf(formationData.type, false, false),
      undefined
    ),
    hours_duration: formationData.hours_duration,
    last_modif: formationData.last_modif,
    fields: formationData.fields ?? [],
    created_by: formationData.created_by,
    page_break: false,
  };

  return result;
}

function iterrateOnChapterObject(object: any, type: string, index?: number) {
  if (typeof type == "string") {
    switch (type.toLowerCase()) {
      case "module":
        if (object != undefined && !object["page_break"]) {
          object["page_break"] = false;
        }

        if (object != undefined && index != 0 && index != undefined) {
          object["page_break"] = true;
        }
        break;
      case "competence":
        if (!object["page_break"] && object != undefined) {
          object["page_break"] = false;
        }

        if (object != undefined && index != 0 && index != undefined) {
          object["page_break"] = true;
        }

        if (object != undefined) {
          object.modules =
            object.modules.length > 0
              ? object.modules.map((module: any, childrenIndex: number) =>
                  iterrateOnChapterObject(module, "module", childrenIndex)
                )
              : [];
        }
        break;
      case "bloc":
        if (!object["page_break"] && object != undefined) {
          object["page_break"] = true;
        }
        if (object != undefined) {
          object.competences =
            object.competences.length > 0
              ? object.competences.map(
                  (competence: any, childrenIndex: number) =>
                    iterrateOnChapterObject(
                      competence,
                      "competence",
                      childrenIndex
                    )
                )
              : [];
          break;
        }
      case "certification":
        if (object != undefined && !object["page_break"]) {
          object["page_break"] = false;
        }

        if (object != undefined) {
          object.blocs = object.blocs.map((bloc: any) =>
            iterrateOnChapterObject(bloc, "bloc")
          );
        }
        break;
    }
  }
  return object;
}

export function populateProgramFormData(
  program: ProgrammeDataInterface,
  isPdf?: boolean
): any {
  // Process each section and add page break properties
  const sections = program.sections.map((section, sectionIndex) => {
    // Process each chapter and add page break properties
    const chapters = section.chapters.map((chapter, chapterIndex) => {
      // Handle different chapter types
      if (chapter.type === "Product description" && chapter.json) {
        // For product descriptions, apply page break properties
        const jsonDecode =
          typeof chapter.json == "string"
            ? JSON.parse(chapter.json)
            : chapter.json;

        if (isPdf) {
          console.log(
            findTypeByChildren(jsonDecode.link_object.link_object, true)
          );
          const new_json = iterrateOnChapterObject(
            jsonDecode.link_object.link_object,
            findTypeByChildren(jsonDecode.link_object.link_object, true)
          );
          jsonDecode.link_object.link_object = new_json;
        }

        return {
          ...chapter,
          page_break: true,
          json: jsonDecode,
        };
      } else if (chapter.title === "Couverture") {
        // Special handling for front cover
        let frontCoverData =
          typeof chapter.json === "string"
            ? JSON.parse(chapter.json)
            : chapter.json;
        if (frontCoverData.offer !== program.offer) {
          frontCoverData.offer = program.offer ?? "";
        }

        return {
          ...chapter,
          page_break: true,
          json: frontCoverData,
        };
      } else if (
        chapter.title === "Sommaire" ||
        chapter.title === "Synthèse des durées"
      ) {
        return {
          ...chapter,
          page_break: true,
        };
      } else {
        // For other chapter types
        return {
          ...chapter,
          page_break: true,
        };
      }
    });

    return {
      ...section,
      page_break: true,
      chapters: chapters,
    };
  });

  return {
    formData: {
      id: program.id,
      title: program.title,
      pdf_title: program.pdf_title,
      owner: program.owner,
      domain: program.domain !== null ? program.domain : "",
      public_type: program.public_type,
      offer: program.offer !== null ? program.offer : "",
      internal_code: program.internal_code,
      clientwise_status: program.clientwise_status,
      status: program.status,
      last_modif: program.last_modif,
      sections: sections,
      created_by: program.created_by,
    },
  };
}

export const populateFormData = (
  itemToPopulate: any,
  type: string,
  user?: User,
  isPdf?: boolean
) => {
  switch (type.toLowerCase()) {
    case "module":
      return populateModuleFormData(itemToPopulate);
    case "competence":
      return populateCompetenceFormData(itemToPopulate);
    case "bloc":
      return populateBlocFormData(itemToPopulate);
    case "certification":
      return populateCertificationFormData(itemToPopulate);
    case "produit":
      return populateProduitFormData(itemToPopulate);
    case "formation":
      return populateFormationFormData(itemToPopulate);
    case "programme":
      return populateProgramFormData(itemToPopulate, isPdf);
    case "duration summary":
      return populateProgramFormData(itemToPopulate);
    case "product description":
      return populateProduitFormData(itemToPopulate);
    case "commercial":
      return {
        ...itemToPopulate,
      };
    case "fiche-commerciale":
      return {
        ...itemToPopulate,
        page_break: true,
      };
    default:
      return {
        ...itemToPopulate,
      };
  }
};
