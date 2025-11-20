"use client";
import { MdClose, MdKeyboardArrowUp } from "react-icons/md";
import { useState } from "react";
import BlocDisplay from "@/components/(dashboardEditor)/DisplayerType.tsx/BlocDisplay";
import { renderInfoIcon } from "@/components/(dashboardEditor)/MultipleEditorDisplayer";
import TableHeader from "../TableHeader/TableHeader";

export default function CommercialLinkModal({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean;
  setIsOpen: Function;
}) {
  const [accordionState, setAccordionState] = useState<string[]>([
    "bloc",
    "competence",
    "module",
    "certification",
  ]);
  const [formData, setFormData] = useState<{ [key: string]: string }>({});
  const [currentStep, setCurrentStep] = useState(0);

  const toggleAccordion = (path: string) => {
    setAccordionState(
      (prevOpenItems) =>
        prevOpenItems.includes(path)
          ? prevOpenItems.filter((itemPath) => itemPath !== path) // Close item
          : [...prevOpenItems, path] // Open item
    );
  };

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  return (
    <div
      className={` min-h-[calc(100vh+5rem)] h-full  w-screen  overflow-y-auto fixed items-center z-20  -top-8 left-0 justify-center bg-uimm-gray-1/70 ${
        isOpen ? "flex" : "hidden"
      }`}
      onClick={() => setIsOpen(false)}
    >
      <div
        className={`min-h-full translate-x-2  grid place-items-start !overflow-auto h-full py-16 w-full relative z-[100]`}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="grid bg-uimm-white p-4 w-[95%] md:w-[90%] 2xl:w-[80%] max-w-full x mx-auto rounded-md"
        >
          <div className="flex flex-row mb-4 items-center justify-between w-full">
            <h2 className="text-lg font-semibold">
              Produits utilisant cette fiche commerciale
            </h2>
            <button type="button" onClick={() => setIsOpen(false)}>
              <MdClose className="w-5 h-5" />
            </button>
          </div>
          <TableHeader activeTab="commercial-link" mode=""></TableHeader>
        </div>
      </div>
    </div>
  );
}
