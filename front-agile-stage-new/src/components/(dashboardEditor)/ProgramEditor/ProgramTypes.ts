import { ProduitFormData } from "@/components/(dashboard)/Modal/formsModal";
import {
  formModalKit,
  PageChapterType,
} from "@/components/(dashboard)/TableKitCommercial/interfaceKit";
import { UserInterface } from "@/interfaces/dataInterface";

export type EditorProgrammeFormData = {
  id: number;
  title: string;
  pdf_title: string;
  owner: UserInterface;
  domain: string;
  public_type: string;
  offer: string;
  internal_code: string;
  clientwise_status: string;
  status: string;
  last_modif: string;
  sections: {
    section: {
      id: number;
      name: string;
      order: number;
      is_visible: boolean;
    };
    chapters: (
      | FrontCover
      | Summary
      | DurationSummary
      | FreePage1
      | FreePage2
      | FreePage3
      | ProductDescription
      | Commercial
      | Stage
    )[];
  }[];
  created_by?: UserInterface;
};

export const editorProgrammeFormData: EditorProgrammeFormData = {
  id: 0,
  title: "",
  pdf_title: "",
  owner: {} as any,
  domain: "",
  public_type: "",
  offer: "",
  internal_code: "",
  clientwise_status: "",
  status: "",
  last_modif: "",
  sections: [
    {
      section: {
        id: 1,
        name: "Pages de garde",
        order: 1,
        is_visible: true,
      },
      chapters: [],
    },
    {
      section: {
        id: 2,
        name: "Evaluation préformative",
        order: 2,
        is_visible: true,
      },
      chapters: [],
    },
    {
      section: {
        id: 3,
        name: "Remise à niveau",
        order: 3,
        is_visible: true,
      },
      chapters: [],
    },
    {
      section: {
        id: 4,
        name: "Formation",
        order: 4,
        is_visible: true,
      },
      chapters: [],
    },
    {
      section: {
        id: 5,
        name: "Passage d'examen",
        order: 5,
        is_visible: true,
      },
      chapters: [],
    },
    {
      section: {
        id: 6,
        name: "Stage en entreprise",
        order: 6,
        is_visible: true,
      },
      chapters: [],
    },
  ],
};

export interface ProductDescription {
  id: number;
  title: string;
  is_visible: boolean;
  json: string | ProduitFormData;
  section_order: number;
  type: "Product description";
  program_id: number;
  section_id: number;
  product_id: number;
  page_counter: number;
}

export interface Stage {
  id: number;
  is_visible: boolean;
  title: string;
  hours_duration: number;
  json: {
    title: string;
    rythme: string;
    description: string;
  };
  section_order: number;
  type: "Stage";
  program_id: number;
  section_id: number;
  page_counter: number;
}
export interface Commercial {
  id: number;
  title: string;
  is_visible: boolean;
  json:
    | string
    | (
        | PageChapterType<"Free page 1">
        | PageChapterType<"Free page 2">
        | PageChapterType<"Free page 3">
      )[];
  section_order: number;
  type: "Commercial";
  program_id: number;
  section_id: number;
  page_counter: number;
}

export interface FrontCover {
  title: string;
  json: {
    titled: string;
    program_name: string;
    program_name_pdf: string;
    offer: string;
    contact: string;
    phone: string;
    mail: string;
  };
  section_order: number;
  is_visible: boolean;
  type: "Front cover";
}

export interface Summary {
  title: "Sommaire";
  type: "Summary";
  section_order: number;
  is_visible: boolean;
  pages: {
    name: string;
    page_number: number;
    is_visible: boolean;
    type: string;
  }[];
}

export interface DurationSummary {
  title: "Synthèse des durées";
  type: "Duration summary";
  section_order: number;
  is_visible: boolean;
  content: []; // A définir;
}

export interface FreePage1 {
  title: "Free page 1";
  type: "Free page 1";
  section_order: number;
  is_visible: boolean;
  program_id: number;
  section_id: number;
  json: PageChapterType<"Free page 1">;
  is_editable: boolean;
  page_counter: 1;
}

export interface FreePage2 {
  title: "Free page 2";
  type: "Free page 2";
  section_order: number;
  is_visible: boolean;
  program_id: number;
  section_id: number;
  json: PageChapterType<"Free page 2">;
  is_editable: boolean;
  page_counter: 1;
}

export interface FreePage3 {
  title: "Free page 3";
  type: "Free page 3";
  section_order: number;
  is_visible: boolean;
  program_id: number;
  section_id: number;
  json: PageChapterType<"Free page 3">;
  is_editable: boolean;
  page_counter: 1;
}

export function isEditorProgrammeFormData(formData: {}): formData is EditorProgrammeFormData {
  return (formData as EditorProgrammeFormData)?.owner !== undefined;
}
