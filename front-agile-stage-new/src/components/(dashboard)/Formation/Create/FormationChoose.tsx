import TableHeader from "@/components/(dashboard)/TableHeader/TableHeader";

import { Dispatch, SetStateAction } from "react";

export default function FormationChoose({
  setFormationElement,
}: {
  setFormationElement: Dispatch<SetStateAction<{ id: number; type: string }>>;
}) {
  return (
    <div className="w-auto overflow-scroll">
      <TableHeader
        activeTab={"all"}
        mode="select"
        setProductElement={setFormationElement}
      />
    </div>
  );
}
