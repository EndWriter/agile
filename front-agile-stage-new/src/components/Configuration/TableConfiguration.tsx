"use client";
import { fetchList } from "@/utils/fetch/fetchList";
import { User } from "next-auth";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { MdClose } from "react-icons/md";
import ConfigTableViewer from "./ConfigTableViewer";
import {
  admin_sites,
  certification_type,
  certifiers,
  clients,
  funders,
  mails,
  sites,
  subdomain,
} from "./ConfigType";
import {
  fetchDeleteElementsConfig,
  fetchElementsConfig,
} from "./FetchFunctionsConfiguration";
import CtaPops from "../(dashboard)/CtaPops/CtaPops";
import CreateConfigElementModal from "./CreateConfigElementModal";
import globalConfig from "../../lib/table_config.json";
import commercialConfig from "../../lib/table_commercial_config.json";
import { toast } from "react-toastify";
import { getHeader } from "@/utils/fetch/getHeader";
import { ConfigData } from "./RenderConfigCard";
import checkErrorAfterFetch from "@/utils/errorHandler/checkErrorAfterFetch";

// Interface to a Tab
export interface Tab {
  name: string;
  modal_name?: string;
  icon: string;
  columns: {
    name: string;
    translated: string;
    type: string;
    show_on_visualisation: boolean;
    show_on_edit: boolean;
    create_input: string;
    width_group: string;
    modal_label?: string;
    selected?: (
      | { id: number; name: string }
      | { name: string; value: string }
    )[];
  }[];
  route_get: string;
  route_create: string;
  route_update: string;
  route_delete: string;
  active_creation: boolean;
  active_edition: boolean;
  active_status: boolean;
  active_delete?: boolean;
  name_sorting: boolean;
  updated_at_sorting: boolean;
}

// Interface for a parentTab
interface ParentTab {
  id: number;
  name: string;
  icon: string;
  tabs: Tab[];
}

/* If you need to add content in this page and add new config element add it in table_config.json IN SRC/LIB */
/* This page generate a two level tabulation with edition, deletion and creation for each element call in table_config.json or table_commercial_config */

const TableConfiguration = ({
  activeCommercialConfig,
  isEditable,
}: {
  activeCommercialConfig: boolean;
  isEditable: boolean;
}) => {
  // Define the state to store tha data, the loading state, the tab handler and the modal opening
  const [data, setData] = useState<
    (
      | sites
      | admin_sites
      | funders
      | clients
      | certifiers
      | subdomain
      | certification_type
      | mails
      | ConfigData
    )[]
  >([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSelected, setIsSelected] = useState<
    { level: number; activeIndex: number }[]
  >([
    { level: 0, activeIndex: 0 },
    { level: 1, activeIndex: 0 },
  ]);
  const [addModalOpen, setAddModalOpen] = useState<boolean>(false);
  const [config, setConfig] = useState(
    activeCommercialConfig ? commercialConfig : globalConfig
  );

  // Define the user and the default api_url
  const session = useSession();
  const user: User = session?.data?.user as User;
  const router = useRouter();
  const api_url = process.env.NEXT_API_DOMAIN;

  // Fetch the first element of the list
  useEffect(() => {
    awaitFetchList(
      activeCommercialConfig ? "config/price_type" : "config/funders"
    );
  }, []);

  // Function to fetch the element
  const awaitFetchList = async (route: string) => {
    const responseData = await fetchElement(route);
    // Get the response and assign the data
    setData(responseData);
    // Disable the loading
    setIsLoading(false);
  };

  // Fetch the element
  const fetchElement = async (route: string) => {
    try {
      const response = await fetch(`${api_url}api/${route}`, {
        headers: getHeader(user),
      });
      if (response.status === 404 || response.status === 500) {
        toast.error("Erreur lors de la récupération des éléments");
      }
      const data = await response.json();
      // Function to check error
      const containAnyError = checkErrorAfterFetch(response, data);
      if (!containAnyError) {
        return false;
      }
      return data.content;
    } catch (err) {
      toast.error("Erreur lors de la récupération des éléments");
      throw new Error("Une erreur est survenue");
    }
  };

  // Change the data value
  const handleChange = (e: any, index: number) => {
    const { name, value } = e.target;
    const dataCopy = data;
    (dataCopy[index] as any)[name] = value;
    setData([...dataCopy]);
  };

  // Update the elements in database
  const handleUpdate = (id: number, index: number) => {
    // Find the active route with the indexes
    const activeRoute =
      config[isSelected[0].activeIndex].tabs[isSelected[1].activeIndex]
        .route_update;

    // Use the dedicated function to fetch the db
    fetchElementsConfig(id, data[index], activeRoute, user);
  };

  // Delete the elements from database
  const handleDelete = async (id: number, index: number) => {
    // Find the active route with the indexes
    const activeRoute =
      config[isSelected[0].activeIndex].tabs[isSelected[1].activeIndex]
        .route_delete;

    // Use the dedicated function to fetch the db
    const deleteSuccess = await fetchDeleteElementsConfig(
      id,
      data[index],
      activeRoute,
      user
    );
    // If delete is successfull, show a toast and delete it from the state
    if (deleteSuccess) {
      toast.success("Élément bien supprimé");
      setData((prevData) => prevData.filter((item) => item.id !== id));
    }
  };

  // Add the element in state
  const handleAdd = (item: any) => {
    setData((prevData) => [...prevData, item]);
  };

  // Change active tab
  const handleOpenTab = (
    type: string,
    e: any,
    index: number,
    level: number
  ) => {
    // Active loading
    setIsLoading(true);

    // Find the targetted level
    let newLevel = isSelected[level];
    // Define a new index in the copy
    newLevel.activeIndex = index;
    let newArray = isSelected;
    // Replace the element to change
    newArray.splice(level, 1, newLevel);
    // If level == 0 reset level 1 to 0 to avoid errors
    if (level == 0) {
      newArray.splice(1, 1, { level: 1, activeIndex: 0 });
    }
    // Assign the modification
    setIsSelected([...newArray]);

    // Get the tabulation indexes
    const topTabIndex = level !== 0 ? newArray[0].activeIndex : index;
    const bottomTabIndex = level == 0 ? 0 : newArray[1].activeIndex;

    // Find the active route with the indexes
    const activeRoute = config[topTabIndex].tabs[bottomTabIndex].route_get;

    awaitFetchList(activeRoute);
  };

  return (
    <div>
      <div className="flex flex-col lg:flex-row mx-auto bg-uimm-fond lg:gap-2 w-[100%] h-auto  justify-items-center items-center">
        {config.map((parentTab: ParentTab, index: number) => (
          <button
            key={index}
            onClick={(e) => {
              handleOpenTab(parentTab.name, e, index, 0);
            }}
            className={` ${
              isSelected[0].activeIndex == index
                ? "border-uimm-blue-1 text-uimm-blue-1 border-t-2  xl:border-t-0 border-b-2 "
                : ""
            }   h-auto w-full py-3 xl:py-4 md:px-4  transition-transform grid justify-center items-center`}
          >
            <h2 className="text-xl">{parentTab.name}</h2>
          </button>
        ))}
      </div>
      <div className="flex flex-col xl:flex-row flex-wrap mx-auto bg-uimm-fond gap-2 w-[100%] h-auto   justify-items-center justify-center items-center">
        {(config[isSelected[0].activeIndex] as ParentTab).tabs.map(
          (tab: Tab, index: number) => (
            <button
              key={index}
              onClick={(e) => {
                handleOpenTab(tab.name, e, index, 1);
              }}
              className={` ${
                isSelected[1].activeIndex == index
                  ? "border-uimm-blue-2 border-t-2  xl:border-t-0 border-b-2 "
                  : ""
              }   h-auto w-full py-2 xl:py-4 px-4  transition-transform grid justify-center items-center xl:max-w-[200px]`}
            >
              <h2 className="text-lg">{tab.name}</h2>
            </button>
          )
        )}
      </div>
      {/* LOADING  */}
      {isLoading ? (
        <div className="grid gap-4 mt-6 mx-4">
          {Array.from({
            length: 6,
          }).map((_, index) => (
            <div
              key={index}
              className="flex flex-row items-center w-full bg-gray-400 z-0 animate-pulse text-uimm-gray-3 h-8 px-2 py-1.5 rounded-lg"
            ></div>
          ))}
        </div>
      ) : (
        <div className="w-auto h-auto px-8 bg-uimm-fond  min-h-[90vh] pt-4">
          <div className=" overflow-visible">
            <ConfigTableViewer
              data={data}
              elementConfig={
                // Get the active elements config
                config[isSelected[0].activeIndex].tabs[
                  isSelected[1].activeIndex
                ]
              }
              handleChange={handleChange}
              handleUpdate={handleUpdate}
              handleDelete={handleDelete}
              user={user}
              isEditable={isEditable}
            />
          </div>
          {config[isSelected[0].activeIndex].tabs[isSelected[1].activeIndex]
            .active_creation && isEditable ? (
            <CtaPops setIsModalOpen={setAddModalOpen} />
          ) : null}
          {addModalOpen && isEditable ? (
            <CreateConfigElementModal
              isOpen={addModalOpen}
              setIsOpen={setAddModalOpen}
              elementConfig={
                config[isSelected[0].activeIndex].tabs[
                  isSelected[1].activeIndex
                ]
              }
              user={user}
              handleAdd={handleAdd}
            />
          ) : null}
        </div>
      )}
    </div>
  );
};

export default TableConfiguration;
