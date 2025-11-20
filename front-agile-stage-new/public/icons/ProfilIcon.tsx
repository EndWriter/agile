import { ProfilIconProps } from "@/interfaces/profilePropsInterface";
import React from "react";

export const ProfilIcon: React.FC<ProfilIconProps> = ({
  initials,
  white,
  rounded,
  className,
}) => {
  return (
    <p
      className={`flex flex-row items-center justify-center  w-5 h-5 ${
        !rounded ? "rounded-md" : " rounded-full"
      } text-sm ${
        white
          ? "text-white border-white"
          : "text-uimm-gray-1 border-uimm-gray-1"
      } p-3 pt-3 border-2 ${className}`}
    >
      <span className="">{initials}</span>
    </p>
  );
};
