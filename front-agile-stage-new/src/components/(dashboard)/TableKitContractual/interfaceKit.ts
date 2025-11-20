export type PageChapterType<T extends string> = T extends "Free page 1"
  ? {
      type: "Free page 1";
      page_title: undefined | string;
      cadre_texte_1: undefined | string;
      cadre_title_1: undefined | string;
      cadre_texte_2: undefined | string;
      cadre_title_2: undefined | string;
      cadre_texte_3: undefined | string;
      cadre_title_3: undefined | string;
      legende_image_1: undefined | string;
      credit_image_1: undefined | string;
      image_source: undefined | string;
      is_visible: boolean;
      resize: boolean;
    }
  : T extends "Free page 2"
  ? {
      type: "Free page 2";
      page_title: undefined | string;
      cadre_texte_1: undefined | string;
      cadre_title_1: undefined | string;
      cadre_texte_2: undefined | string;
      cadre_title_2: undefined | string;
      cadre_texte_3: undefined | string;
      cadre_title_3: undefined | string;
      legende_image_1: undefined | string;
      credit_image_1: undefined | string;
      image_source: undefined | string;
      is_visible: boolean;
      resize: boolean;
    }
  : T extends "Free page 3"
  ? {
      type: "Free page 3";
      page_title: undefined | string;
      cadre_texte_1: undefined | string;
      cadre_title_1: undefined | string;
      cadre_texte_2: undefined | string;
      cadre_title_2: undefined | string;
      image_source_3: undefined | string;
      cadre_texte_3: undefined | string;
      legende_cadre_3: undefined | string;
      credit_cadre_3: undefined | string;
      image_source_4: undefined | string;
      cadre_texte_4: undefined | string;
      legende_cadre_4: undefined | string;
      credit_cadre_4: undefined | string;
      image_source_5: undefined | string;
      cadre_texte_5: undefined | string;
      legende_cadre_5: undefined | string;
      credit_cadre_5: undefined | string;
      image_source_6: undefined | string;
      cadre_texte_6: undefined | string;
      legende_cadre_6: undefined | string;
      credit_cadre_6: undefined | string;
      is_visible: boolean;
      resize: boolean;
    } : T extends "Free page 4"
    ? {
        type: "Free page 4";
        page_title: undefined | string;
        image_source: undefined | string;
        legende_cadre: undefined | string;
        credit_cadre: undefined | string;
        is_visible: boolean;
        resize: boolean;
      } 
  : never;
export interface KitDataInterface {
  id: number;
  title: string;
  public_type: string | null;
  type: string | null;
  json: string;
  last_modif: Date;
  status: string;
}

export interface formModalKit {
  id: number;
  title: string;
  public_type: string;
  certif_type: string;
  status: string;
  is_visible: boolean;
  pages: (
    | PageChapterType<"Free page 1">
    | PageChapterType<"Free page 2">
    | PageChapterType<"Free page 3">
    | PageChapterType<"Free page 4">
  )[];
}

export const createFormModalKit = (): formModalKit => ({
  id: 0,
  title: "",
  public_type: "",
  certif_type: "",
  status: "brouillon",
  is_visible: true,
  pages: [],
});

export const PageChapterType1: PageChapterType<"Free page 1"> = {
  type: "Free page 1",
  page_title: "Nouvelle page",
  cadre_texte_1: "",
  cadre_title_1: "",
  cadre_texte_2: "",
  cadre_title_2: "",
  cadre_texte_3: "",
  cadre_title_3: "",
  legende_image_1: "",
  credit_image_1: "",
  image_source: undefined,
  is_visible: true,
  resize: true,
};

export const PageChapterType2: PageChapterType<"Free page 2"> = {
  type: "Free page 2",
  page_title: "Nouvelle page",
  cadre_texte_1: "",
  cadre_title_1: "",
  cadre_texte_2: "",
  cadre_title_2: "",
  cadre_texte_3: "",
  cadre_title_3: "",
  legende_image_1: "",
  credit_image_1: "",
  image_source: undefined,
  is_visible: true,
  resize: true,
};

export const PageChapterType3: PageChapterType<"Free page 3"> = {
  type: "Free page 3",
  page_title: "Nouvelle page",
  cadre_texte_1: "",
  cadre_title_1: "",
  cadre_texte_2: "",
  cadre_title_2: "",
  image_source_3: undefined,
  cadre_texte_3: "",
  legende_cadre_3: "",
  credit_cadre_3: "",
  image_source_4: undefined,
  cadre_texte_4: "",
  legende_cadre_4: "",
  credit_cadre_4: "",
  image_source_5: undefined,
  cadre_texte_5: "",
  legende_cadre_5: "",
  credit_cadre_5: "",
  image_source_6: undefined,
  cadre_texte_6: "",
  legende_cadre_6: "",
  credit_cadre_6: "",
  is_visible: true,
  resize: true,
};

export const PageChapterType4: PageChapterType<"Free page 4"> = {
  type: "Free page 4",
  page_title: "Nouvelle page",
  image_source: undefined,
  credit_cadre: "",
  legende_cadre: "",
  is_visible: true,
  resize: true,
};
