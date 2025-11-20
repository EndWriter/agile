import TableHeader from "@/components/(dashboard)/TableHeader/TableHeader";
import { ProductDataInterface } from "@/interfaces/dataInterface";
import { Dispatch, SetStateAction } from "react";

export default function ProgramChoose({
  setProgramElements,
  programElements,
}: {
  setProgramElements: Dispatch<SetStateAction<number[]>>;
  programElements: number[];
}) {
  const request = `${process.env.NEXT_API_DOMAIN}api/products/view/valide`;

  const AddChildrenOneByOne = (id: number) => {
    setProgramElements((prev: number[]) => {
      if (prev == null) {
        prev = [];
      }
      const exists = prev.includes(id);

      if (exists) {
        return prev.filter((element: number) => element !== id);
      } else {
        return [...prev, id];
      }
    });
  };
  return (
    <div className="w-auto overflow-y-scroll">
      <TableHeader
        activeTab={"produit-search"}
        mode="multiSelect"
        addChildren={AddChildrenOneByOne as any}
        request={request}
        selectedElement={programElements as any}
      />
    </div>
  );
}
