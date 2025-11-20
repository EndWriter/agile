"use client";
import React, { useEffect } from "react";
import { User } from "next-auth";
import { MdClose } from "react-icons/md";
import { UserData } from "@/interfaces/dataInterface";
import { getHeader } from "@/utils/fetch/getHeader";

export default function UserEdit({
  formData,
  setFormData,
  isOpen,
  setIsOpen,
  user,
  selectedUser,
  handleChangeEdit,
}: {
  formData: { [key: string]: string };
  setFormData: React.Dispatch<React.SetStateAction<any>>;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  user: User;
  selectedUser: UserData | null;
  handleChangeEdit: Function;
}) {
  useEffect(() => {
    if (selectedUser) {
      setFormData({
        last_name: selectedUser.last_name || "",
        first_name: selectedUser.first_name || "",
        email: selectedUser.email || "",
      });
    }
  }, [selectedUser]);
  if (!isOpen || !selectedUser) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = async () => {
    const response = await fetch(
      `${process.env.NEXT_API_DOMAIN}api/users/update/${selectedUser.id}`,
      {
        method: "PUT",
        headers: getHeader(user),
        body: JSON.stringify({
          id: selectedUser.id,
          first_name: formData.first_name,
          last_name: formData.last_name,
          email: formData.email,
        }),
      }
    );
    const result = await response.json();
    setIsOpen(false);
    handleChangeEdit(selectedUser.id, {
      last_name: result.content.last_name || "",
      first_name: result.content.first_name || "",
      email: result.content.email || "",
    });
  };
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-600 bg-opacity-50">
      <div className="bg-white p-6 rounded-lg w-full max-w-md">
        <div className="flex flex-row mb-4 items-center justify-between w-full">
          <h2 className="text-lg font-semibold">Modifier l&apos;utilisateur</h2>
          <button type="button" onClick={() => setIsOpen(false)}>
            <MdClose className="w-5 h-5" />
          </button>
        </div>
        <div>
          <div className="mb-4">
            <label className="block text-gray-700">Nom</label>
            <input
              type="text"
              name="last_name"
              value={formData.last_name || ""}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">Prénom</label>
            <input
              type="text"
              name="first_name"
              value={formData.first_name || ""}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email || ""}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
            Modifier un utilisateur
          </button>
        </div>
      </div>
    </div>
  );
}
