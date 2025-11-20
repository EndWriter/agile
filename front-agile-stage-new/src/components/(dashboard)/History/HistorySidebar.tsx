"use client";
import { HiOutlineXMark } from "react-icons/hi2";
import { History } from "../../../../public/icons/rowCrud/History";
import { ProfilIcon } from "../../../../public/icons/ProfilIcon";

import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { getInitials } from "@/utils/getInitials";
import { formatDate } from "@/utils/formatDate";
import ChildrenLoader from "../Modal/Create/Loader/ChildrenLoader";
import { findTypeOf } from "@/utils/typeHandler/findTypeOf";
import { useSession } from "next-auth/react";
import { User } from "next-auth";
import { getHeader } from "@/utils/fetch/getHeader";

export default function HistorySidebar({
  isOpenHistory,
  setIsOpenHistory,
  id,
  tab,
}: // data,
{
  isOpenHistory: boolean;
  setIsOpenHistory: Function;
  id: number;
  tab: string;
  // data: Module | Competence | Bloc | Certification;
}) {
  const session = useSession();
  const user: User = session?.data?.user as User;
  const [data, setData] = useState<{
    data: { id: number; user: string; date: string }[];
    object: {
      id: number;
      title: string;
      created_at: string;
      archived_at: string;
    };
  } | null>();
  useEffect(() => {
    if (isOpenHistory) {
      fetchHistory(id, tab);
    }
  }, [isOpenHistory]);

  const fetchHistory = async (id: number, tab: string) => {
    const requestRoute = findTypeOf(tab, true, false);
    try {
      const response = await fetch(
        `${process.env.NEXT_API_DOMAIN}api/history/get/${requestRoute}/${id}`,
        {
          headers: getHeader(user),
        }
      );
      const data = await response.json();

      if (
        data.content === null ||
        data.content === undefined ||
        data.content === ""
      ) {
        toast.error("L'historique demandé n'existe pas");
        data.content = "Aucun historique";
        setData(data.content);
        return;
      }

      if (response.status === 404 || response.status === 500) {
        toast.error("Erreur lors de la récupération de l'élément");
      }

      setData(data.content);
    } catch (err) {
      toast.error("Erreur lors de la récupération de l'élément");
      throw new Error("Une erreur est survenue");
    }
  };
  return (
    <div
      className={`fixed top-[45px] xl:top-0 right-0 w-[60vw] md:w-[40vw] z-50 font-semibold xl:w-[20vw] p-4 transition-transform bg-white h-screen ${
        isOpenHistory ? "translate-x-0" : "translate-x-[60vw]"
      }`}
    >
      <div className="flex justify-between ">
        <div className="flex space-x-2">
          <History className="w-6 h-6" />
          <p>Historique</p>
        </div>
        <button
          onClick={() => {
            setIsOpenHistory(false), setData(null);
          }}
        >
          <HiOutlineXMark className="w-6 h-6" />
        </button>
      </div>
      {data !== null &&
      data !== undefined &&
      typeof data !== "string" &&
      data.object ? (
        <>
          <p className="mt-1"> {data?.object.title} </p>
          <div className="flex flex-row justify-between text-sm mt-2 text-uimm-gray-2">
            <p>Crée le {formatDate(data?.object.created_at, true)}</p>
            {data?.object.archived_at !== undefined &&
            data?.object.archived_at !== null ? (
              <p>Archivé le {formatDate(data?.object.archived_at, true)}</p>
            ) : null}
          </div>
          <div className={`w-full h-[1.5px] bg-uimm-gray-3`}></div>
          <ul
            className={`space-y-2  xl:space-y-4 ${
              data.data.length < 5 ? "hide-sidebar" : null
            } overflow-y-scroll max-h-[90%] font-normal grid mt-3"
            `}
          >
            {data.data.length > 0 ? (
              data.data.map((item) => (
                <li key={item.id}>
                  <p className="text-sm font-semibold pb-1">
                    {formatDate(item.date)}
                  </p>
                  <div className="flex space-x-2  items-center ">
                    <ProfilIcon
                      initials={getInitials(item.user)}
                      white={false}
                      rounded={true}
                    />
                    <p className="capitalize">{item.user}</p>
                  </div>
                </li>
              ))
            ) : (
              <p>Pas d&apos;historique indiqué pour le moment</p>
            )}
          </ul>
        </>
      ) : (
        <div className="flex mt-1">
          <ChildrenLoader />
        </div>
      )}
    </div>
  );
}
