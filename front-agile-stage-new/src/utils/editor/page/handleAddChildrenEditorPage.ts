import {
  BlocFormData,
  CertificationFormData,
  CompetenceFormData,
  KitFormData,
  ModuleFormData,
} from "@/components/(dashboard)/Modal/formsModal";
import {
  BlocDataInterface,
  CertificationDataInterface,
  CompetenceDataInterface,
  ModuleDataInterface,
  ProductDataInterface,
} from "@/interfaces/dataInterface";
import {
  populateBlocFormData,
  populateCompetenceFormData,
  populateModuleFormData,
} from "@/utils/populate/populateFormData";
import { User } from "next-auth";
import { Dispatch, SetStateAction } from "react";
import { findTypeOf } from "@/utils/typeHandler/findTypeOf";
import { PageChapterType } from "@/components/(dashboard)/TableKitCommercial/interfaceKit";
import { Commercial } from "@/components/(dashboardEditor)/ProgramEditor/ProgramTypes";
import { getHeader } from "@/utils/fetch/getHeader";

const handleAddChildrenEditorPage = async (
  selectedElement: number[],
  type: string,
  mode: string,
  tab: string,
  formData: any,
  setSelectedElement: Dispatch<SetStateAction<number[]>>,
  setChildrensLoading: Dispatch<SetStateAction<boolean>>,
  setFormData: Dispatch<SetStateAction<any>>,
  user: User,
  idToDelete?: number
) => {
  setChildrensLoading(true);
  const knowChildren =
    tab === "competence"
      ? "modules"
      : tab === "bloc"
      ? "competences"
      : tab === "certification"
      ? "blocs"
      : tab == "fiche-commerciale"
      ? "pages"
      : "modules";
  if (selectedElement.length === 0 && tab !== "fiche-commerciale") {
    setFormData((prevFormData: any) => {
      return {
        ...prevFormData,
        [knowChildren]: [],
      };
    });
    setChildrensLoading(false);

    return;
  }
  // Récupere les ids déja existant
  const existingIds =
    formData !== undefined && knowChildren in formData
      ? formData[knowChildren]?.map((child: any) => child.id)
      : [];
  // Récupère les items to add
  const idsToFetch = selectedElement.filter((id: number) => {
    return !existingIds.includes(id);
  });
  // Récupère les itemsToRemove
  const idsToRemove: number[] = existingIds.filter((id: number) => {
    if (idToDelete) {
      return (idToDelete as any).includes(id as any);
    } else {
      return !selectedElement.some((element) => id == element);
    }
  });
  // Remove les items de la liste séléctionnée
  if (idsToRemove.length > 0) {
    setSelectedElement((prev: any) => {
      return prev.filter((id: number) => {
        return !idsToRemove.includes(id);
      });
    });
  }
  // Transforme les items par des formData adaptés
  let itemsToadd = null;
  let itemsData = null;
  if (idsToFetch.length > 0) {
    itemsData = await fetchMultipleElements(
      idsToFetch,
      findTypeOf(type, true, true),
      user
    );
    switch (knowChildren) {
      case "modules":
        itemsToadd = itemsData.map((item: ModuleDataInterface) =>
          populateModuleFormData(item)
        );
        break;
      case "competences":
        itemsToadd = itemsData.map((item: CompetenceDataInterface) =>
          populateCompetenceFormData(item)
        );
        break;
      case "blocs":
        itemsToadd = itemsData.map((item: BlocDataInterface) =>
          populateBlocFormData(item)
        );
        break;
    }
  }

  if (
    (itemsToadd === null ||
      itemsToadd === undefined ||
      itemsToadd.length === 0) &&
    idsToRemove.length === 0 &&
    tab !== "fiche-commerciale"
  ) {
    setChildrensLoading(false);
    return;
  }
  // Ajoute les items au formData
  switch (tab) {
    case "competence":
      // Tri les anciens modules en removant ceux qui ne sont plus présent
      const newModules = formData["modules"].filter(
        (module: ModuleFormData) => {
          return !idsToRemove.includes(module.id);
        }
      );
      // map sur chaque élément
      let competenceDuration = 0;
      newModules.map(
        (item: ModuleFormData) =>
          (competenceDuration +=
            item.quarter_day_duration !== undefined
              ? item.quarter_day_duration * 1.75
              : item.hours_duration !== undefined
              ? item.hours_duration
              : 0)
      );
      itemsToadd?.map(
        (item: ModuleFormData) =>
          (competenceDuration +=
            item.quarter_day_duration !== undefined
              ? item.quarter_day_duration * 1.75
              : item.hours_duration !== undefined
              ? item.hours_duration
              : 0)
      );
      setFormData((prevFormData: CompetenceFormData) => {
        if (!prevFormData) return prevFormData;
        return {
          ...prevFormData,
          hours_duration: competenceDuration,
          modules:
            itemsToadd !== null
              ? [...newModules, ...itemsToadd]
              : [...newModules],
        };
      });
      break;
    case "bloc":
      const newCompetences = formData["competences"].filter(
        (competence: CompetenceFormData) => !idsToRemove.includes(competence.id)
      );
      let blocDuration = 0;
      newCompetences.map(
        (item: CompetenceFormData) =>
          (blocDuration +=
            item.hours_duration !== undefined ? item.hours_duration : 0)
      );
      itemsToadd?.map(
        (item: ModuleFormData) =>
          (blocDuration +=
            item.hours_duration !== undefined ? item.hours_duration : 0)
      );

      setFormData((prevFormData: BlocFormData) => {
        if (!prevFormData) return prevFormData;
        return {
          ...prevFormData,
          hours_duration: blocDuration,
          competences:
            itemsToadd !== null
              ? [...newCompetences, ...itemsToadd]
              : [...newCompetences],
        };
      });
      break;
    case "certification":
      const newBlocs = formData["blocs"].filter(
        (bloc: BlocFormData) => !idsToRemove.includes(bloc.id)
      );
      let certificationDuration = 0;
      newBlocs.map(
        (item: BlocFormData) =>
          (certificationDuration +=
            item.hours_duration !== undefined ? item.hours_duration : 0)
      );
      itemsToadd?.map(
        (item: ModuleFormData) =>
          (certificationDuration +=
            item.hours_duration !== undefined ? item.hours_duration : 0)
      );
      setFormData((prevFormData: CertificationFormData) => {
        if (!prevFormData) return prevFormData;
        return {
          ...prevFormData,
          hours_duration: certificationDuration,
          blocs:
            itemsToadd !== null ? [...newBlocs, ...itemsToadd] : [...newBlocs],
        };
      });
      break;
    case "fiche-commerciale":
      const pages: PageChapterType<any>[] = formData["pages"];
      pages.splice((idToDelete as any)[0] - 2, 1);
      const updatedPages = [...pages];
      setFormData((prev: KitFormData) => {
        return {
          ...prev,
          pages: updatedPages,
        };
      });
  }

  setChildrensLoading(false);
};

export const fetchMultipleElements = async (
  elements: number[],
  type: string,
  user: User
) => {
  const response = await fetch(
    `${process.env.NEXT_API_DOMAIN}api/${type}/view/multiple`,
    {
      headers: getHeader(user),
      method: "POST",
      body: JSON.stringify({ ids: elements }),
    }
  );
  const data = await response.json();
  return data.content;
};

export const fetchMultipleProductsWithCommercials = async (
  elements: number[],
  type: string,
  user: User
): Promise<
  { commercial_chapters: Commercial[]; product: ProductDataInterface }[]
> => {
  const response = await fetch(
    `${process.env.NEXT_API_DOMAIN}api/${type}/view/multiple/commercials`,
    {
      headers: getHeader(user),
      method: "POST",
      body: JSON.stringify({ ids: elements }),
    }
  );
  const data = await response.json();
  return data.content;
};

export default handleAddChildrenEditorPage;
