import { MdClose } from "react-icons/md";
import InputModal from "./inputType/InputModal";
import MultiCheck from "./inputType/MultiCheck";
import SelectModal from "./inputType/selectModal";
import IcomoonReact from "icomoon-react";
import iconSet from "../../../../public/fonts/selection.json";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { DurationFormData, KitFormData, ProgrammeFormData } from "./formsModal";
import { findTypeOf } from "@/utils/typeHandler/findTypeOf";
import { toast } from "react-toastify";
import { getCommercialStatutName } from "@/components/(dropdown)/DropdownContent/DropdownCommercialStatut";
import { getHeader } from "@/utils/fetch/getHeader";

export default function CommercialSetting({
  isOpen,
  setIsOpen,
  showValue,
  durationFormData,
  user,
  item,
  handleChange,
}: {
  isOpen: boolean;
  setIsOpen: Function;
  showValue: boolean;
  durationFormData: DurationFormData;
  user: any;
  item: KitFormData;
  handleChange: (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
    id?: number
  ) => void;
}) {
  const [fetchLoading, setFetchLoading] = useState<boolean>(false);

  const handleUpdateElement = async (status: string, idUser: string) => {
    setFetchLoading(true);
    if (status !== "") {
      const sendData = {
        title: item.title,
        public_type: item.public_type,
        type: item.type,
        status: item.status,
        id: item.id,
      };
      try {
        const response = await fetch(
          `${process.env.NEXT_API_DOMAIN}api/fiche-commerciale/update/setting/${sendData?.id}`,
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
    handleUpdateElement(item?.status as string, user.id);
  };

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
          className={`grid bg-uimm-white h-auto w-[98%] lg:w-[700px]  rounded-md mx-auto py-4 px-6`}
        >
          <div className="flex flex-row mb-2 items-center justify-between w-full">
            <h2 className="text-lg font-semibold">Paramètres</h2>
            <button type="button" onClick={() => setIsOpen(false)}>
              <MdClose className="w-5 h-5" />
            </button>
          </div>
          <div className="max-w-full">
            {/* <InputModal
              showValue={showValue}
              name={"created_by"}
              value={item?.created_by}
              handleChange={handleChange}
              label={"Auteur"}
              type="text"
              isEditable={false}
              required={false}
              formData={item}
            /> */}
            <InputModal
              showValue={showValue}
              name={"title"}
              value={item?.title}
              handleChange={handleChange}
              label={"Titre"}
              type="text"
              isEditable={true}
              formData={item}
              required={true}
            />
            <SelectModal
              name={"type"}
              data={item?.type}
              handleChange={handleChange}
              options={[]}
              placeholder=""
              label="Type de certification"
              required={true}
              isEditable={true}
              multiSelect={false}
              request={true}
            />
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
              data={item?.public_type as string}
              required={false}
            />
          </div>

          <button
            onClick={() => addElement()}
            className={`p-3 bg-uimm-blue-1 mt-4 w-52 mx-auto text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30 cursor-pointer`}
            disabled={false}
          >
            Enregistrer
          </button>
        </form>
      </div>
    </div>
  );
}
