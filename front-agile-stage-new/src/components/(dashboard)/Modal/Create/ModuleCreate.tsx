"use client";
import { MdClose } from "react-icons/md";
import InputModal from "../inputType/InputModal";
import MultiCheck from "../inputType/MultiCheck";
import { CustomSimpleLoader } from "./Loader/CustomSimpleLoader";
// import { Dispatch } from "redux";
import { ChangeEvent, useEffect, useState } from "react";
import { FieldsBuilder } from "@/utils/FieldsBuilder";
import SelectModal from "../inputType/selectModal";
import { ModuleFormData } from "../formsModal";
import { User } from "next-auth";
import { toast } from "react-toastify";
import ModuleFields from "./ModuleFields";
import ConfirmHoursDuration from "../ConfirmHoursDuration";

export default function ModuleCreate({
  handleChange,
  formData,
  isOpen,
  setIsOpen,
  addElement,
  modalAddingLoading,
  showValue,
  user,
}: {
  handleChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  formData: ModuleFormData;
  isOpen: boolean;
  setIsOpen: Function;
  addElement: (type: string) => void;
  modalAddingLoading: boolean;
  showValue: boolean;
  user: User;
}) {
  const [blockRequest, setBlockRequest] = useState<boolean>(false);
  const [isOpenDurationModal, setIsOpenDurationModal] = useState<{
    isOpen: boolean;
    validation: boolean;
  }>({ isOpen: false, validation: false });
  const [activeHoursDuration, setActiveHoursDuration] =
    useState<boolean>(false);

  // Open the modal that handle the change
  const updateActiveHoursDuration = (e: ChangeEvent<HTMLInputElement>) => {
    setIsOpenDurationModal({
      isOpen: e.target.value == "true",
      validation: e.target.value == "true",
    });
    if (e.target.value !== "true") {
      valideDurationChange();
    }
  };
  // When the user validate he pass to the hours_duration handler and reset the actual duration
  const valideDurationChange = () => {
    if (isOpenDurationModal.validation == true) {
      handleChange({
        target: { name: "quarter_day_duration", value: "0" },
      } as ChangeEvent<HTMLInputElement>);
    } else {
      handleChange({
        target: { name: "hours_duration", value: "0" },
      } as ChangeEvent<HTMLInputElement>);
    }
    // Close the modal
    setIsOpenDurationModal({ isOpen: false, validation: false });
    // Change the duration handler
    setActiveHoursDuration(isOpenDurationModal.validation == true);
  };

  // Handler to ease the use of the multiple duration inputs
  const handleDurationChange = (e: ChangeEvent<HTMLInputElement>) => {
    const name = e.target.name;

    if (name == "hours_duration") {
      e.target.value = (Number.parseFloat(e.target.value) * 2).toString();
    } else if (name == "day_duration") {
      e.target.value = (Number.parseFloat(e.target.value) * 4).toString();
    }

    e.target.name = "quarter_day_duration";

    handleChange(e);
  };

  return (
    <div
      className={` min-h-[calc(100vh+5rem)] h-full  w-screen  overflow-y-auto fixed items-center z-20  -top-8 left-0 justify-center bg-uimm-gray-1/70 ${
        isOpen ? "flex" : "hidden"
      }`}
    >
      <div
        className={`min-h-full translate-x-2 grid place-items-start !overflow-auto h-full py-16 w-full relative z-50`}
      >
        <div
          className={` grid  bg-uimm-white h-auto w-full lg:w-[80%] mx-auto rounded-md  p-4 `}
        >
          <form
            method="POST"
            onSubmit={(e) => {
              e.preventDefault();
              if (!modalAddingLoading) addElement("modules");
            }}
            className="grid bg-uimm-white p-4  rounded-md"
          >
            {isOpenDurationModal.isOpen ? (
              <ConfirmHoursDuration
                isOpen={isOpenDurationModal}
                setIsOpen={setIsOpenDurationModal}
                valideChange={valideDurationChange}
              />
            ) : null}
            <div className="flex flex-row items-center justify-between w-full">
              <h2 className="text-lg font-semibold">Créer un module</h2>
              <button type="button" onClick={() => setIsOpen(false)}>
                <MdClose className="w-5 h-5" />
              </button>
            </div>

            <div className="grid 2xl:grid-cols-2 2xl:gap-4 w-full">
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
                textTooltip={"Sera utilisé comme nom de matière YParéo"}
              />

              <InputModal
                showValue={showValue}
                name={"short_title"}
                value={formData["short_title"]}
                formData={formData}
                required={false}
                label={"Abrégé"}
                handleChange={handleChange}
                type="text"
                isEditable={true}
              />

              <SelectModal
                name={"domain"}
                data={formData["domain"]}
                handleChange={handleChange}
                placeholder=""
                label="Domaine"
                options={[]}
                required={true}
                isEditable={true}
                multiSelect={false}
                request={true}
              />
              <InputModal
                showValue={showValue}
                name={"internal_code"}
                value={formData["internal_code"]}
                formData={formData}
                required={false}
                label={"Code interne"}
                handleChange={handleChange}
                type="text"
                isEditable={true}
                limit={20}
              />
              <SelectModal
                name={"teaching_modality_type"}
                data={formData["teaching_modality_type"]}
                handleChange={handleChange}
                options={[]}
                placeholder=""
                label="Modalité d'enseignement"
                required={false}
                isEditable={true}
                multiSelect={false}
                request={true}
                textTooltip="Utile pour la planification"
              />
              <MultiCheck
                name={"is_custom"}
                data={formData["is_custom"] ? "true" : "false"}
                optionsArray={[
                  { name: "Standard", value: "false" },
                  { name: "Sur mesure", value: "true" },
                ]}
                showRequired={false}
                required={false}
                label={"Module sur mesure"}
                handleChange={handleChange}
                isEditable={true}
              />
            </div>
            <MultiCheck
              name={"activeHoursDuration"}
              data={activeHoursDuration ? "true" : "false"}
              optionsArray={[
                {
                  name: "Durée en journées (recommandé pour la planification)",
                  value: "false",
                },
                {
                  name: "Durée en heures (pour planification particulière)",
                  value: "true",
                },
              ]}
              showRequired={false}
              required={false}
              label={"Formation sur mesure"}
              handleChange={updateActiveHoursDuration}
              isEditable={true}
              durationHandler={true}
            />
            {activeHoursDuration ? (
              <div className="grid grid-cols-2 space-x-4 w-full">
                <div></div>
                <InputModal
                  showValue={showValue}
                  name={"hours_duration"}
                  value={formData["hours_duration"]}
                  formData={formData}
                  required={false}
                  label={"Durée en heures"}
                  handleChange={handleChange}
                  type="float"
                  isEditable={true}
                />
              </div>
            ) : (
              <div className="grid grid-cols-2 space-x-4 w-full">
                <div className="grid xl:grid-cols-3 xl:gap-4">
                  <InputModal
                    showValue={showValue}
                    name={"quarter_day_duration"}
                    value={formData["quarter_day_duration"]}
                    formData={formData}
                    required={false}
                    label={"1/4 journées"}
                    handleChange={handleDurationChange}
                    type="number"
                    isEditable={true}
                    step={"any"}
                  />
                  <InputModal
                    showValue={showValue}
                    name={"hours_duration"}
                    value={(formData["quarter_day_duration"] as number) / 2}
                    formData={formData}
                    required={false}
                    label={"1/2 journées"}
                    handleChange={handleDurationChange}
                    type="number"
                    isEditable={true}
                    step={"any"}
                  />
                  <InputModal
                    showValue={showValue}
                    name={"day_duration"}
                    value={(formData["quarter_day_duration"] as number) / 4}
                    formData={formData}
                    required={false}
                    label={"Journées"}
                    handleChange={handleDurationChange}
                    type="number"
                    isEditable={true}
                    step={"any"}
                  />
                </div>
                <div></div>
              </div>
            )}
            <ModuleFields
              formData={formData}
              user={user}
              handleChange={handleChange}
              isEditable={true}
              setBlockRequest={setBlockRequest}
            />
            
            <div className="grid 2xl:grid-cols-2 2xl:gap-4 w-full mb-5">
              <SelectModal
                name={"hour_types"}
                data={formData["hour_types"]}
                handleChange={handleChange}
                placeholder=""
                label="Type d'heures"
                options={[]}
                required={true}
                isEditable={true}
                multiSelect={false}
                request={true}
                textTooltip={"À remplir pour qualifier la matière YParéo"}
              />
              <SelectModal
                name={"module_types"}
                data={formData["module_types"]}
                handleChange={handleChange}
                placeholder=""
                label="Type de matière"
                options={[]}
                required={true}
                isEditable={true}
                multiSelect={false}
                request={true}
                textTooltip={"À remplir pour qualifier la matière YParéo"}
              />
            </div>

            <button
              type="submit"
              // onClick={() => addElement("modules")}
              className={`p-3 ${
                modalAddingLoading ? "cursor-default" : "cursor-pointer "
              } bg-uimm-blue-1 w-52 mx-auto text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30`}
              disabled={modalAddingLoading}
            >
              {modalAddingLoading ? (
                <p className="flex items-center gap-2 justify-center -ml-2">
                  <CustomSimpleLoader className="fill-uimm-white !text-uimm-gray-1 !w-6 !h-6" />
                  Ajout en cours..
                </p>
              ) : (
                "Créer le module"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}