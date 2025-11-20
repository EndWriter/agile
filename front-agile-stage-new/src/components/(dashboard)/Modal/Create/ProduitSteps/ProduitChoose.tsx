import TableHeader from "@/components/(dashboard)/TableHeader/TableHeader";
import {
  BlocDataInterface,
  CertificationDataInterface,
  CompetenceDataInterface,
  ModuleDataInterface,
  ProductDataInterface,
} from "@/interfaces/dataInterface";
import { Dispatch, SetStateAction } from "react";

export default function ProduitChoose({
  setFormationElement,
}: {
  setFormationElement: Dispatch<SetStateAction<{ id: number; type: string }>>;
}) {
  return (
    <div className="w-auto overflow-scroll">
      <TableHeader
        activeTab={"formation-search"}
        mode="select"
        setProductElement={setFormationElement}
      />
    </div>
  );
}
