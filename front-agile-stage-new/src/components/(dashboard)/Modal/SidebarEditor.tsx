"use client";
import { MdClose, MdKeyboardArrowUp } from "react-icons/md";
import { useState } from "react";
import BlocDisplay from "@/components/(dashboardEditor)/DisplayerType.tsx/BlocDisplay";
import { renderInfoIcon } from "@/components/(dashboardEditor)/MultipleEditorDisplayer";
import TableHeader from "../TableHeader/TableHeader";

export default function SidebarEditorModal({
  isOpen,
  setIsOpen,
  id,
  type,
}: {
  isOpen: boolean;
  setIsOpen: Function;
  id: string;
  type: string;
}) {
  return (
    <div
      className={`min-h-[calc(100vh+5rem)] h-full w-screen overflow-y-auto fixed inset-0 bg-uimm-gray-1/70 z-50 ${
        isOpen ? "flex" : "hidden"
      }`}
      onClick={() => setIsOpen(false)}
    >
      <div
        className={`min-h-full translate-x-2 grid place-items-start overflow-auto h-full py-16 w-full relative z-50`}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="grid bg-uimm-white p-4 w-[95%] md:w-[90%] 2xl:w-[80%] max-w-full mx-auto rounded-md"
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
          {/* Ajoutez ici d'autres composants ou inputs */}
        </div>
      </div>
    </div>
  );
}
