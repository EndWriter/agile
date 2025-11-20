import { Formations } from "@/types/Formations";

/*
  ATTENTION :
  Cette fonction est utilisé pour trier les formations qui ont été au préalable filtrées,
  mais peut largement être améliorées
*/

/* La fonction sort permet de comparer 2 éléments, si le premier est plus petit que le second 
      on renvoie un nombre négatif qui place le premier plus haut dans le tableau
      Pour un tri avec des strings on peut assigner une valeur numérique au 2 variables par rapport au string attachés et ensuite comparé les 2 
*/

export const sortFormations = (
  filteredFormations: any[],
  sortConfig: { key: string; direction: string } | null
) => {
  return sortConfig
    ? [...filteredFormations].sort((a, b) => {
        let aValue: any = a[sortConfig.key];
        let bValue: any = b[sortConfig.key];

        // Handle status level
        if (sortConfig.key == "status") {
          const statusOrder: { [key: string]: number } = {
            brouillon: 0,
            publie: 1,
            valide: 2,
            en_cours: 3,
            a_relire: 4,
            archive: 5,
          };

          // Comparer en fonction de l'ordre défini dans statusOrder
          const aOrder = statusOrder[aValue] || 5; // Par défaut, place les statuts inconnus après tous les autres
          const bOrder = statusOrder[bValue] || 5;
          return sortConfig.direction === "ascending"
            ? aOrder - bOrder // Trier dans l'ordre croissant
            : bOrder - aOrder; // Trier dans l'ordre décroissant
        }

        // gestion pour les dates
        if (sortConfig.key === "last_modif") {
          const aDate = new Date(aValue);
          const bDate = new Date(bValue);

          return sortConfig.direction === "ascending"
            ? (aDate as any) - (bDate as any) // Trie croissant
            : (bDate as any) - (aDate as any); // Trie décroissant
        }

        if (typeof aValue === "number" && typeof bValue === "number") {
          // Si les deux valeurs sont des nombres, les comparer numériquement
          if (aValue < bValue) {
            return sortConfig.direction === "ascending" ? -1 : 1;
          }
          if (aValue > bValue) {
            return sortConfig.direction === "ascending" ? 1 : -1;
          }
          return 0;
        }
        // Gestion des undefined : les mettre soit en début soit en fin
        if (aValue === undefined || aValue === null) return 1; // Place `undefined` à la fin
        if (bValue === undefined || bValue === null) return -1; // Place `undefined` à la fin
        if (aValue == null || bValue == null) {
          return 0;
        }
        if (typeof aValue === "string" && typeof bValue === "string") {
          const comparison = aValue.localeCompare(bValue, "fr", {
            sensitivity: "base",
          });
          return sortConfig.direction === "ascending"
            ? comparison
            : -comparison;
        }

        return 0;
      })
    : filteredFormations;
};
