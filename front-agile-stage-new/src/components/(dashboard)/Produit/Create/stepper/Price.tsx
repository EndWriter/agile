"use client";
import {
  FormationFormData,
  ProduitFormData,
} from "@/components/(dashboard)/Modal/formsModal";
import InputModal from "@/components/(dashboard)/Modal/inputType/InputModal";
import SelectModal from "@/components/(dashboard)/Modal/inputType/selectModal";
import { FieldsBuilder } from "@/utils/FieldsBuilder";
import Tooltip from "@/utils/tooltip/tooltip";
import { Dispatch, SetStateAction, useEffect, useState } from "react";

export default function Price({
  handleChange,
  isEditable,
  formData,
  priceForm,
  setBlockRequest,
  customOffer,
}: {
  handleChange: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => void;
  isEditable: boolean;
  formData: ProduitFormData;
  priceForm: {
    id: number;
    title: string;
    content: string | number;
    input_type: string;
    default_content: string;
    max_length: number;
    name: string;
    displayed_title: string;
  }[];
  setBlockRequest: Dispatch<SetStateAction<boolean>>;
  customOffer: boolean;
}) {
  const [actualPrice, setActualPrice] = useState<number | null>(null);

  useEffect(() => {
    if (!formData.link_object) return;

    if (
      formData.link_object.hours_duration == undefined &&
      typeof formData.link_object.hours_duration !== "number"
    ) {
      return;
    }

    // Find if a duration is defined to calculate the price
    let duration = formData.link_object.hours_duration;

    // Automatic calculation of price, based on 7 hours day
    // Handle the day operations
    if (
      formData["price_type"] == "Coût journalier par personne" ||
      formData["price_type"] == "Coût journalier par groupe"
    ) {
      setActualPrice((duration / 7) * formData["selling_price"]);
    }

    // Handle the hours operations
    if (
      (formData["price_type"] == "Coût horaire par personne" ||
        formData["price_type"] == "Coût horaire par groupe") &&
      formData.link_object !== null
    ) {
      setActualPrice(duration * formData["selling_price"]);
    }
  }, [formData["price_type"], formData["selling_price"]]);
  return (
    <div
      id="product_price"
      className="grid !text-uimm-gray-1 border border-uimm-gray-1 px-3 pt-2 pb-2 rounded-[4px]"
    >
      <h3 className="text-xl font-semibold pb-3">Prix et financement</h3>
      {priceForm.length > 0
        ? priceForm.map((field, index) => {
            if (index == 0) {
              return (
                <>
                  <div
                    key={index}
                    className="grid 2xl:grid-cols-4  grid-cols-1 2xl:gap-4"
                  >
                    <SelectModal
                      name={"price_type"}
                      data={formData["price_type"]}
                      required={false}
                      label={"Choix du tarif"}
                      handleChange={handleChange}
                      isEditable={isEditable}
                      multiSelect={false}
                      request={true}
                      placeholder=""
                      options={[]}
                    />
                    <InputModal
                      showValue={true}
                      name={`selling_price`}
                      value={formData[`selling_price`]}
                      formData={formData}
                      required={false}
                      label={"Prix de vente HT (€)"}
                      handleChange={(e) => handleChange(e)}
                      type="number"
                      isEditable={isEditable}
                    />
                    <div className={`mb-2 relative w-full`}>
                      <label className="text-uimm-gray-1 font-semibold flex flex-row items-center">
                        Prix total estimé HT
                      </label>
                      <p className=" w-full mt-2 bg-uimm-grey-3  rounded-md focus:outline-none text-uimm-gray-1">
                        {actualPrice !== null
                          ? actualPrice?.toFixed(2) + " €"
                          : "Pas de données"}
                      </p>
                    </div>
                    <InputModal
                      showValue={true}
                      name={`margin`}
                      value={formData[`margin`]}
                      formData={formData}
                      required={false}
                      label={"Marge estimée (€)"}
                      handleChange={(e) => handleChange(e)}
                      type="number"
                      isEditable={isEditable}
                    />
                  </div>
                  {customOffer && isEditable ? (
                    <div className="flex flex-row space-x-2 items-center my-4">
                      <input
                        onChange={(e) => {
                          handleChange({
                            target: {
                              name: "custom_offer",
                              value: !formData.custom_offer,
                            },
                          } as any);
                        }}
                        type="checkbox"
                        name={"custom_offer"}
                        className="rounded-checkbox text-uimm-blue-1"
                        value={formData.custom_offer as any}
                        checked={formData.custom_offer}
                      />
                      <Tooltip text={"Si coché, alors la durée pourra être modifiée dans un programme"}>
                        <p className="text-md xl:text-lg">
                          Durée personnalisable dans l&apos;offre
                        </p>
                      </Tooltip>
                    </div>
                  ) : null}
                  <div className="grid ">
                    <SelectModal
                      name={"admin_site"}
                      data={formData["admin_site"]}
                      required={false}
                      label={"Site gestionnaire"}
                      handleChange={handleChange}
                      isEditable={isEditable}
                      multiSelect={false}
                      request={true}
                      placeholder=""
                      options={[]}
                      textTooltip="Indiquer ici l’entité juridique de facturation"
                    />
                    <SelectModal
                      name={"public_type"}
                      data={formData["public_type"]}
                      required={false}
                      label={"Public"}
                      handleChange={handleChange}
                      isEditable={isEditable}
                      multiSelect={false}
                      request={true}
                      placeholder=""
                      options={[]}
                    />
                    <FieldsBuilder
                      key={index}
                      field={field}
                      handleChange={handleChange}
                      isEditable={isEditable}
                      setBlockRequest={setBlockRequest}
                      index={index}
                      type={field.input_type}
                    />
                    <InputModal
                      showValue={true}
                      name={`tva`}
                      value={formData[`tva`]}
                      formData={formData}
                      required={false}
                      label={"TVA (%)"}
                      handleChange={(e) => handleChange(e)}
                      type="number"
                      isEditable={isEditable}
                    />
                  </div>
                </>
              );
            } else if (index == 1) {
              return (
                <div className="grid " key={index}>
                  <SelectModal
                    name={"funders"}
                    data={formData["funders"]}
                    required={false}
                    label={"Financements possibles"}
                    handleChange={handleChange}
                    isEditable={isEditable}
                    multiSelect={true}
                    request={true}
                    placeholder=""
                    options={[]}
                  />
                  <FieldsBuilder
                    key={index}
                    field={field}
                    handleChange={handleChange}
                    isEditable={isEditable}
                    setBlockRequest={setBlockRequest}
                    index={index}
                    type={field.input_type}
                  />
                </div>
              );
            } else {
              return (
                <FieldsBuilder
                  key={index}
                  field={field}
                  handleChange={handleChange}
                  isEditable={isEditable}
                  setBlockRequest={setBlockRequest}
                  index={index}
                  type={field.input_type}
                />
              );
            }
          })
        : null}
    </div>
  );
}
