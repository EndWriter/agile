// Enable client-side rendering
"use client";

// Import icons
import { MdClose } from "react-icons/md";

// Import the component that displays content for each tab
import TableHeader from "../TableHeader/TableHeader";

// Hooks React
import { Dispatch, SetStateAction, useState, useEffect } from "react";

// Base API URL to avoid repeating it in each route
const baseUrl = `${process.env.NEXT_API_DOMAIN}api`;

type TabType = {
  name: string;
  getRoute: string;
  type: "competence" | "bloc" | "certification";
};

// Define the tabs to display based on the type of content
const tabs: {
  module: TabType[];
  competence: TabType[];
  bloc: TabType[];
} =
  // If tab is module, show the three related tabs
  {
    module: [
      {
        name: "Certifications",
        getRoute: baseUrl + "/modules/father/certifications/",
        type: "certification",
      },
      {
        name: "Compétences",
        getRoute: baseUrl + "/modules/father/skills/",
        type: "competence",
      },
      {
        name: "Blocs",
        getRoute: baseUrl + "/modules/father/blocks/",
        type: "bloc",
      },
    ],
    competence: [
      {
        name: "Certifications",
        getRoute: baseUrl + "/skills/father/certifications/",
        type: "certification",
      },
      {
        name: "Blocs",
        getRoute: baseUrl + "/skills/father/blocks/",
        type: "bloc",
      },
    ],
    bloc: [
      {
        name: "Certifications",
        getRoute: baseUrl + "/blocks/father/certifications/",
        type: "certification",
      },
    ],
  };
// Main modal component
export default function ViewParentModal({
  type,
  id,
  isOpen,
  setIsOpen,
}: {
  type: string;
  id: number | null;
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}) {
  // If the id is 0 or null, don't render anything
  if (id == 0 || id == null) return null;

  const [activeTabs, setActiveTabs] = useState(
    tabs[type as "competence" | "bloc" | "module"]
  );
  const [activeTabIndex, setActiveTabIndex] = useState<number>(0);

  return (
    <div
      className={` fixed z-20 top-[-2rem] left-0 w-screen min-h-[calc(100vh+5rem)] h-full bg-uimm-gray-1/70 overflow-y-auto ${
        isOpen ? "flex" : "hidden"
      } items-center justify-center`}
    >
      <div
        className={`w-full py-16 relative z-50 grid place-items-start !overflow-auto`}
      >
        <div
          className={`bg-uimm-white w-[95%] lg:w-[80%] mx-auto rounded-md p-6 `}
        >
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold">
              Assemblages intégrant ce contenu
            </h2>
            <button type="button" onClick={() => setIsOpen(false)}>
              <MdClose className="w-5 h-5" />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex w-full mb-6">
            {Array.isArray(activeTabs)
              ? activeTabs.map((tab: TabType, index: number) => (
                  <p
                    key={index}
                    onClick={() => setActiveTabIndex(index)}
                    className={`flex-1 text-center px-6 py-3 text-lg font-semibold border-b-2 cursor-pointer ${
                      activeTabIndex == index
                        ? "border-black text-black"
                        : "text-gray-400 font-bold border-b-2 border-transparent hover:text-uimm-black hover:border-gray-400"
                    }`}
                  >
                    {tab.name}
                  </p>
                ))
              : null}
          </div>

          {/* Results */}
          <TableHeader
            activeTab={
              Array.isArray(activeTabs) ? activeTabs[activeTabIndex].type : ""
            }
            mode="select"
            request={
              Array.isArray(activeTabs)
                ? activeTabs[activeTabIndex].getRoute + id
                : ""
            }
            withChildren={false}
          />
        </div>
      </div>
    </div>
  );
}
