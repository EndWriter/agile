import { FormationFormData } from "@/components/(dashboard)/Modal/formsModal";
import InputModal from "@/components/(dashboard)/Modal/inputType/InputModal";
import MultiCheck from "@/components/(dashboard)/Modal/inputType/MultiCheck";
import ProductTextareaModal from "@/components/(dashboard)/Modal/inputType/ProductTextareaModal";
import SelectModal from "@/components/(dashboard)/Modal/inputType/selectModal";
import TextareaModal from "@/components/(dashboard)/Modal/inputType/TextareaModal";
import qualificationData from "@/lib/qualification_level.json";
import { Dispatch, SetStateAction } from "react";

export default function GeneralParameters({
  handleChange,
  formData,
  isEditable,
  setBlockRequest,
}: {
  handleChange: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => void;
  formData: FormationFormData;
  isEditable: boolean;
  setBlockRequest: Dispatch<SetStateAction<boolean>>;
}) {
  return (
    <div
      id="formation_general_parameters"
      className="grid !text-uimm-gray-1 border border-uimm-gray-1 px-3 pt-4 pb-2 rounded-[4px]"
    >
      <h3 className="text-xl font-semibold pb-3">Paramètres généraux</h3>
      <InputModal
        showValue={true}
        name={"title"}
        value={formData["title"]}
        formData={formData}
        showRequired={true}
        required={false}
        label={"Titre"}
        handleChange={handleChange}
        type="text"
        isEditable={isEditable}
      />
      <InputModal
        showValue={true}
        name={"short_title"}
        value={formData["short_title"]}
        formData={formData}
        required={false}
        label={"Titre abrégé"}
        handleChange={handleChange}
        type="text"
        isEditable={isEditable}
      />
      <InputModal
        showValue={true}
        name={"internal_code"}
        value={formData["internal_code"]}
        formData={formData}
        required={false}
        label={"Code interne"}
        handleChange={handleChange}
        type="text"
        isEditable={isEditable}
      />
      <MultiCheck
        name={"is_custom"}
        data={formData["is_custom"] ? "true" : "false"}
        optionsArray={[
          { name: "Standard", value: "false" },
          { name: "Sur mesure", value: "true" },
        ]}
        showRequired={true}
        required={false}
        label={"Formation sur mesure"}
        handleChange={handleChange}
        isEditable={isEditable}
      />
      <InputModal
        name={"accreditation_month_duration"}
        value={
          formData["accreditation_month_duration"] !== null
            ? formData["accreditation_month_duration"]
            : undefined
        }
        formData={formData}
        required={false}
        label={
          "Si cette formation délivre une habilitation ou un certificat à la durée limitée, entrez ici sa durée de validité en mois"
        }
        handleChange={handleChange}
        type="number"
        isEditable={isEditable}
        placeholder="..."
        textTooltip="Utile pour prévenir lors de l'import dans un programme"
      />
      <div className="grid  2xl:gap-2 mt-2">
        <div className="grid  2xl:grid-cols-[70%_30%] 2xl:gap-4 w-full">
          <SelectModal
            name={"public_type"}
            data={formData["public_type"]}
            showRequired={true}
            required={false}
            label={"Public"}
            handleChange={handleChange}
            isEditable={isEditable}
            multiSelect={true}
            request={true}
            placeholder=""
            options={[]}
            textTooltip="Plusieurs publics possibles"
          />
          <MultiCheck
            name={"is_long_formation"}
            data={
              formData["is_long_formation"] !== undefined &&
              formData["is_long_formation"] !== null
                ? formData["is_long_formation"] == true
                  ? ("long" as string)
                  : "short"
                : "short"
            }
            optionsArray={[
              { name: "Formation courte", value: "short" },
              { name: "Formation longue", value: "long" },
            ]}
            showRequired={true}
            required={false}
            label={"Longueur de la formation"}
            handleChange={handleChange}
            isEditable={isEditable}
          />
        </div>
        <div className="grid 2xl:grid-cols-2 2xl:gap-4">
          <SelectModal
            name={"domain"}
            data={formData["domain"]}
            handleChange={handleChange}
            placeholder=""
            label="Domaine"
            options={[]}
            showRequired={true}
            required={false}
            isEditable={isEditable}
            multiSelect={false}
            request={true}
          />
          <SelectModal
            name={"subdomain"}
            isEditable={isEditable}
            options={[]}
            label="Sous domaine"
            placeholder="Choisir.."
            multiSelect={false}
            handleChange={handleChange}
            data={formData["subdomain"]}
            required={false}
            request={true}
          />
        </div>
        <div className="grid ">
          <ProductTextareaModal
            key={"level_description"}
            name={"level_description"}
            value={formData.level_description as string}
            formData={formData}
            required={false}
            label={"Niveau affiché au public"}
            handleChange={handleChange}
            type={"text"}
            isEditable={isEditable}
            placeholder={"Ajouter le niveau affiché au public..."}
            setBlockRequest={setBlockRequest}
            tooltip="Champ utilisé par la solution BGF"
          />

          <SelectModal
            name={"level"}
            data={formData["level"]}
            options={qualificationData as any}
            required={false}
            label={"Niveau de qualification"}
            handleChange={handleChange}
            isEditable={isEditable}
            multiSelect={false}
            placeholder="..."
          />
        </div>
        <div className="grid  ">
          <SelectModal
            name={"sites"}
            data={formData["sites"]}
            options={qualificationData as any}
            required={false}
            label={"Lieux de formation"}
            handleChange={handleChange}
            isEditable={isEditable}
            multiSelect={true}
            request={true}
            placeholder={""}
            textTooltip="Champ utilisé par la solution Nodevo"
          />
          <ProductTextareaModal
            key={"multisites_constraints"}
            name={"multisites_constraints"}
            value={formData.multisites_constraints as string}
            formData={formData}
            required={false}
            label={"Contraintes multisites"}
            handleChange={handleChange}
            type={"text"}
            isEditable={isEditable}
            placeholder={"Ajouter une contrainte multisites..."}
            setBlockRequest={setBlockRequest}
            tooltip="Utile pour prévenir lors de l’import dans un programme"
          />
        </div>
      </div>
    </div>
  );
}
