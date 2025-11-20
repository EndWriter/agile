import {
  BlocFormData,
  CertificationFormData,
  CompetenceFormData,
  DurationChapter,
  FormationFormData,
  KitFormData,
  ModuleFormData,
  ProduitFormData,
} from "@/components/(dashboard)/Modal/formsModal";
import { formModalKit } from "@/components/(dashboard)/TableKitCommercial/interfaceKit";
import {
  ChangeEvent,
  ChangeEventHandler,
  Dispatch,
  SetStateAction,
} from "react";

export interface DisplayProps {
  toggleAccordion: Function;
  formData: any;
  handleChange: (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
    id?: string
  ) => void;
  accordionState: string[];
  elementIndex: string;
  isEditable: boolean;
  childrensLoading?: boolean;
  setIsOpenAddElementModal?: Dispatch<SetStateAction<boolean>>;
  handleAddChildren?: (
    type: string,
    mode: string,
    idToDelete?: number[]
  ) => void;
  handleOrderChange?: (id: number, positif: boolean) => void;
  durationFormData?: DurationChapter<
    "certification" | "block" | "skill" | "module"
  >;
  handleChangeDurationForm?: ChangeEventHandler<HTMLInputElement>;
  mode?: string;
  handleChangeVisibility?: (type: string, id: string) => void;
  canBeMoved?: boolean;
  movementMaxLength?: number;
  canBeDeleted?: boolean;
  actualFather?: string;
  canBeHide?: boolean;
  setBlockRequest?: Dispatch<SetStateAction<boolean>>;
  showValue: boolean;
  imageSrc?: { index: string; file: File }[];
  setImageSrc?: Dispatch<SetStateAction<{ index: string; file: File }[]>>;
}

export interface SidebarProps {
  formData:
    | CompetenceFormData
    | BlocFormData
    | CertificationFormData
    | ModuleFormData
    | FormationFormData
    | ProduitFormData
    | KitFormData;
  accordionState: string[];
  elementIndex: string;
  toggleAccordion: Function;
  isFirstChildren: number;
  handleAddChildren?: (
    type: string,
    mode: string,
    idToDelete?: number[]
  ) => void;
  setShowAddElementModal?: Dispatch<SetStateAction<boolean>>;
  handleOrderChange: (id: number, positif: boolean) => void;
  isEditable: boolean;
  pageCounter?: number;
  handleChangeVisibility?: (type: string, id: string) => void;
  handleOpenPdf?: (index: string) => void;
  canBeMoved?: boolean;
  movementMaxLength?: number;
  canBeDeleted?: boolean;
  actualFather?: string;
  canBeHide?: boolean;
  goToIndex: (path: string) => void;
}

export interface FormationSidebarProps extends Omit<SidebarProps, "formData"> {
  formData: FormationFormData;
  isProgramProduct: boolean;
}
export interface ProduitSidebarProps extends Omit<SidebarProps, "formData"> {
  formData: ProduitFormData;
  isProgramProduct: boolean;
}
