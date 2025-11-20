"use client";

import ChildrenLoader from "@/components/(dashboard)/Modal/Create/Loader/ChildrenLoader";
import { CustomSimpleLoader } from "@/components/(dashboard)/Modal/Create/Loader/CustomSimpleLoader";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";
import { UimmIcon } from "../../public/icons/UimmIcon";
// import { useDispatch } from "react-redux";
// import { clearPdfData, clearPersistedData } from "@/redux/editorSlice";

export default function Page() {
  // Déclaration du state pour stocker les données du formulaire
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    pole: "",
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // Fonction pour mettre à jour le state lorsque l'utilisateur entre des valeurs
  const handleChange = (
    e:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };
  // const dispatch = useDispatch();

  // const handleReset = () => {
  //   dispatch(clearPdfData()); // Réinitialise Redux
  //   clearPersistedData(); // Purge les données persistées
  // };
  // Fonction pour gérer la soumission du formulaire
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    // Vérification des champs du formulaire
    // if (!formData.email || !formData.password || !formData.pole) {
    if (!formData.email || !formData.password) {
      toast.error("Veuillez remplir tous les champs");
      return;
    }
    setLoading(true);
    try {
      const response = await signIn("credentials", {
        email: formData.email,
        password: formData.password,
        pole: formData.pole,
        redirect: false,
      });
      if (!response?.ok) {
        toast.error("Échec de la connexion. Vérifiez vos informations.");
        setLoading(false);
      } else {
        // handleReset(); // Clear les datas du cache
        router.push("/dashboard/produit");
      }
    } catch (error) {
      toast.error("Une erreur s'est produite. Essayez à nouveau.");
      setLoading(false);
    }
  };

  const poleOptions = ["Champagne Ardenne", "Lorraine"];

  return (
    <div className="h-screen grid 2xl:flex">
      <div className="2xl:w-1/2 h-[50vh] 2xl:h-full relative">
        <img
          src="/img/home.png"
          alt="Login Image"
          className="w-full h-full object-cover"
        />
        <div className="p-6 bg-white rounded-2xl text-uimm-blue-2 absolute inset-0 w-fit xl:max-w-[70%] 2xl:max-w-[50%] h-fit m-auto">
          <p className="text-uimm-gray-1 text-center font-bold text-3xl">
            AGILe : la révolution des pratiques commerciales !
          </p>
          <img
            src="/img/home_logos.png"
            alt="Login Image"
            className=" mt-6 mx-auto"
          />
        </div>
      </div>
      {process.env.NEXT_API_DOMAIN ==
      "https://api.catalogue-pole-formation-uimm-champagne-ardenne.fr/" ? (
        <div className="py-2 w-[400px] bg-uimm-orange font-bold text-uimm-white text-xl fixed top-24 text-center -right-20 rotate-45 ">
          <p>Espace de test</p>
        </div>
      ) : null}
      <div className="2xl:w-1/2 h-full  bg-white flex flex-col justify-center items-center p-8">
        {/* <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-800 p-4 rounded-xl shadow-lg max-w-xl mx-auto my-6 ">
          <p className="font-medium">⚠️ Maintenance :</p>
          <p className="mt-2">
            Du <span className="font-semibold">07/05/2025 à 11h30</span> au{" "}
            <span className="font-semibold">07/05/2025 à 16h</span>, le site
            sera <span className="font-bold text-red-600">inaccessible</span>{" "}
            durant cette période.
          </p>
        </div> */}

        <div className="pb-8 w-full max-w-md">
          <h1 className="text-uimm-blue-1  font-bold text-5xl text-left">
            AGILe
          </h1>
        </div>
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-semibold mb-6">Connexion</h2>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block font-semibold text-gray-700">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-uimm-blue-1"
                placeholder="Entrer votre email"
              />
            </div>

            <div>
              <label className="block font-semibold text-gray-700">
                Mot de passe
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-uimm-blue-1"
                placeholder="Entrer votre mot de passe"
              />
            </div>

            {/* <div>
              <label className="block font-semibold text-gray-700">
                Pôle Formation
              </label>
              <select
                name="pole"
                value={formData.pole}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-uimm-blue-1"
              >
                <option value="">Sélectionnez votre pôle</option>
                {poleOptions.map((element, index) => (
                  <option key={index} value={element}>
                    {element}
                  </option>
                ))}
              </select>
            </div> */}

            <div>
              <button
                type="submit"
                disabled={loading}
                // className="w-full bg-uimm-blue-1 border- text-white p-3 rounded-lg hover:bg-uimm-blue-1"
                className="w-full login-btn px-3 py-3 mt-4 mb-3 bg-uimm-blue-1 text-uimm-white font-semibold rounded-md border-2
                 border-uimm-blue-1 self-start flex flex-row items-center justify-center  
                 hover:border-uimm-blue-1 hover:border-2 hover:shadow-md hover:shadow-uimm-gray-1/30 hover:bg-uimm-corrige"
              >
                {loading ? (
                  <CustomSimpleLoader className="w-3 h-3 fill-uimm-blue-1" />
                ) : (
                  "Connexion"
                )}
              </button>
            </div>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Pas de compte ? Merci de le signaler à votre administrateur
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
