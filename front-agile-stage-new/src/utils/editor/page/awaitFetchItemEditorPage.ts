import { DurationFormData } from "@/components/(dashboard)/Modal/formsModal";
import {
  fetchBloc,
  fetchCertification,
  fetchCompetence,
  fetchFormation,
  fetchItem,
  fetchKit,
  fetchKitContractual,
  fetchModule,
  fetchProduct,
  fetchProgram,
} from "@/components/(dashboard)/TableBody/FetchItem";
import { KitDataInterface } from "@/components/(dashboard)/TableKitCommercial/interfaceKit";
import { Product } from "@/components/(dashboardEditor)/DisplayerType.tsx/DisplayerInterfaces";
import buildDurationForm from "@/components/(dashboardEditor)/ProgramEditor/functions/BuildDurationForm";
import {
  BlocDataInterface,
  CertificationDataInterface,
  CompetenceDataInterface,
  FormationDataInterface,
  ModuleDataInterface,
  ProductDataInterface,
  ProgrammeDataInterface,
} from "@/interfaces/dataInterface";
import {
  populateBlocFormData,
  populateCertificationFormData,
  populateCompetenceFormData,
  populateFormationFormData,
  populateKitData,
  populateModuleFormData,
  populateProduitFormData,
  populateProgramFormData,
} from "@/utils/populate/populateFormData";
import { User } from "next-auth";
import { Dispatch, SetStateAction } from "react";

const awaitFetchItemEditorPage = async (
  id: number,
  tab: string,
  setFormData: Dispatch<SetStateAction<any>>,
  setSelectedElement: Dispatch<SetStateAction<number[]>>,
  setLoading: Dispatch<SetStateAction<boolean>>,
  setDurationFormData: Dispatch<SetStateAction<DurationFormData>>,
  user: User
) => {
  if (tab == "module") {
    const responseData = await fetchModule(id, user);
    setFormData(populateModuleFormData(responseData as ModuleDataInterface));
  } else if (tab == "competence") {
    const responseData = await fetchCompetence(id, user);
    setFormData(
      populateCompetenceFormData(responseData as CompetenceDataInterface)
    );
    setSelectedElement((prev) => [
      ...prev,
      ...responseData.modules.map((module: ModuleDataInterface) => module.id),
    ]);
  } else if (tab == "bloc") {
    const responseData = await fetchBloc(id, user);
    setFormData(populateBlocFormData(responseData as BlocDataInterface));
    setSelectedElement((prev) => [
      ...prev,
      ...responseData.skills.map(
        (competence: CompetenceDataInterface) => competence.id
      ),
    ]);
  } else if (tab == "certification") {
    const responseData = await fetchCertification(id, user);
    setFormData(
      populateCertificationFormData(responseData as CertificationDataInterface)
    );
    setSelectedElement((prev) => [
      ...prev,
      ...responseData.blocks.map((bloc: BlocDataInterface) => bloc.id),
    ]);
  } else if (tab == "produit") {
    const responseData = await fetchProduct(id, user);
    setFormData(populateProduitFormData(responseData as ProductDataInterface));
    // setSelectedElement((prev) =>
    //   responseData.fields.map((field) => prev.push(field.id, user))
    // );
  } else if (tab == "formation") {
    const responseData = await fetchFormation(id, user);
    setFormData(
      populateFormationFormData(responseData as FormationDataInterface)
    );
  } else if (tab == "programme") {
    const responseData = await fetchProgram(id, user);
    const buildFormResponse = buildDurationForm(
      responseData as ProgrammeDataInterface
    );
    const populatedForms = populateProgramFormData(
      buildFormResponse.program as ProgrammeDataInterface
    );
    setDurationFormData(buildFormResponse.durationForm);
    setFormData(populatedForms.formData);
    // setDurationFormData(populatedForms.durationForm)
  } else if (tab == "fiche-commerciale") {
    const responseData = await fetchKit(id, user);
    setFormData(populateKitData(responseData as KitDataInterface));
  } else if (tab == "fiche-contractuelle") {
    const responseData = await fetchKitContractual(id, user);
    setFormData(populateKitData(responseData as KitDataInterface));
  }

  setLoading(false);
};

export default awaitFetchItemEditorPage;
