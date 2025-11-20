import React, { useState } from "react";
import DropdownUpdateCommercialStatut from "./DropdownUpdateCommercialStatut";
import { getStatutIcon } from "@/utils/iconsFunctions";
import { getCommercialStatutName } from "./DropdownCommercialStatut";
import Tooltip from "@/utils/tooltip/tooltip";

interface DropdownStatutComponent {
  item: any;
  clientwise_status: string;
  idUser: any;
  handleChangeCommercialStatus: (abrege: string, idUser: any) => void;
}

const DropdownStatutComponent: React.FC<DropdownStatutComponent> = ({
  item,
  clientwise_status,
  idUser,
  handleChangeCommercialStatus,
}) => {
  const [showStatutDropdown, setShowStatutDropdown] = useState<boolean>(false);

  const toggleDropdown = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowStatutDropdown((prev) => !prev);
  };

  const closeDropdown = () => {
    setShowStatutDropdown(false);
  };

  return (
    <div className="relative" onClick={(e) => e.stopPropagation()}>
      <Tooltip text={getCommercialStatutName(item.clientwise_status as string)}>
        <button onClick={toggleDropdown}>
          {getStatutIcon(clientwise_status || item.clientwise_status)}
        </button>
      </Tooltip>
      {showStatutDropdown && (
        <DropdownUpdateCommercialStatut
          onToggle={closeDropdown}
          isOpen={showStatutDropdown}
          type={"editeur"}
          width={`!mt-6 w-32 overflow-x-hidden -translate-x-[85%] translate-y-[-5%] z-50 text-uimm-blue-2`}
          showLabel={false}
          handleOptionClick={(option) => {
            handleChangeCommercialStatus(
              option.abrege !== null && option.abrege !== undefined
                ? option.abrege
                : "",
              item.id
            );
            closeDropdown();
          }}
          defaultConfig={{} as any}
          setOpenDropdown={setShowStatutDropdown as any}
        />
      )}
    </div>
  );
};

export default DropdownStatutComponent;
