import { MdClose } from "react-icons/md";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { CustomSimpleLoader } from "./Create/Loader/CustomSimpleLoader";
import { toast } from "react-toastify";
import { User } from "next-auth";
import TableHeader from "../TableHeader/TableHeader";
import { findTypeOf } from "@/utils/typeHandler/findTypeOf";
import SelectModal from "./inputType/selectModal";
import qualificationData from "@/lib/qualification_level.json";
import MultiCheck from "./inputType/MultiCheck";
import InputModal from "./inputType/InputModal";
import { getHeader } from "@/utils/fetch/getHeader";

export default function DuplicateElementModal({
  isOpen,
  setIsOpen,
  text,
  item,
  type,
  modalAddingLoading,
  setModalAddingLoading,
  user,
  setSortedFormations,
}: {
  isOpen: boolean;
  setIsOpen: Function;
  text: string;
  item: any;
  type: string;
  modalAddingLoading?: boolean;
  setModalAddingLoading?: Dispatch<SetStateAction<boolean>>;
  user: User;
  setSortedFormations: Dispatch<SetStateAction<any>>;
}) {
  const buttonType = (type: any) => {
    switch (type) {
      case "module":
        return "le module";
      case "competence":
        return "la compétence";
      case "bloc":
        return "le bloc";
      case "certification":
        return "la certification";
      case "produit":
        return "le produit";
      case "formation":
        return "la formation";
      case "programme":
        return "le programme";
      case "fiche-commerciale":
        return "la fiche commerciale";
      default:
        return null;
    }
  };

  const baseTitle = (title: string) => ` [Dupliqué] ${title}`;
  const [formData, setFormData] = useState<{ [key: string]: string }>({
    duplicate_name: baseTitle(item.title),
  });
  const [productElement, setProductElement] = useState<{
    id: number;
    type: string;
  }>({ id: 0, type: "" });
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    let value = e.target.value;
    if (e.target.name == "is_custom") {
      value = (e.target.value.toLowerCase() === "true" ? true : false) as any;
    }
    setFormData({
      ...formData,
      [e.target.name]: value,
    });
  };
  useEffect(() => {
    setFormData({ duplicate_name: baseTitle(item.title) });
    if (type == "produit") {
      setFormData({
        duplicate_name: baseTitle(item.title),
        level: item.level,
        domain: item.domain,
        subdomain: item.subdomain,
        is_custom: item.is_custom,
      });
    }
  }, [item.title]);
  const duplicateElement = async (type: string) => {
    setModalAddingLoading !== undefined ? setModalAddingLoading(true) : null;
    let sendData: any = { title: formData.duplicate_name };
    if (type == "produit" || type == "formation") {
      sendData = {
        ...sendData,
        level: formData.level,
        domain: formData.domain,
        subdomain: formData.subdomain,
        is_custom: formData.is_custom,
      };
    }
    if (
      (type == "produit" || type == "formation") &&
      productElement !== undefined
    ) {
      sendData = {
        ...sendData,
        id: productElement.id,
        type: findTypeOf(productElement.type, true, false),
      };
    } else if (type == "programme") {
      if (formData.client == undefined) {
        toast.error("Veuillez sélectionner un client");
        setModalAddingLoading !== undefined
          ? setModalAddingLoading(false)
          : null;
        return;
      }
      sendData = {
        ...sendData,
        client: formData.client,
      };
    }
    const response = await fetch(
      `${process.env.NEXT_API_DOMAIN}api/${findTypeOf(
        type,
        true,
        true
      )}/duplicate/${item.id}`,
      {
        headers: getHeader(user),
        method: "POST",
        body: JSON.stringify(sendData),
      }
    );
    const data = await response.json();
    if (
      (data.exception !== undefined &&
        response.ok == false &&
        data.error !== undefined &&
        (response.status == 500 ||
          response.status == 404 ||
          response.status == 422) &&
        data.status !== 409) ||
      data.error !== undefined
    ) {
      toast.error("Une erreur est survenue : " + data.error);
      setModalAddingLoading !== undefined ? setModalAddingLoading(false) : null;
      return;
    } else {
      toast.success(data.message);
    }
    setSortedFormations((prev: any) => [data.content, ...prev]);
    setModalAddingLoading !== undefined ? setModalAddingLoading(false) : null;
    setIsOpen(false);
  };

  return (
    <div
      className={` min-h-[calc(100vh+5rem)] h-full  w-screen  overflow-y-auto fixed items-center z-20  -top-8 left-0 justify-center bg-uimm-gray-1/70 ${
        isOpen ? "flex" : "hidden"
      }`}
    >
      <div
        className={`min-h-full  grid place-items-start !overflow-auto h-full py-16 w-full relative z-50`}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
          }}
          className={` grid  bg-uimm-white h-auto w-[95%] lg:w-[80%] mx-auto rounded-md  p-4 `}
        >
          <div className="flex flex-row mb-2 items-center justify-between w-full">
            <h2 className="text-lg font-semibold">
              Dupliquer{" "}
              {type == "competence" ||
              type == "certification" ||
              type == "fiche-commerciale" ||
              type == "formation"
                ? "une"
                : "un"}{" "}
              {type}
            </h2>
            <button type="button" onClick={() => setIsOpen(false)}>
              <MdClose className="w-5 h-5" />
            </button>
          </div>
          <p>
            Par défaut,{" "}
            {type == "competence" ||
            type == "certification" ||
            type == "fiche-commerciale" ||
            type == "formation"
              ? "la"
              : "le"}{" "}
            {type} dupliqué
            {type == "competence" ||
            type == "certification" ||
            type == "fiche-commerciale" ||
            type == "formation"
              ? "e"
              : ""}{" "}
            est nommé avec le préfixe &quot;[Dupliqué]&quot;
          </p>
          <label className="text-uimm-gray-1 mt-2 font-semibold flex flex-row items-center">
            Nom{" "}
            {type == "competence" ||
            type == "certification" ||
            type == "formation"
              ? "de la"
              : "du"}{" "}
            {type}
            <span className="text-uimm-red ml-2">*</span>
          </label>
          <textarea
            name={"duplicate_name"}
            value={formData.duplicate_name}
            onChange={handleChange}
            className={`mt-1 placeholder:font-normal placeholder:text-uimm-gray-2 w-full p-2 h-12 bg-uimm-grey-3 border text-uimm-gray-1 font-medium rounded-md focus:outline-none 
            border-uimm-gray-1`}
            required
            placeholder={"..."}
          ></textarea>
          {type == "formation" ? (
            <>
              <div className="mt-4">
                <p className="font-semibold">Formation rattachée</p>
                <p className="mt-1">
                  Vous pouvez changer de formation rattachée, mais attention
                  tout les autres champs conserveront les valeurs de la
                  formation que vous dupliquez.
                </p>
              </div>
              <div className="my-2">
                <TableHeader
                  activeTab={"all"}
                  mode="select"
                  setProductElement={setProductElement}
                />
              </div>
            </>
          ) : null}
          {type == "programme" ? (
            <div className="mt-4">
              <InputModal
                showValue={true}
                name={"client"}
                value={formData["client"]}
                formData={formData}
                required={true}
                label={"Client"}
                handleChange={handleChange as any}
                type="text"
                isEditable={true}
              />
            </div>
          ) : null}
          {type == "produit" ? (
            <>
              <div className="mt-4"></div>
              <div className="mt-4">
                <p className="font-semibold">Formation rattachée</p>
                <p className="mt-1">
                  Vous pouvez changer de formation rattachée, mais attention
                  tout les autres champs conserveront les valeurs du produit que
                  vous dupliquez.
                </p>
              </div>
              <div className="my-2">
                <TableHeader
                  activeTab={"formation-search"}
                  mode="select"
                  setProductElement={setProductElement}
                />
              </div>
            </>
          ) : null}
          <button
            type="submit"
            onClick={() => duplicateElement(type)}
            className={`p-3 ${
              modalAddingLoading ? "cursor-default" : "cursor-pointer"
            } bg-uimm-blue-1 w-52 mx-auto text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30 mt-5`}
            disabled={modalAddingLoading}
          >
            {modalAddingLoading ? (
              <p className="flex items-center gap-2 justify-center -ml-2">
                <CustomSimpleLoader className="fill-uimm-white !text-uimm-gray-1 !w-6 !h-6" />
                Ajout en cours..
              </p>
            ) : (
              "Dupliquer " + buttonType(type)
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
