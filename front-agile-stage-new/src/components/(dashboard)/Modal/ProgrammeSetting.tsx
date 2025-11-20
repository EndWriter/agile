import { MdClose } from "react-icons/md";
import InputModal from "./inputType/InputModal";
import MultiCheck from "./inputType/MultiCheck";
import SelectModal from "./inputType/selectModal";
import IcomoonReact from "icomoon-react";
import iconSet from "../../../../public/fonts/selection.json";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { DurationFormData, ProgrammeFormData } from "./formsModal";
import { findTypeOf } from "@/utils/typeHandler/findTypeOf";
import { toast } from "react-toastify";
import { getCommercialStatutName } from "@/components/(dropdown)/DropdownContent/DropdownCommercialStatut";
import { getHeader } from "@/utils/fetch/getHeader";

export default function ProgrammeSetting({
  isOpen,
  setIsOpen,
  showValue,
  durationFormData,
  user,
  type,
  setFormDataSetting,
  formDataSetting,
}: {
  isOpen: boolean;
  setIsOpen: Function;
  showValue: boolean;
  durationFormData: DurationFormData;
  user: any;
  type: string;
  setFormDataSetting: Dispatch<
    SetStateAction<null | {
      offer: string;
      title: string;
      public_type: string;
      domain: string;
      id: number;
      status: string;
      internal_code: string;
      clientwise_status: string;
      created_by: { first_name: string; last_name: string };
    }>
  >;
  formDataSetting: null | {
    offer: string;
    title: string;
    public_type: string;
    domain: string;
    id: number;
    status: string;
    internal_code: string;
    clientwise_status: string;
    created_by: { first_name: string; last_name: string };
  };
}) {
  const [fetchLoading, setFetchLoading] = useState<boolean>(false);
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormDataSetting((prevFormData: any) => ({
      ...prevFormData,
      [name]: value,
    }));
  };
  const handleUpdateElement = async (status: string, idUser: string) => {
    setFetchLoading(true);
    if (status !== "") {
      const sendData = formDataSetting;
      try {
        const response = await fetch(
          `${process.env.NEXT_API_DOMAIN}api/${findTypeOf(
            type,
            true,
            true
          )}/update/setting/${formDataSetting?.id}`,
          {
            headers: getHeader(user),
            method: "PUT",
            body: JSON.stringify(sendData),
          }
        );
        const data = await response.json();
        if (
          !response.ok ||
          data.error !== undefined ||
          response.status !== 200
        ) {
          toast.error(data.error || "Une erreur est survenue");
        } else {
          if (data.content) {
            const dataCopy = {
              id: data.content.id,
              offer: data.content.offer,
              title: data.content.title,
              public_type: data.content.public_type,
              domain: data.content.domain,
              internal_code: data.content.internal_code,
              status: data.content.status,
              created_by: data.content.created_by,
              clientwise_status: data.content.clientwise_status,
            };
            setFormDataSetting({ ...dataCopy });
          }
          toast.success("Paramètres mis à jour");
          setIsOpen(false);
        }
      } catch (error) {
        toast.error("Une erreur réseau est survenue");
      } finally {
        setFetchLoading(false);
      }
    } else {
      setFetchLoading(false);
    }
  };

  const addElement = () => {
    handleUpdateElement(formDataSetting?.status as string, user.id);
  };
  console.log(formDataSetting)
  return (
    <div
      className={` min-h-[calc(100vh+5rem)] h-full  w-screen  overflow-y-auto fixed items-center z-10  -top-8 -left-2 justify-center bg-uimm-gray-1/70 ${
        isOpen ? "flex" : "hidden"
      }`}
    >
      <div
        className={`min-h-full  grid place-items-start !overflow-auto h-full py-16 top-8 w-full relative z-50`}
      >
        <form
          onSubmit={(e) => e.preventDefault()}
          className={`grid bg-uimm-white h-auto  xl:w-[40%]  rounded-md mx-auto py-4 px-6`}
        >
          <div className="flex flex-row mb-2 items-center justify-between w-full">
            <h2 className="text-lg font-semibold">Paramètres</h2>
            <button type="button" onClick={() => setIsOpen(false)}>
              <MdClose className="w-5 h-5" />
            </button>
          </div>
          <div className="max-w-full">
            <InputModal
              showValue={showValue}
              name={"created_by"}
              value={
                (formDataSetting?.created_by?.first_name
                  ? formDataSetting.created_by.first_name
                      .charAt(0)
                      .toUpperCase() +
                    formDataSetting.created_by.first_name.slice(1).toLowerCase()
                  : "") +
                " " +
                (formDataSetting?.created_by?.last_name
                  ? formDataSetting.created_by.last_name.toUpperCase()
                  : "")
              }
              handleChange={handleChange}
              label={"Auteur"}
              type="text"
              isEditable={false}
              required={false}
              formData={formDataSetting}
            />
            <InputModal
              showValue={showValue}
              name={"offer"}
              value={formDataSetting?.offer}
              handleChange={handleChange}
              label={"Client"}
              type="text"
              isEditable={true}
              formData={formDataSetting}
              required={true}
            />
            <InputModal
              showValue={showValue}
              name={"title"}
              value={formDataSetting?.title}
              handleChange={handleChange}
              label={"Titre du programme"}
              type="text"
              isEditable={true}
              formData={formDataSetting}
              required={false}
            />
            <div className="border rounded-md my-2 border-uimm-gray-1 px-2">
              <InputModal
                showValue={showValue}
                name={"clientwise_status"}
                value={
                  getCommercialStatutName(
                    formDataSetting?.clientwise_status as string
                  ) || "Non défini"
                }
                formData={formDataSetting}
                required={false}
                label={"Statut commercial"}
                handleChange={handleChange}
                type="text"
                isEditable={false}
              />
            </div>
            <MultiCheck
              name={"public_type"}
              optionsArray={[
                { name: "FI Formation Initiale", value: "FI" },
                { name: "FC Formation Continue", value: "FC" },
                { name: "DE Demandeur d'emploi", value: "DE" },
              ]}
              handleChange={handleChange}
              label={"Public"}
              isEditable={true}
              data={formDataSetting?.public_type as string}
              required={true}
            />
            <SelectModal
              name={"domain"}
              options={[
                { name: "Technologie", id: 1 },
                { name: "Management", id: 2 },
                { name: "Digital", id: 3 },
              ]}
              handleChange={handleChange}
              label={"Domaine"}
              isEditable={true}
              data={formDataSetting?.domain}
              multiSelect={false}
              placeholder="Sélectionner un domaine"
              formData={formDataSetting}
              required={true}
            />
            <div className="flex flex-row">
              <InputModal
                showValue={showValue}
                name={"days_duration"}
                value={durationFormData["value"] / 3.5 / 2}
                handleChange={handleChange}
                label={"Durée(jours)"}
                type="text"
                isEditable={false}
                required={false}
                formData={durationFormData}
              />
              <InputModal
                showValue={showValue}
                name={"hours_duration"}
                value={durationFormData["value"]}
                handleChange={handleChange}
                label={"Durée(heures)"}
                type="text"
                isEditable={false}
                required={false}
                formData={durationFormData}
              />
            </div>
            <div className="flex flex-row relative">
              <InputModal
                showValue={showValue}
                name={"internal_code"}
                value={formDataSetting?.internal_code}
                handleChange={handleChange}
                label={"Code programme"}
                type="text"
                isEditable={false}
                required={false}
                formData={formDataSetting}
                // tooltip={"Ce code programme a été générer automatiquement"}
              />
            </div>
            <button
              onClick={() => addElement()}
              className={`p-3 bg-uimm-blue-1 mt-4 w-52 mx-auto text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30 cursor-pointer`}
              disabled={false}
            >
              Enregistrer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
