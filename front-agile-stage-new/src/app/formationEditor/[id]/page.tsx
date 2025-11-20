"use client";
import Sidebar from "@/components/(dashboard)/Sidebar/Sidebar";
// import FormationEditorBody from "@/components/(formationEditor)/FormationEditorBody/FormationEditorBody";

import FormationEditorHeader from "@/components/(formationEditor)/FormationEditorHeader.tsx/FormationEditorHeader";
import { useState } from "react";

export default function Page() {
  const [selectedDisplay, setSelectedDisplay] = useState<number>(0);
  const [selectedStyle, setSelectedStyle] = useState<number>(0);
  return (
    <>
      <div className="bg-uimm-fond flex flex-row h-screen w-full">
        <Sidebar />
        <div className="w-full h-screen overflow-y-auto">
          {/* <FormationEditorHeader
            selectedDisplay={selectedDisplay}
            setSelectedDisplay={setSelectedDisplay}
            selectedStyle={selectedStyle}
            setSelectedStyle={setSelectedStyle}
          />
          <FormationEditorBody type="default" data={[]} formData={[]} /> */}
        </div>
      </div>
    </>
  );
}
