import { Product } from "@/components/(dashboardEditor)/DisplayerType.tsx/DisplayerInterfaces";
import { CtaPlusIcon } from "../../../../../../../public/icons/CtaPlusIcon";
import InputModal from "../../../inputType/InputModal";
import MultiCheck from "../../../inputType/MultiCheck";
import CertificationDisplay from "@/components/(dashboardEditor)/DisplayerType.tsx/CertificationDisplay";
import TextareaModal from "../../../inputType/TextareaModal";
import { ProduitFormData } from "../../../formsModal";
import {
  ChangeEvent,
  Dispatch,
  SetStateAction,
  useEffect,
  useState,
} from "react";
import { populateProduitFormData } from "@/utils/populate/populateFormData";
import { ProductDataInterface } from "@/interfaces/dataInterface";
import ProduitDisplay from "@/components/(dashboardEditor)/DisplayerType.tsx/ProduitDisplay";
import ChildrenLoader from "../../Loader/ChildrenLoader";
import { useSession } from "next-auth/react";
import SelectModal from "../../../inputType/selectModal";
import { toast } from "react-toastify";

export default function ProduitEditorHeader({
  formData,
  handleChange,
  isEditable,
  setOpenSimilarRelationsModal,
  toggleAccordion,
  accordionState,
  handleAddChildren,
  similarProductsLoading,
  isSimilarProduct,
  isProgramProduct,
  user,
}: {
  handleChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    id?: number
  ) => void;
  formData: ProduitFormData;
  isEditable: boolean;
  setOpenSimilarRelationsModal?: Dispatch<SetStateAction<boolean>>;
  toggleAccordion: Function;
  accordionState: string[];
  handleAddChildren?: (
    type: string,
    mode: string,
    idToDelete?: number[]
  ) => void;
  similarProductsLoading: boolean;
  isSimilarProduct?: boolean;
  isProgramProduct?: boolean;
  user: any;
}) {
  //   const is_long_formation =
  //     formData["fields"] !== undefined &&
  //     formData["fields"] !== null &&
  //     formData["fields"].length > 0
  //       ? formData["fields"].find(
  //           (field) => (field as any).field_type === "is_long_formation"
  //         )
  //       : null;
  //   return (
  //     <div className="flex flex-col pb-4 space-y-4 w-full">
  //       <InputModal
  //         name={"title"}
  //         value={formData["title"]}
  //         formData={formData}
  //         required={true}
  //         label={"Titre"}
  //         handleChange={(e) =>
  //           handleChange(e, isProgramProduct ? formData["id"] : undefined)
  //         }
  //         type="text"
  //         isEditable={
  //           isEditable ||
  //           (isProgramProduct !== undefined && isProgramProduct == true)
  //         }
  //         placeholder="Saisissez un titre pour ce produit"
  //         user={user}
  //         isProductTitle={true}
  //       />
  //       <InputModal
  //         name={"short_title"}
  //         value={formData["short_title"]}
  //         formData={formData}
  //         required={false}
  //         label={"Titre abrégé"}
  //         handleChange={handleChange}
  //         type="text"
  //         isEditable={isEditable}
  //         placeholder="Saisissez un titre abrégé pour ce produit"
  //       />
  //       {formData["internal_code"] !== "" ? (
  //         <InputModal
  //           name={"internal_code"}
  //           value={formData["internal_code"]}
  //           formData={formData}
  //           required={true}
  //           label={"Code interne"}
  //           handleChange={handleChange}
  //           type="text"
  //           isEditable={false}
  //           limit={20}
  //           placeholder="..."
  //         />
  //       ) : (
  //         <p>
  //           Le code interne est généré automatiquement à la création avec les
  //           informations de domaine, sous-domaine, type de certification et niveau
  //           de qualification (à 0 par défaut). Remplissez-bien ces champs.
  //         </p>
  //       )}
  //       <MultiCheck
  //         name={"is_custom"}
  //         data={formData["is_custom"] ? "true" : "false"}
  //         optionsArray={[
  //           { name: "Standard", value: "false" },
  //           { name: "Sur mesure", value: "true" },
  //         ]}
  //         required={true}
  //         label={"Produit sur mesure"}
  //         handleChange={handleChange}
  //         isEditable={formData["internal_code"] !== "" ? false : isEditable}
  //       />
  //       <InputModal
  //         name={"accreditation_month_duration"}
  //         value={
  //           formData["accreditation_month_duration"] !== null
  //             ? formData["accreditation_month_duration"]
  //             : undefined
  //         }
  //         formData={formData}
  //         required={false}
  //         label={
  //           "Si cette formation délivre une habilitation ou un certificat à la durée limitée, entrez ici sa durée de validité en mois"
  //         }
  //         handleChange={handleChange}
  //         type="number"
  //         isEditable={isEditable}
  //         placeholder="..."
  //       />
  //       <div className="grid  2xl:gap-2">
  //         <div className="grid 3xl:flex ">
  //           <MultiCheck
  //             name={"public_type"}
  //             data={formData["public_type"]}
  //             optionsArray={[
  //               { name: "FI Formation Initiale", value: "FI" },
  //               { name: "FC Formation Continue", value: "FC" },
  //               { name: "DE Demandeur d'emploi", value: "DE" },
  //             ]}
  //             required={true}
  //             label={"Public"}
  //             handleChange={handleChange}
  //             isEditable={isEditable}
  //             multiple={false}
  //           />
  //           <MultiCheck
  //             name={"is_long_formation"}
  //             data={
  //               is_long_formation?.content !== undefined &&
  //               is_long_formation?.content !== null
  //                 ? (is_long_formation?.content as string)
  //                 : "short"
  //             }
  //             optionsArray={[
  //               { name: "Formation courte", value: "short" },
  //               { name: "Formation longue", value: "long" },
  //             ]}
  //             required={true}
  //             label={"Longueur de la formation"}
  //             handleChange={handleChange}
  //             isEditable={isEditable}
  //           />
  //         </div>
  //         <SelectModal
  //           name={"domain"}
  //           data={formData["domain"]}
  //           handleChange={handleChange}
  //           placeholder=""
  //           label="Domaine"
  //           options={[]}
  //           required={true}
  //           isEditable={isEditable}
  //           multiSelect={false}
  //           request={true}
  //         />
  //         <SelectModal
  //           name={"subdomain"}
  //           isEditable={formData["internal_code"] !== "" ? false : isEditable}
  //           options={[]}
  //           label="Sous domaine"
  //           placeholder="Choisir.."
  //           multiSelect={false}
  //           handleChange={handleChange}
  //           data={formData["subdomain"]}
  //           required={true}
  //           request={true}
  //         />
  //       </div>
  //       {!isSimilarProduct ? (
  //         <p className="text-uimm-gray-1 font-semibold flex flex-row items-center">
  //           Formations similaires
  //         </p>
  //       ) : null}
  //       {!isSimilarProduct ? (
  //         <div className="grid gap-2 text-uimm-gray-1">
  //           {similarProductsLoading ? (
  //             <ChildrenLoader />
  //           ) : !isSimilarProduct &&
  //             formData["similar_products_relation"] !== undefined &&
  //             formData["similar_products_relation"] !== null &&
  //             formData["similar_products_relation"].length > 0 ? (
  //             formData["similar_products_relation"].map((product, index) => (
  //               <ProduitDisplay
  //                 showValue={true}
  //                 key={index}
  //                 formData={product}
  //                 isEditable={false}
  //                 handleChange={handleChange}
  //                 accordionState={accordionState}
  //                 toggleAccordion={toggleAccordion}
  //                 indexProduit={"similar_product" + index}
  //                 handleAddChildren={handleAddChildren}
  //                 canBeDeleted={true}
  //                 isSimilarProduct={true}
  //               />
  //             ))
  //           ) : (
  //             <p>Aucune formation similaire n&apos;a été trouvée.</p>
  //           )}
  //         </div>
  //       ) : null}
  //       {isEditable !== false ? (
  //         <button
  //           type="button"
  //           className="group px-3 py-3  bg-uimm-white text-uimm-gray-1 font-semibold rounded-md border-2 border-uimm-gray-1 self-start flex flex-row items-center justify-evenly space-x-2 hover:border-uimm-blue-1 hover:border-2 hover:shadow-md hover:shadow-uimm-gray-1/30"
  //           onClick={() => {
  //             if (
  //               formData.domain !== "" &&
  //               ((typeof formData.level == "string" && formData.level !== "") ||
  //                 typeof formData.level == "number") &&
  //               Number.parseInt(formData.level as any) !== 0
  //             ) {
  //               setOpenSimilarRelationsModal !== undefined
  //                 ? setOpenSimilarRelationsModal(true)
  //                 : null;
  //             } else {
  //               toast.info(
  //                 "Vous devez sélectionner un domaine et un niveau de qualification avant de pouvoir choisir une formation similaire"
  //               );
  //             }
  //           }}
  //         >
  //           <CtaPlusIcon className="w-3 h-3 group-hover:text-uimm-blue-1" />
  //           <span className="group-hover:text-uimm-blue-1">
  //             Ajouter une formation similaire
  //           </span>
  //         </button>
  //       ) : null}
  //       {!isSimilarProduct ? (
  //         <p className="text-uimm-gray-1 font-semibold flex flex-row items-center">
  //           Formations similaires
  //         </p>
  //       ) : null}
  //     </div>
  //   );
}
