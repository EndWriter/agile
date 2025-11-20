"use client";

import { ChangeEvent, MouseEvent, useState } from "react";

import ModifContentAlert from "@/components/(dashboard)/Modal/ModifContentAlert";
import InputModal from "@/components/(dashboard)/Modal/inputType/InputModal";
import MultiCheck from "@/components/(dashboard)/Modal/inputType/MultiCheck";
import ElementsDisplayerHeader from "./DisplayerComponents/ElementsDisplayerHeader";
import { DurationChapter } from "@/components/(dashboard)/Modal/formsModal";
import { useSession } from "next-auth/react";
import { User } from "next-auth";
import { DisplayProps } from "@/interfaces/DisplayInterface";
import SelectModal from "@/components/(dashboard)/Modal/inputType/selectModal";
import ModuleFields from "@/components/(dashboard)/Modal/Create/ModuleFields";
import ConfirmHoursDuration from "@/components/(dashboard)/Modal/ConfirmHoursDuration";

export default function ModuleDisplay({
  setBlockRequest,
  toggleAccordion,
  formData,
  handleChange,
  accordionState,
  elementIndex,
  isEditable,
  handleAddChildren,
  handleOrderChange,
  durationFormData,
  handleChangeDurationForm,
  mode,
  handleChangeVisibility,
  canBeDeleted,
  canBeMoved,
  movementMaxLength,
  canBeHide,
  actualFather,
  showValue,
}: DisplayProps) {
  // Modal gestion
  const [isOpenEditModal, setIsOpenEditModal] = useState(false);
  const [isOpenDurationModal, setIsOpenDurationModal] = useState<{
    isOpen: boolean;
    validation: boolean;
  }>({ isOpen: false, validation: false });

  // Boolean to switch the duration handler
  const [activeHoursDuration, setActiveHoursDuration] = useState<boolean>(
    typeof formData["hours_duration"] == "number" &&
      formData["hours_duration"] !== 0
  );
  // Define the duration
  const [quarterDayDuration, setQuarterDayDuration] = useState<number>(
    formData["quarter_day_duration"] ?? 0
  );

  // Init the session to get the user
  const session = useSession();
  const user: User = session?.data?.user as User;
  const newIndex = elementIndex;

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
      setQuarterDayDuration(0);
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

    if (name == "half_day_duration") {
      e.target.value = (Number.parseFloat(e.target.value) * 2).toString();
    } else if (name == "day_duration") {
      e.target.value = (Number.parseFloat(e.target.value) * 4).toString();
    }
    setQuarterDayDuration(Number.parseFloat(e.target.value));

    e.target.name = "quarter_day_duration";

    handleChange(e);
  };

  const handleOpenEditModal = (
    e: MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    e.stopPropagation();
    setIsOpenEditModal(true);
  };
  return (
    <div
      id={`${elementIndex}`}
      className={`${
        formData.is_visible ? "" : "!opacity-50 "
      } border border-uimm-gray-1 transition-all w-full  bg-uimm-white text-black rounded-md list-none px-2 py-1 `}
    >
      {isOpenDurationModal.isOpen ? (
        <ConfirmHoursDuration
          isOpen={isOpenDurationModal}
          setIsOpen={setIsOpenDurationModal}
          valideChange={valideDurationChange}
        />
      ) : null}
      <ElementsDisplayerHeader
        formData={formData}
        index={elementIndex}
        toggleAccordion={toggleAccordion}
        accordionState={accordionState}
        handleChange={handleChange}
        type="module"
        handleOpenEditModal={handleOpenEditModal}
        handleAddChildren={handleAddChildren}
        handleOrderChange={handleOrderChange}
        durationFormData={durationFormData as DurationChapter<"module">}
        handleChangeDurationForm={handleChangeDurationForm}
        handleChangeVisibility={handleChangeVisibility}
        canBeDeleted={
          isEditable || actualFather == "competence" ? canBeDeleted : false
        }
        canBeMoved={
          isEditable || actualFather == "competence" ? canBeMoved : false
        }
        movementMaxLength={movementMaxLength}
        canBeHide={canBeHide}
      />
      <div
        className={`px-2 transition-all linear bg-white ${
          accordionState.includes(elementIndex) && formData.is_visible
            ? "max-h-[10000px]"
            : " max-h-6"
        }`}
      >
        <div
          className={`space-y-4 pb-4 transition-all ${
            accordionState.includes(elementIndex) && formData.is_visible
              ? "opacity-100 block"
              : "opacity-0 hidden"
          }`}
        >
          <div className="grid 2xl:grid-cols-2 2xl:gap-4 w-full">
            <InputModal
              showValue={showValue}
              name={`title`}
              value={formData[`title`]}
              formData={formData}
              required={isEditable}
              label={"Titre"}
              handleChange={(e) => handleChange(e, newIndex)}
              type="text"
              isEditable={
                actualFather == "program-product" ? false : isEditable
              }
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
              isEditable={isEditable}
            />

            <SelectModal
              name={"domain"}
              data={formData["domain"]}
              handleChange={handleChange}
              placeholder=""
              label="Domaine"
              options={[]}
              required={true}
              isEditable={isEditable}
              multiSelect={false}
              request={true}
            />
            <InputModal
              showValue={showValue}
              name={`internal_code`}
              value={formData[`internal_code`]}
              formData={formData}
              required={false}
              label={"Code interne"}
              handleChange={(e) => handleChange(e)}
              type="text"
              isEditable={isEditable}
            />
            <SelectModal
              name={"teaching_modality_type"}
              data={formData["teaching_modality_type"]}
              handleChange={handleChange}
              options={[]}
              placeholder=""
              label="Modalité d'enseignement"
              required={false}
              isEditable={isEditable}
              multiSelect={false}
              request={true}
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
              isEditable={isEditable}
            />
          </div>
          {isEditable ? (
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
              isEditable={isEditable}
              durationHandler={true}
            />
          ) : null}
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
                type="number"
                isEditable={isEditable}
              />
            </div>
          ) : (
            <div className="grid grid-cols-2 space-x-4 w-full">
              <div className="grid xl:grid-cols-3 xl:gap-4">
                <InputModal
                  showValue={showValue}
                  name={"quarter_day_duration"}
                  value={quarterDayDuration}
                  formData={formData}
                  required={false}
                  label={"1/4 journées"}
                  handleChange={handleDurationChange}
                  type="number"
                  isEditable={isEditable}
                />
                <InputModal
                  showValue={showValue}
                  name={"half_day_duration"}
                  value={quarterDayDuration / 2}
                  formData={formData}
                  required={false}
                  label={"1/2 journées"}
                  handleChange={handleDurationChange}
                  type="number"
                  isEditable={isEditable}
                />
                <InputModal
                  showValue={showValue}
                  name={"day_duration"}
                  value={quarterDayDuration / 4}
                  formData={formData}
                  required={false}
                  label={"Journées"}
                  handleChange={handleDurationChange}
                  type="number"
                  isEditable={isEditable}
                />
              </div>
              <div></div>
            </div>
          )}
          <ModuleFields
            formData={formData}
            user={user}
            handleChange={handleChange}
            isEditable={isEditable}
            setBlockRequest={setBlockRequest as any}
          />
          {actualFather == "module" ? (
            <div className="grid 2xl:grid-cols-2 2xl:gap-4 w-full">
              <SelectModal
                name={"hour_types"}
                data={formData["hour_types"]}
                handleChange={handleChange}
                placeholder=""
                label="Type d'heures"
                options={[]}
                required={true}
                isEditable={isEditable}
                multiSelect={false}
                request={true}
              />
              <SelectModal
                name={"module_types"}
                data={formData["module_types"]}
                handleChange={handleChange}
                placeholder=""
                label="Type de matière"
                options={[]}
                required={true}
                isEditable={isEditable}
                multiSelect={false}
                request={true}
              />
            </div>
          ) : null}
          {/* <TextareaModal
            name={`module_${elementIndex}_goals`}
            value={formData[`module_${elementIndex}_goals`] || data.goals}
            formData={formData}
            required={false}
            label={"Objectifs"}
            handleChange={handleChange}
            type="text"
            isEditable={user?.roleId !== 2 || elementIndex !== 0 ? false : true}
            limit={400}
          />
          <TextareaModal
            name={`module_${elementIndex}_goals_resume`}
            value={
              formData[`module_${elementIndex}_goals_resume`] ||
              data.fields.goals_resume
            }
            formData={formData}
            required={false}
            label={"Résumé des objectifs pour la communication"}
            handleChange={handleChange}
            type="text"
            isEditable={user?.roleId !== 2 || elementIndex !== 0 ? false : true}
            limit={400}
            tooltip={
              elementIndex === 0
                ? "Vous pouvez changer la durée prévue pour un module, mais attention car le contenu pédagogique du module ne sera pas modifié en conséquence."
                : ""
            }
          />
          <TextareaModal
            name={`module_${elementIndex}_program`}
            value={formData[`module_${elementIndex}_program`] || data.program}
            formData={formData}
            required={false}
            label={"Programme"}
            handleChange={handleChange}
            type="text"
            isEditable={user?.roleId !== 2 || elementIndex !== 0 ? false : true}
          />
          <TextareaModal
            name={`module_${elementIndex}_program_resume`}
            value={
              formData[`module_${elementIndex}_program_resume`] ||
              data.program_resume
            }
            formData={formData}
            required={false}
            label={"Résumé du programme pour la communication"}
            handleChange={handleChange}
            type="text"
            isEditable={user?.roleId !== 2 || elementIndex !== 0 ? false : true}
            limit={500}
            tooltip={
              elementIndex === 0
                ? "Vous pouvez changer la durée prévue pour un module, mais attention car le contenu pédagogique du module ne sera pas modifié en conséquence."
                : ""
            }
          />
          <TextareaModal
            name={`module_${elementIndex}_method`}
            value={formData[`module_${elementIndex}_method`] || data.method}
            formData={formData}
            required={false}
            label={"Méthode mobilisée"}
            handleChange={handleChange}
            type="text"
            isEditable={user?.roleId !== 2 || elementIndex !== 0 ? false : true}
            limit={400}
            tooltip={
              elementIndex === 0
                ? "Vous pouvez changer la durée prévue pour un module, mais attention car le contenu pédagogique du module ne sera pas modifié en conséquence."
                : ""
            }
          /> */}
        </div>
      </div>
      <ModifContentAlert
        isOpen={isOpenEditModal}
        setIsOpen={setIsOpenEditModal}
        linkName={`/dashboard/module/editor/${elementIndex}`}
      />
    </div>
  );
}
