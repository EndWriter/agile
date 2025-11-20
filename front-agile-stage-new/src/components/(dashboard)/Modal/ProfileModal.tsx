import { Dispatch, SetStateAction, useState } from "react";
import { MdClose } from "react-icons/md";
import InputModal from "./inputType/InputModal";
import { User } from "next-auth";
import { CustomSimpleLoader } from "./Create/Loader/CustomSimpleLoader";
import { toast } from "react-toastify";
import { getHeader } from "@/utils/fetch/getHeader";

const ProfileModal = ({
  isOpen,
  setIsOpen,
  user,
  updateSession,
}: {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  user: User;
  updateSession: (session: any) => void;
}) => {
  // Create a new form data based on the connected user
  const [formData, setFormData] = useState<{
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
  }>({
    first_name: user.firstName,
    last_name: user.lastName,
    email: user.email ?? "",
    phone: user.phone ?? "",
  });
  // handle loading state
  const [addLoading, setAddLoading] = useState<boolean>(false);

  // Change the form data by input
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Fetch the user to update his info
  const updateUser = async () => {
    setAddLoading(true);
    try {
      const response = await fetch(
        `${process.env.NEXT_API_DOMAIN}api/users/update/${user.id}`,
        {
          method: "PUT",
          headers: getHeader(user),
          body: JSON.stringify(formData),
        }
      );
      const data = await response.json();
      if (!response.ok) {
        toast.error("Une erreur est survenue : " + data.error);
        throw new Error("Erreur lors de la mise à jour des données");
      }
      setIsOpen(false);
      updateSession({
        last_name: formData.last_name,
        first_name: formData.first_name,
        email: formData.email,
        phone: formData.phone,
      });
    } catch (error) {
      toast.error("Une erreur est survenue : " + error);

      console.error(error);
    } finally {
      setAddLoading(false);
    }
  };

  return (
    <div
      className={` min-h-[calc(100vh+5rem)] h-full  w-screen  overflow-y-auto fixed items-center z-30  -top-8 left-0 justify-center bg-uimm-gray-1/70 ${
        isOpen ? "flex" : "hidden"
      }`}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          updateUser();
        }}
        className={`min-h-full  grid place-items-center !overflow-auto h-full pb-24 py-16 w-full relative z-[100]`}
      >
        <div className="grid bg-uimm-white p-4 w-[95%] md:w-[80%] 2xl:w-[70%] max-w-full x mx-auto rounded-md">
          <div className="flex flex-row mb-2 items-center justify-between w-full">
            <h2 className="text-lg font-semibold">Mes coordonnées</h2>
            <button type="button" onClick={() => setIsOpen(false)}>
              <MdClose className="w-5 h-5" />
            </button>
          </div>
          <div className="max-w-full xl:px-4">
            <InputModal
              showValue={true}
              name={"last_name"}
              value={formData.last_name.toUpperCase()}
              formData={formData}
              required={true}
              label={"Nom"}
              handleChange={handleChange}
              type="text"
              isEditable={true}
            />
            <InputModal
              showValue={true}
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
              showValue={true}
              name={"email"}
              value={formData.email}
              formData={formData}
              required={true}
              label={
                "Email (Cette modification changera votre email de connexion)"
              }
              handleChange={handleChange}
              type="text"
              isEditable={true}
            />
            <InputModal
              showValue={true}
              name={"phone"}
              value={formData.phone}
              formData={formData}
              required={false}
              label={"Téléphone"}
              handleChange={handleChange}
              type="text"
              isEditable={true}
            />
          </div>
          <button
            type="submit"
            disabled={addLoading}
            className={`p-3 bg-uimm-blue-1 mx-auto w-32 md:w-52  text-uimm-gray-3 font-semibold rounded-md hover:bg-uimm-corrige hover:shadow-md hover:shadow-uimm-gray-1/30 cursor-pointer `}
          >
            {addLoading ? (
              <p className="flex items-center gap-2 justify-center -ml-2">
                <CustomSimpleLoader className="fill-uimm-white !text-uimm-gray-1 !w-6 !h-6" />
                Modification..
              </p>
            ) : (
              "Enregistrer"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProfileModal;
