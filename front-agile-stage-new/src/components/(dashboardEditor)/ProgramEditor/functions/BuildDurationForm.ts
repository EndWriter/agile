import {
  BlocFormData,
  CertificationFormData,
  CompetenceFormData,
  DurationChapter,
  DurationFormData,
  ModuleFormData,
  ProduitFormData,
} from "@/components/(dashboard)/Modal/formsModal";
import { ProgrammeDataInterface } from "@/interfaces/dataInterface";
import { findTypeOf } from "@/utils/typeHandler/findTypeOf";
import {
  EditorProgrammeFormData,
  ProductDescription,
  Stage,
} from "../ProgramTypes";
const isObject = (obj: any) => obj === Object(obj);
export default function buildDurationForm(program: ProgrammeDataInterface) {
  // fonction qui build un autre formulaire contenant les durées ainsi que parse chaque produit dans le program
  let programDuration = 0;
  const durationForm: DurationFormData = {
    name: program.title,
    value: programDuration,
    sections: [],
  };
  program.sections.map((item, sectionIndex) => {
    if (item.section.id !== 1) {
      let sectionDuration = 0;
      durationForm.sections.push({
        name: item.section.name,
        value: sectionDuration,
        chapters: [],
      });

      if (item.chapters.length > 0) {
        item.chapters.map((chapter, productIndex) => {
          if (chapter.type == "Product description") {
            let product: ProduitFormData = (chapter as any).json;
            if (!isObject(product)) {
              product = JSON.parse((chapter as any).json as any);
            }
            (
              program.sections[sectionIndex].chapters[
                productIndex
              ] as ProductDescription
            ).json = product;
            const durationArray = findDurationByType(
              // on récupère pour chaque produit les datas liés
              product.link_object?.link_object as any,
              product.link_object !== null
                ? findTypeOf(product.link_object?.type, false, false)
                : "",
              sectionIndex + productIndex,
              false,
              product.custom_offer
            );
            // on map sur l'arrêt de retour composé de chapitre
            durationArray.map((item, index) => {
              sectionDuration += item.value;
              durationForm.sections[sectionIndex - 1].chapters.push(item); // Ajout de l'élément dans les chapitres
            });
          } else if (chapter.type === "Stage") {
            const stage: Stage = chapter as Stage;
            const durationChapter: DurationChapter<"stage"> = {
              type: "stage",
              name: stage.title,
              value: Number.parseFloat(stage.hours_duration as any),
              is_visible: stage.is_visible,
              default_value: stage.hours_duration,
              hasChange: false,
            };
            sectionDuration += durationChapter.value;
            durationForm.sections[sectionIndex - 1].chapters.push(
              durationChapter
            );
          }
        });
      }
      programDuration += sectionDuration;
      durationForm.sections[sectionIndex - 1].value = sectionDuration; // Mise à jour de la durée de la section
    }
  });

  durationForm.value = programDuration; // Mise à jour de la durée totale du programme
  return { durationForm: durationForm, program: program };
}

// Find duration of an element by his type (specific for the build of duration form data)
export function findDurationByType(
  element:
    | ModuleFormData
    | CompetenceFormData
    | BlocFormData
    | CertificationFormData
    | Stage,
  type: string,
  productIndex: number,
  withoutVisible?: boolean,
  custom_offer?: boolean
): DurationFormData["sections"][0]["chapters"] {
  const newItems = [];

  if (type.toLowerCase() === "module") {
    const moduleForm: ModuleFormData = element as ModuleFormData;
    let duration = 0;

    // Add the duration into module, which can be hours_duration or quarter_day
    duration =
      moduleForm.hours_duration !== undefined &&
      typeof moduleForm.hours_duration == "number"
        ? moduleForm.hours_duration
        : moduleForm.quarter_day_duration !== undefined &&
          typeof moduleForm.quarter_day_duration == "number"
        ? moduleForm.quarter_day_duration * 1.75
        : 0;

    return [
      {
        type: "module",
        name: element.title,
        value: element.is_visible ? duration : 0,
        is_visible: element.is_visible,
        default_value: duration,
        hasChange: false,
        custom_offer: custom_offer !== undefined && custom_offer ? true : false,
      } as DurationChapter<"module">,
    ];
  }

  if (type.toLowerCase() === "competence") {
    return findDurationInCompetence(
      element as CompetenceFormData,
      productIndex,
      0,
      0
    );
  }

  if (type.toLowerCase() === "bloc") {
    return findDurationInBloc(element as BlocFormData, productIndex, 0, 0);
  }

  if (type.toLowerCase() === "certification") {
    let elementDuration = 0;
    if ((element as CertificationFormData).blocs.length === 0) {
      return [
        {
          type: "certification",
          value: elementDuration,
          default_value: elementDuration,
          name: element.title,
          hasChange: false,
          is_visible: true,
          blocks: [],
        },
      ];
    }
    let blocksArray: DurationChapter<"block">[] = [];
    (element as CertificationFormData).blocs.map((block, index: number) => {
      let response = findDurationInBloc(
        block as BlocFormData,
        productIndex,
        0,
        index
      );

      response.map((item: any, index: number) => {
        elementDuration += item.value;
        blocksArray.push(item);
      });
    });
    return [
      {
        type: "certification",
        value:
          element.is_visible !== undefined && element.is_visible
            ? elementDuration
            : 0,
        default_value: elementDuration,

        name: element.title,
        hasChange: false,
        is_visible:
          element.is_visible !== undefined ? element.is_visible : true,
        blocks: blocksArray,
      },
    ];
  }
  return [];
}

function findDurationInCompetence(
  element: CompetenceFormData,
  productIndex: number,
  parentIndex: number,
  elementIndex: number
): any {
  let elementDuration = 0;

  if ((element as CompetenceFormData).modules.length === 0) {
    return [
      {
        name: element.title,
        value: element.is_visible ? elementDuration : 0,
        hasChange: false,
        type: "skill",
        is_visible: element.is_visible,
        default_value: elementDuration,
        modules: [],
      },
    ];
  }

  let modulesArray: DurationChapter<"module">[] = [];
  (element as CompetenceFormData).modules.map((module, index: number) => {
    // Add the duration into module, which can be hours_duration or quarter_day
    let duration =
      module.hours_duration !== undefined &&
      typeof module.hours_duration == "number"
        ? module.hours_duration
        : module.quarter_day_duration !== undefined &&
          typeof module.quarter_day_duration == "number"
        ? module.quarter_day_duration * 1.75
        : 0;
    if (module.is_visible) {
      elementDuration += duration;
    }
    modulesArray.push({
      type: "module",
      value: module.is_visible ? duration : 0,
      name: module.title,
      is_visible: module.is_visible as boolean,
      default_value: duration,
      hasChange: false,
      custom_offer: false,
    });
  });

  const skillChapter = {
    type: "skill",
    value: element.is_visible ? elementDuration : 0,
    name: element.title,
    hasChange: false,
    is_visible: element.is_visible,
    default_value: elementDuration,
    modules: modulesArray,
  };

  return [skillChapter];
}

function findDurationInBloc(
  element: BlocFormData,
  productIndex: number,
  parentIndex: number,
  elementIndex: number
): DurationFormData["sections"][0]["chapters"] {
  let elementDuration = 0;
  // if (!element.is_visible) {
  //   return [
  //     {
  //       type: "block",
  //       value: elementDuration,
  //       name: element.title,
  //       hasChange: false,
  //       is_visible: false,
  //       skills: [],
  //     },
  //   ];
  // }

  if ((element as BlocFormData).competences.length === 0) {
    return [
      {
        type: "block",
        value: element.is_visible ? elementDuration : 0,
        default_value: elementDuration,
        name: element.title,
        hasChange: false,
        is_visible: element.is_visible,
        skills: [],
      },
    ];
  }

  let skillArray: DurationChapter<"skill">[] = [];
  (element as BlocFormData).competences.map((competence, index: number) => {
    let response = findDurationInCompetence(
      competence,
      productIndex,
      elementIndex,
      index
    );
    response.map((item: any, index: number) => {
      elementDuration += item.value;
      skillArray.push(item);
    });
  });

  const blockChapter = {
    type: "block",
    value: element.is_visible ? elementDuration : 0,
    default_value: elementDuration,
    name: element.title,
    hasChange: false,
    is_visible: element.is_visible,
    skills: skillArray,
  };

  return [blockChapter as any];
}
