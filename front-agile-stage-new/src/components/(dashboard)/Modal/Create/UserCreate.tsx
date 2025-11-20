"use client";
import { MdClose } from "react-icons/md";
import InputModal from "../inputType/InputModal";
import { toast } from "react-toastify";
import { User } from "next-auth";
import { getHeader } from "@/utils/fetch/getHeader";

export default function UserCreate({
  handleChange,
  formData,
  isOpen,
  setIsOpen,
  user,
}: {
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  formData: { [key: string]: string };
  isOpen: boolean;
  setIsOpen: Function;
  user: User;
}) {
  const handleSubmit = async () => {
    const response = await fetch(
      `${process.env.NEXT_API_DOMAIN}api/users/create`,
      {
        method: "POST",
        headers: getHeader(user),
        body: JSON.stringify({
          first_name: formData.first_name,
          last_name: formData.last_name,
          email: formData.email,
        }),
      }
    );

    const result = await response.json();

    if (response.ok && result.error == undefined) {
      toast.success("Utilisateur créé avec succès!");
      setIsOpen(false);
    } else {
      toast.error(
        result.error || "Erreur lors de la création de l'utilisateur."
      );
    }
  };

  return (
    <div
      className={` min-h-[calc(100vh+5rem)] h-full  w-screen  overflow-y-auto fixed items-center z-20  -top-5 left-0 justify-center bg-uimm-gray-1/70 ${
        isOpen ? "flex" : "hidden"
      }`}
    >
      <div
        className={`x translate-x-2 grid place-items-center !overflow-auto h-full  w-full relative z-50`}
      >
        <div
          className={` grid  bg-uimm-white h-auto w-[80%] lg:w-[60%] 2xl:w-[40%] mx-auto rounded-md  p-4 `}
        >
          <div className="flex flex-row items-center justify-between w-full">
            <h2 className="text-lg font-semibold">Créer un utilisateur</h2>
            <button type="button" onClick={() => setIsOpen(false)}>
              <MdClose className="w-5 h-5" />
            </button>
          </div>
          <div className="flex flex-col space-y-4 w-full">
            <InputModal
              name={"first_name"}
              value={formData.first_name}
              formData={formData}
              required={true}
              label={"Prénom"}
              handleChange={handleChange}
              type="text"
              isEditable={true}
            />
            <InputModal
              name={"last_name"}
              value={formData.last_name}
              formData={formData}
              required={true}
              label={"Nom"}
              handleChange={handleChange}
              type="text"
              isEditable={true}
            />
            <InputModal
              name={"email"}
              value={formData["email"]}
              formData={formData}
              required={true}
              label={"Email"}
              handleChange={handleChange}
              type="text"
              isEditable={true}
            />
          </div>
          <button
            type="submit"
            onClick={handleSubmit}
            className={`p-3 mt-4 bg-uimm-blue-1 w-52 mx-auto text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30 cursor-pointer ${
              false
                ? "opacity-50 cursor-default hover:shadow-none hover:bg-uimm-blue-1"
                : ""
            }`}
          >
            Créer un utilisateur
          </button>
        </div>
      </div>
    </div>
  );
}
