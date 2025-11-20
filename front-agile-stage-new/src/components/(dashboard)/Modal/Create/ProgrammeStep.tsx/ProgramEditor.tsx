"use client";

import { useState } from "react";

import InputModal from "../../inputType/InputModal";
import MultiCheck from "../../inputType/MultiCheck";
import ProduitDisplay from "@/components/(dashboardEditor)/DisplayerType.tsx/ProduitDisplay";
import { ProduitFormData, ProgrammeFormData } from "../../formsModal";
import SelectModal from "../../inputType/selectModal";

export default function ProgramEditor({
  formData,
  handleChange,
  isEditable,
  showValue,
  itemLoading,
}: {
  handleChange: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => void;
  formData: ProgrammeFormData;
  isEditable: boolean;
  showValue: boolean;
  itemLoading: number;
}) {
  const [accordionState, setAccordionState] = useState<string[]>([
    "bloc",
    "competence",
    "module",
    "certification",
  ]);
  const toggleAccordion = (path: string) => {
    setAccordionState(
      (prevOpenItems) =>
        prevOpenItems.includes(path)
          ? prevOpenItems.filter((itemPath) => itemPath !== path) // Close item
          : [...prevOpenItems, path] // Open item
    );
  };
  return (
    <div className="max-w-full xl:px-4">
      <InputModal
        showValue={showValue}
        name={"title"}
        value={formData["title"]}
        formData={formData}
        required={true}
        label={"Titre"}
        handleChange={handleChange}
        type="text"
        isEditable={true}
      />
      <InputModal
        showValue={showValue}
        name={"client"}
        value={formData["client"]}
        formData={formData}
        required={true}
        label={"Client"}
        handleChange={handleChange}
        type="text"
        isEditable={true}
      />
      <SelectModal
        name={"public_type"}
        data={formData["public_type"]}
        showRequired={true}
        required={false}
        label={"Public"}
        handleChange={handleChange}
        isEditable={isEditable}
        multiSelect={false}
        request={true}
        placeholder=""
        options={[]}
      />
      <SelectModal
        name={"domain"}
        data={formData["domain"]}
        handleChange={handleChange}
        placeholder=""
        label="Domaine"
        options={[{ id: 0, name: "Chargement" }]}
        required={true}
        isEditable={true}
        multiSelect={false}
        request={true}
      />

      <div className="grid gap-2 ">
        <p className="text-uimm-gray-1 font-semibold flex flex-row items-center">
          Produits liés
        </p>
        {itemLoading == 0 ? (
          formData["linked_products"] !== undefined &&
          formData["linked_products"] !== null &&
          formData["linked_products"].length > 0 ? (
            (formData["linked_products"] as ProduitFormData[]).map(
              (product, index) => (
                <ProduitDisplay
                  showValue={showValue}
                  key={index}
                  formData={product}
                  isEditable={false}
                  handleChange={handleChange}
                  accordionState={accordionState}
                  toggleAccordion={toggleAccordion}
                  indexProduit={"programme_product" + index}
                  isProgramProduct={false}
                />
              )
            )
          ) : (
            <p>Aucun produit lié pour le moment </p>
          )
        ) : (
          Array.from({ length: itemLoading }).map((_, index) => (
            <div
              key={index}
              className="flex flex-row items-center w-full bg-gray-400 z-0 animate-pulse text-uimm-gray-3 h-8 px-2 py-1.5 rounded-lg"
            ></div>
          ))
        )}
      </div>
      <p className="my-2">
        Le code du programme sera généré automatiquement lors de sa création.
      </p>
    </div>
  );
}
