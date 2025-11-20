/**
 * Cette interface définit la structure du contexte de filtres,
 * qui gère les filtres appliqués et permet de mettre à jour les valeurs des filtres.
 */

import { Dispatch, SetStateAction } from "react";

export interface FiltersContextType {
  /**
   * Un objet contenant les filtres, où chaque clé est un nom de filtre,
   * et la valeur est soit une chaîne de caractères, un nombre ou un tableau de nombres.
   */
  filtersContent: { [key: string]: string[] };

  /**
   * Une fonction pour définir ou mettre à jour un filtre spécifique.
   * Elle prend en paramètre la clé du filtre et la nouvelle valeur (chaîne, nombre ou tableau de nombres).
   * @param key
   * @param value
   * @returns
   */
  setFiltersContent: Dispatch<SetStateAction<{ [key: string]: string[] }>>;
}
