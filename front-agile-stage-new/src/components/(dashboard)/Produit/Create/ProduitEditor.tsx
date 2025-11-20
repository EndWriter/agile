"use client";
import { ChangeEventHandler, Dispatch, SetStateAction } from "react";
import { User } from "next-auth";
import ChildrenLoader from "../../Modal/Create/Loader/ChildrenLoader";
import { DurationChapter } from "../../Modal/formsModal";
import ProduitForm from "./ProduitForm";

export default function ProduitEditor({
  formData,
  handleChange,
  isEditable,
  itemLoading,
  durationFormData,
  handleChangeDurationForm,
  mode,
  handleChangeVisibility,
  indexProduit,
  setBlockRequest,
  canBeDeleted,
  isSimilarProduct,
  isCreate,
  isProgramProduct,
  canBeHide,
  showValue,
  user,
  currentStepper,
}: {
  handleChange: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => void;
  formData: any;
  isEditable: boolean;
  itemLoading?: boolean;
  durationFormData?: DurationChapter<any>;
  handleChangeDurationForm?: ChangeEventHandler<HTMLInputElement>;
  mode?: string;
  handleChangeVisibility?: (type: string, id: string) => void;
  indexProduit?: string;
  setBlockRequest: Dispatch<SetStateAction<boolean>>;
  canBeDeleted?: boolean;
  isSimilarProduct?: boolean;
  isCreate?: boolean;
  isProgramProduct?: boolean;
  canBeHide?: boolean;
  user: User;
  showValue: boolean;
  currentStepper?: number;
}) {
  if (itemLoading) {
    return (
      <div className="min-h-[50px]">
        <ChildrenLoader />
      </div>
    );
  }

  return (
    <>
      <div className="max-w-full h-full ">
        <ProduitForm
          showValue={showValue}
          formData={formData}
          user={user}
          handleChange={handleChange}
          isEditable={true}
          itemLoading={itemLoading}
          setBlockRequest={setBlockRequest}
          step={currentStepper}
          isCreate={true}
        />
      </div>
    </>
  );
}
