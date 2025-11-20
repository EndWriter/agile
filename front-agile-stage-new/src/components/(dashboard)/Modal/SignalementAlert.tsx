"use client";
import checkErrorAfterFetch from "@/utils/errorHandler/checkErrorAfterFetch";
import { getHeader } from "@/utils/fetch/getHeader";
import { findTypeOf } from "@/utils/typeHandler/findTypeOf";
import { User } from "next-auth";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MdClose } from "react-icons/md";
import { toast } from "react-toastify";

export default function SignalementAlert({
  user,
  type,
  elementId,
  isOpen,
  setIsOpen,
}: {
  user: User;
  type: string;
  elementId: number;
  isOpen: boolean;
  setIsOpen: Function;
}) {
  const [textareaValue, setTextareaValue] = useState("");
  const [loading, setLoading] = useState(false);
  const pathname = usePathname();
  /* Récupérer les éléments de la pathname pour spécifier ou se situe l'erreur ici */
  pathname.split("/");
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setTextareaValue(e.target.value);
  };

  const handleSubmit = async () => {
    const response = await fetch(
      `${process.env.NEXT_API_DOMAIN}api/signal/error`,
      {
        method: "POST",
        headers: getHeader(user),
        body: JSON.stringify({
          type: findTypeOf(type, true, true),
          id: elementId,
          text: textareaValue,
        }),
      }
    );
    const data = await response.json();
    const isError = checkErrorAfterFetch(response, data);
    if (response.ok && response.status !== 422 && isError) {
      toast.success("Signalement envoyé avec succés");
      setTextareaValue("");
      setIsOpen(false);
    }
  };
  if (isOpen)
    return (
      <div
        className={` min-h-[calc(100vh+5rem)] h-full  w-screen  overflow-y-auto fixed items-center z-20  -top-5 left-0 justify-center bg-uimm-gray-1/70`}
      >
        <div
          className={`min-h-[100%] translate-x-2 grid place-items-center !overflow-auto h-full  w-full relative z-50`}
        >
          <div
            className={` grid  bg-uimm-white h-auto w-[400px] lg:w-[800px] mx-auto rounded-md  p-4 `}
          >
            <div className="flex flex-row items-center justify-between w-full">
              <h2 className="text-lg font-semibold">
                Signaler une erreur sur ce contenu
              </h2>
              <button type="button" onClick={() => setIsOpen(false)}>
                <MdClose className="w-5 h-5" />
              </button>
            </div>
            <p className="p-2">
              Une coquille, une suggestion d’amélioration, n’hésitez pas à
              envoyer un message au département Pédagogie !
            </p>
            <textarea
              name="signalement"
              maxLength={500000}
              value={textareaValue}
              onChange={handleChange}
              className={`mt-1 w-full p-2 bg-uimm-grey-3 border text-uimm-gray-1 font-medium rounded-md focus:outline-none ${
                textareaValue.trim() !== "" ? "border-uimm-gray-1" : "border"
              } `}
              required
            ></textarea>
            <div className="flex justify-center space-x-4">
              <button
                onClick={() => handleSubmit()}
                className={`p-3 mt-4 bg-uimm-blue-1 w-52 text-center  text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30 cursor-pointer  ${
                  textareaValue.length == 0
                    ? "pointer-events-none opacity-50"
                    : ""
                }`}
                disabled={textareaValue.length == 0}
              >
                Envoyer
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  return null;
}
