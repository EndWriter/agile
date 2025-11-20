// "use client";

// import React, {
//   createContext,
//   useContext,
//   useState,
//   useEffect,
//   ReactNode,
//   useRef,
// } from "react";
// import { FiltersContextType } from "@/interfaces/filtersContextInterface";
// import { useSession } from "next-auth/react";
// import { User } from "next-auth";
// import { fetchList } from "@/utils/fetch/fetchList";

// /**
//  * Création d'un contexte pour gérer les filtres dans l'application
//  */
// const FiltersContext = createContext<FiltersContextType | undefined>(undefined);

// /**
//  * Composant fournisseur du contexte de filtres
//  * @param param0
//  * @returns
//  */
// export const FiltersProvider: React.FC<{ children: ReactNode }> = ({
//   children,
// }) => {
//   const [filtersContent, setFiltersContent] = useState<{
//     [key: string]: string[];
//   }>({});
//   const initializedRef = useRef(false); // Ensures fetch is executed once

//   const { data: session } = useSession(); // Récupère la session utilisateur
//   const user = session?.user as User;

//   /**
//    * Fonction pour définir ou mettre à jour un filtre spécifique
//    * @param key
//    * @param value
//    */
//   const setFilter = (key: string, value: string[]) => {
//     setFiltersContent((prevFilters) => ({ ...prevFilters, [key]: value }));
//   };

//   /**
//    * Fonction pour charger les listes au démarrage
//    */
//   const initializeFilters = async () => {
//     if (initializedRef.current || !user) return; // Prevent repeated fetching
//     initializedRef.current = true;
//     const url = process.env.NEXT_API_DOMAIN || ""; // URL de base de l'API
//     const filterTypes = [
//       "sites",
//       "admin_sites",
//       "funders",
//       "clients",
//       "contacts",
//     ];

//     try {
//       const fetchPromises = filterTypes.map(async (type) => {
//         const list = await fetchList(type, url, user);
//         return { type, list };
//       });

//       const results = await Promise.all(fetchPromises);

//       // Mettez à jour les filtres avec les données récupérées
//       const newFilters: { [key: string]: string[] } = {};
//       results.forEach(({ type, list }) => {
//         newFilters[type] = list.map((item: any) => item.name || item); // Extrait le champ `name` ou garde tel quel
//       });

//       setFiltersContent(newFilters);
//     } catch (error) {
//       console.error("Erreur lors de l'initialisation des filtres :", error);
//     }
//   };

//   /**
//    * Utilisation d'un effet pour charger les données lors du montage
//    */
//   useEffect(() => {
//     initializeFilters();
//   }, [user]);

//   /**
//    * Rendu du fournisseur de contexte avec les valeurs de filtre actuelles et la fonction de mise à jour
//    */
//   return (
//     <FiltersContext.Provider value={{ filtersContent, setFiltersContent }}>
//       {children}
//     </FiltersContext.Provider>
//   );
// };

// /**
//  * Hook personnalisé pour utiliser le contexte de filtres
//  * @returns
//  */
// export const useFilters = () => {
//   const context = useContext(FiltersContext);

//   if (!context) {
//     throw new Error("useFilters must be used within a FiltersProvider");
//   }

//   return context;
// };
