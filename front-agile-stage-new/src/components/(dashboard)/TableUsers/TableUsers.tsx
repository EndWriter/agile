"use client";
import { SortIcon } from "../../../../public/icons/SortIcon";
import {
  ChangeEvent,
  Dispatch,
  SetStateAction,
  useEffect,
  useRef,
  useState,
} from "react";
import { MdClose, MdSearch } from "react-icons/md";
import CtaPops from "../CtaPops/CtaPops";
import UserEdit from "../Modal/UserEdit";
import UserCreate from "../Modal/Create/UserCreate";
import RenderUserRow from "./renderUserRow";
import { User } from "next-auth";
import { useSession } from "next-auth/react";
import { UserData } from "@/interfaces/dataInterface";
import { useInView } from "react-intersection-observer";
import { getHeader } from "@/utils/fetch/getHeader";

const dictionnary = {
  export: "Export",
  admin: "Administration",
  commercial: "Fiches",
  devis: "Devis",
  offer: "Programmes",
  content: "Assemblages",
  product: "Produits",
};

export default function TableUsers({
  users,
  setData,
  isLoading,
  isEditable,
  filterConfig,
  sortConfig,
  setFilterConfig,
  setSortConfig,
  maxPaginationNumber,
  handleSortChange,
  handleFilterChange,
  inputSearchValue,
  setInputSearchValue,
  setPaginationNumber,
  resetFilters,
  maxElements,
}: {
  users: UserData[];
  setData: Dispatch<SetStateAction<any>>;
  isLoading: boolean;
  isEditable: boolean;
  filterConfig: { key: string; value: string[] | number[] | boolean[] }[];
  sortConfig: {
    key: string;
    direction: string;
  } | null;
  maxPaginationNumber: number;
  setFilterConfig: Dispatch<
    SetStateAction<{ key: string; value: string[] | number[] | boolean[] }[]>
  >;
  setSortConfig: Dispatch<
    SetStateAction<{ key: string; direction: string } | null>
  >;
  handleSortChange: (key: string, state: string) => void;
  handleFilterChange: (key: string, value: string | number) => void;
  inputSearchValue: string;
  setInputSearchValue: Dispatch<SetStateAction<string>>;
  setPaginationNumber: Dispatch<SetStateAction<number>>;
  resetFilters: () => void;
  maxElements?: null | number;
}) {
  const [isOpenSearchBar, setIsOpenSearchBar] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [isModalEditOpen, setIsModalEditOpen] = useState<boolean>(false);
  const [formData, setFormData] = useState<{ [key: string]: string }>({});
  const [activeButton, setActiveButton] = useState<boolean>(false);
  const [selectedUser, setSelectedUser] = useState<UserData | null>(null);
  const [searchBarValue, setSearchBarValue] = useState<string>("");
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);

  const searchInputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    setData((prev: []) => {
      return prev;
    });
  }, [users]);
  const session = useSession();
  const connectedUser: User = session?.data?.user as User;

  const { ref, inView } = useInView({
    threshold: 0.5,
    initialInView: false,
  });

  useEffect(() => {
    // Detect if pagination number need to be update base on the element inView
    if (!isLoading && inView.valueOf()) {
      setPaginationNumber !== undefined
        ? setPaginationNumber((prev) => prev + 1)
        : null;
    }
  }, [inView, users]);

  const handleSearchBar = () => {
    setIsOpenSearchBar(!isOpenSearchBar);
    searchInputRef.current?.focus();
  };
  const handleInputSearchChange = (
    e: ChangeEvent<HTMLInputElement> | { target: { value: string } }
  ) => {
    const value = e.target.value;
    setSearchBarValue(value);

    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    debounceTimer.current = setTimeout(() => {
      setInputSearchValue?.(value);
    }, 500);
  };

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleChangeEdit = (
    id: number,
    event: {
      last_name: string;
      first_name: string;
      email: string;
    }
  ) => {
    let userIndex: number | null = null;
    const { first_name, last_name, email } = event;
    setData((prev: UserData[]) => {
      prev.forEach((user, index) =>
        user.id === id ? (userIndex = index) : null
      );
      prev[userIndex as number].first_name = first_name;
      prev[userIndex as number].last_name = last_name;
      prev[userIndex as number].email = email;
      return prev;
    });
  };

  const awaitFetchArchive = async (id: number) => {
    try {
      const response = await fetch(
        `${process.env.NEXT_API_DOMAIN}api/users/archive/${id}`,
        {
          method: "GET",
          headers: getHeader(connectedUser),
        }
      );
      const data = await response.json();
      return data.content;
    } catch (error) {
      console.error("Erreur lors de l'archivage de l'utilisateur:", error);
    }
  };
  const handleArchiveUser = async (id: number) => {
    if (!connectedUser) return;
    const newUser = await awaitFetchArchive(id);
    setData((prev: UserData[]) => {
      let userIndex: number | null = null;
      prev.forEach((user, index) =>
        user.id === id ? (userIndex = index) : null
      );
      prev[userIndex as any].deleted_at = newUser.deleted_at;

      return [...prev];
    });
  };

  const handleChangeRight = (
    id: number,
    event: { right: string; right_level: string }
  ) => {
    setData((prev: UserData[]) => {
      if (event.right_level == "NONE") {
        event.right_level = null as any;
      }
      // map on all users to update the right_level
      return prev.map((user) => {
        if (user.id === id) {
          return {
            ...user,
            rights: user.rights.map((r: any) =>
              r.right === event.right
                ? { ...r, right_level: event.right_level }
                : r
            ),
          };
        }
        return user;
      });
    });
  };

  return (
    <div className="px-2 lg:px-4 pb-4 space-y-4  ">
      <div className="pt-1 lg:pt-4">
        <div className=" ">
          <div className="xl:fixed top-12 xl:top-0 pl-0 pt-4 bg-uimm-fond z-10 pb-4 pr-4 w-[calc(100vw-99px)] text-sm">
            <div
              className={`
          bg-white rounded-lg   z-10
              h-8 mb-4`}
            >
              <input
                ref={searchInputRef}
                type="text"
                name="search"
                className={` p-2 py-2 border-[0.2px] rounded-[4px]   h-full transition-all w-full font-semibold text-base shadow-lg focus-visible:outline-none border-black`}
                onChange={handleInputSearchChange}
                value={searchBarValue}
                placeholder="Rechercher un titre, un abrégé, un code national ou interne"
              ></input>
            </div>
            <div className="grid grid-cols-1 xl:grid-flow-col w-full">
              <div className="grid grid-flow-col  xl:flex xl:flex-row w-full space-x-6">
                <div
                  className={`flex xl:w-32 flex-row items-center pr-10 space-x-2 `}
                >
                  <span className="font-semibold">
                    {maxElements == null ? "... " : maxElements + " "}
                  </span>
                  <p className="text-xs lg:text-sm">Utilisateurs</p>
                  {/* Icône de tri pour le titre */}
                  <SortIcon
                    className="w-3 h-3 lg:w-5 lg:h-5"
                    onSortChange={(state) =>
                      handleSortChange !== undefined
                        ? handleSortChange("last_name", state)
                        : null
                    }
                  />
                </div>
                <div
                  className={`flex xl:w-32 flex-row items-center pr-10 space-x-2 `}
                >
                  <p className="text-xs lg:text-sm">Prénom</p>
                  {/* Icône de tri pour le titre */}
                  <SortIcon
                    className="w-3 h-3 lg:w-5 lg:h-5"
                    onSortChange={(state) =>
                      handleSortChange !== undefined
                        ? handleSortChange("first_name", state)
                        : null
                    }
                  />
                </div>
                <div
                  className={`flex lg:w-32  flex-row items-center  space-x-2 `}
                >
                  <p className="text-xs lg:text-sm">Email</p>
                  {/* Icône de tri pour le titre */}
                  <SortIcon
                    className="w-3 h-3 lg:w-5 lg:h-5"
                    onSortChange={(state) =>
                      handleSortChange !== undefined
                        ? handleSortChange("email", state)
                        : null
                    }
                  />
                </div>
                <div className={`flex  flex-row items-center space-x-2 `}>
                  <p className="text-xs lg:text-sm">Statut</p>
                  {/* Icône de tri pour le titre */}
                  <SortIcon
                    className="w-3 h-3 lg:w-5 lg:h-5"
                    onSortChange={(state) =>
                      handleSortChange !== undefined
                        ? handleSortChange("status", state)
                        : null
                    }
                  />
                </div>
              </div>
              <div className="hidden mt-0 xl:flex xl:flex-row xl:space-x-6 2xl:space-x-8 text-sm 3xl:pr-24  [&>p]:xl:w-18 [&>p]:2xl:w-24 [&>p]:3xl:w-24 [&>p]:text-center  pr-0 w-full xl:justify-end">
                <p className=" whitespace-nowrap">Assemblages</p>
                <p>Produits</p>
                <p>Programme</p>
                <p>Fiches</p>
                <p>Devis</p>
                <p>Administration</p>
                <p>Export</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`flex flex-col pb-[110px] xl:pt-[75px] justify-start space-y-4 w-full overflow-x-auto `}
      >
        <div className="flex flex-col justify-center space-y-4 min-w-max">
          {isLoading ? (
            Array.from({
              length: 12,
            }).map((_, index) => (
              <div
                key={index}
                className="flex flex-row items-center w-full bg-gray-400 z-0 animate-pulse text-uimm-gray-3 h-9 px-2 py-1.5 rounded-lg"
              ></div>
            ))
          ) : users !== undefined &&
            users !== null &&
            users.length > 0 &&
            users[0] !== undefined ? (
            users.map((userRow: any, index: number) => {
              return (
                <div key={index}>
                  {index == users.length - 3 ? (
                    <div
                      ref={ref}
                      className=" h-0 !mt-0 "
                      key={"search_" + index}
                    ></div>
                  ) : null}
                  <RenderUserRow
                    user={userRow}
                    key={index}
                    setIsModalEditOpen={setIsModalEditOpen}
                    setActiveButton={setActiveButton}
                    setSelectedUser={setSelectedUser as any}
                    handleChangeRight={handleChangeRight}
                    connectedUser={connectedUser}
                    handleArchiveUser={handleArchiveUser}
                    isEditable={isEditable}
                    dictionnary={dictionnary}
                  />
                </div>
              );
            })
          ) : (
            <>
              <p
                className={`m-auto text-xl font-semibold uppercase mt-32
                  `}
              >
                Aucun contenu n&apos;a été trouvé
              </p>
            </>
          )}
        </div>
      </div>
      {/* <button
        type="submit"
        className={`p-3 mt-4 ${
          activeButton
            ? "bg-uimm-blue-1 text-uimm-gray-3 hover:bg-uimm-corrige hover:shadow-uimm-gray-1/30"
            : "bg-uimm-fond text-uimm-gray-2 shadow-md cursor-not-allowed"
        } w-64 mx-auto  font-semibold rounded-md  hover:shadow-md  cursor-pointer `}
        disabled={activeButton}
      >
        Enregistrer les modifications
      </button> */}
      <CtaPops setIsModalOpen={setIsModalOpen} />
      <UserCreate
        formData={formData}
        isOpen={isModalOpen}
        setIsOpen={setIsModalOpen}
        handleChange={handleChange}
        user={connectedUser}
      />
      <UserEdit
        formData={formData as any}
        setFormData={setFormData}
        isOpen={isModalEditOpen}
        setIsOpen={setIsModalEditOpen}
        user={connectedUser}
        selectedUser={selectedUser}
        handleChangeEdit={handleChangeEdit}
      />
    </div>
  );
}
