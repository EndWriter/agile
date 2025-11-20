"use client";
import { Edit } from "../../../../public/icons/rowCrud/Edit";
import iconSet from "../../../../public/fonts/selection.json";
import IcomoonReact from "icomoon-react";
import { ArchiveIcon } from "../../../../public/icons/etat/ArchiveIcon";
import { Dispatch, SetStateAction, useState } from "react";
import { User } from "next-auth";
import { UserData } from "@/interfaces/dataInterface";
import { useSession } from "next-auth/react";
import { toast } from "react-toastify";
import Tooltip from "@/utils/tooltip/tooltip";
import { getHeader } from "@/utils/fetch/getHeader";

const getIcons = (type: string) => {
  switch (type) {
    case "READ":
      return (
        <IcomoonReact
          iconSet={iconSet}
          size={24}
          icon="rights-view"
          color="#444"
        />
      );
    case "EDIT":
      return (
        <IcomoonReact
          iconSet={iconSet}
          size={24}
          icon="rights-edit"
          color="#444"
        />
      );

    case null:
      return (
        <IcomoonReact
          iconSet={iconSet}
          size={24}
          icon="rights-no"
          color="#444"
        />
      );
    default:
      return null;
  }
};

export default function RenderUserRow({
  user,
  setIsModalEditOpen,
  setActiveButton,
  setSelectedUser,
  handleChangeRight,
  connectedUser,
  handleArchiveUser,
  isEditable,
  dictionnary,
}: {
  user: UserData;
  setIsModalEditOpen: Dispatch<SetStateAction<boolean>>;
  setActiveButton: Dispatch<SetStateAction<boolean>>;
  setSelectedUser: Dispatch<SetStateAction<User | null>>;
  handleChangeRight: (
    id: number,
    event: {
      right: string;
      right_level: string;
    }
  ) => void;
  connectedUser: User;
  handleArchiveUser: (id: number) => void;
  isEditable: boolean;
  dictionnary: { [key: string]: string };
}) {
  const [showMobileDetails, setShowMobileDetails] = useState(false);

  const handleIconChange = async (type: string, right: string) => {
    if (!user) return;
    const newRightLevel =
      type === "EDIT"
        ? "NONE"
        : type === "READ"
        ? "EDIT"
        : type == null || type == "NONE"
        ? "READ"
        : "NONE";
    try {
      const response = await fetch(
        `${process.env.NEXT_API_DOMAIN}api/users/rights/${user.id}/${right}/${newRightLevel}`,
        {
          method: "PUT",
          headers: getHeader(connectedUser),
        }
      );

      const data = await response.json();
      handleChangeRight(user.id, {
        right: data.content.right || "",
        right_level: data.content.right_level,
      });
    } catch (error) {
      toast.error("Vous n'avez pas les droits pour effectuer cette action", {
        toastId: "erreur droit",
      });
      console.error("Erreur lors de la mise à jour du droit:", error);
    }
  };
  const handleEditClick = () => {
    setSelectedUser(user as any);
    setIsModalEditOpen(true);
    setActiveButton(true);
  };

  return (
    <>
      <div
        className={`grid grid-flow-col h-[42px] items-center 2xl:h-[32px] rounded-md space-x-2 
        ${
          user.deleted_at !== null
            ? "bg-white bg-opacity-50 border opacity-80 hover:opacity-100 "
            : "bg-white"
        }
  `}
      >
        <div
          className={`flex flex-row items-center w-full 2xl:shadow-md px-4  rounded-[4px] *:${
            user.deleted_at !== null ? " justify-between" : null
          }
          `}
        >
          <div
            className={`${
              user.deleted_at !== null ? "justify-start" : null
            } flex flex-row items-center w-full`}
          >
            <div className="text-uimm-blue-2 flex flex-row items-center  font-bold px-2 py-1.5 rounded-lg">
              <div className="flex flex-row relative items-center w-full justify-between ">
                <span className="text-sm truncate group uppercase w-40 ">
                  {user.last_name.toUpperCase()}
                </span>
              </div>
              <div className="flex flex-row relative items-center w-full justify-between ">
                <span className="text-sm truncate group w-32 ">
                  {user.first_name}
                </span>
              </div>
            </div>

            <div className="flex flex-row items-center w-full font-bold px-2 py-1.5 rounded-lg">
              <div className="flex flex-row relative items-center w-full justify-between ">
                <span className="text-sm truncate group w-40 lg:w-56">
                  {user.email}
                </span>
              </div>
            </div>
            <div className="hidden xl:flex flex-row xl:space-x-4 2xl:space-x-8  [&>button]:xl:w-12 [&>button]:2xl:w-20 [&>button]:3xl:w-24 [&>button]:text-center  w-full">
              {user.rights &&
              user.rights.length > 0 &&
              user.deleted_at == null ? (
                user.rights.map((right, index) => (
                  <button
                    key={user.first_name + index.toString()}
                    onClick={() => {
                      handleIconChange(
                        (right as any).right_level,
                        (right as any).right
                      );
                    }}
                    className="text-sm truncate group"
                  >
                    {getIcons((right as any).right_level)}
                  </button>
                ))
              ) : (
                <span className="text-sm text-gray-500"></span>
              )}
            </div>
          </div>
          <div className="flex flex-row items-center space-x-6">
            <button
              onClick={() => setShowMobileDetails(!showMobileDetails)}
              className="text-xs xl:hidden text-blue-600 hover:text-blue-800"
            >
              <Tooltip
                text={
                  showMobileDetails ? "Cacher les exports" : "Voir les exports"
                }
              >
                <IcomoonReact
                  icon={showMobileDetails ? "visibility-off" : "visibility-on"}
                  iconSet={iconSet}
                  className="w-6 h-6 mr-2 mb-0.5 my-auto "
                  color="#424242"
                />
              </Tooltip>{" "}
            </button>
            {user.deleted_at !== null ? null : isEditable ? (
              <button onClick={handleEditClick}>
                <Edit className="w-6 h-6 cursor-pointer" fillcolor="#424242" />
              </button>
            ) : null}
            {user.deleted_at == null ? (
              <ArchiveIcon
                onClick={() => (isEditable ? handleArchiveUser(user.id) : null)}
                className={`w-5 h-5  ${isEditable ? "cursor-pointer" : ""}`}
              />
            ) : (
              <IcomoonReact
                icon="unarchive"
                iconSet={iconSet}
                onClick={() => (isEditable ? handleArchiveUser(user.id) : null)}
                className={`w-5 h-5  ${isEditable ? "cursor-pointer" : ""}`}
              />
            )}
          </div>
        </div>
      </div>
      {/* Détails extensibles */}
      {showMobileDetails &&
        user.rights &&
        user.rights.length > 0 &&
        user.deleted_at == null && (
          <div className=" py-4 xl:hidden bg-uimm-white border-t border-gray-200">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {user.rights.map((right, index) => (
                <div key={`mobile-${user.id}-${index}`} className="text-center">
                  <button
                    onClick={() => {
                      handleIconChange(
                        (right as any).right_level,
                        (right as any).right
                      );
                    }}
                    className="p-2 w-full sm:w-1/2 rounded hover:bg-gray-100 transition-colors "
                    disabled={!isEditable}
                  >
                    {getIcons((right as any).right_level)}
                  </button>
                  <div className="text-xs text-gray-500 mt-1 truncate">
                    {dictionnary[(right as any).right.toLowerCase()]}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
    </>
  );
}
