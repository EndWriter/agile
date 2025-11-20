import { findTypeByChildren } from "../findTypeByChildren";
import { findTypeOf } from "../typeHandler/findTypeOf";

export const removeAccents = (str: string): string =>
  str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export function filterData<T>(
  data: T[],
  filterConfig: { key: string; value: string[] | number[] | boolean[] }[]
): T[] {
  return data.filter((item: any) => {
    return filterConfig.every((filter) => {
      // Si la clé est search chercher dans toutes les propriétés de l'objet une correspondance même en partie
      // if (filter.key === "search") {
      //   return filter.value.some((searchValue: any) => {
      //     return Object.values(item).some((value) => {
      //       if (typeof value === "string") {
      //         return value
      //           .toLowerCase()
      //           .includes(searchValue.toLowerCase().trim());
      //       }
      //       return false;
      //     });
      //   });
      // }

      // Si la clé de recherche est activé on return true car la db a déja trié
      if (filter.key == "search") {
        return true;
      }
      // Specific for duration, search on half_day_duration or duration depends on the item
      if (filter.key == "duration") {
        if (
          item.half_day_duration === undefined &&
          typeof item.duration === "number"
        ) {
          return (
            (item.duration as any) / 3.5 >= (filter.value as any)[0] &&
            (item.duration as any) / 3.5 <= (filter.value[1] as any)
          );
        }
        return (
          item.half_day_duration >= filter.value[0] &&
          item.half_day_duration <= filter.value[1]
        );
      }
      // Check the type by the children
      if (
        filter.key == "type" &&
        ((item.type == undefined && item.type == null) ||
          item.blocks !== undefined)
      ) {
        return filter.value.some((value) => {
          return value == findTypeOf(findTypeByChildren(item), true, false);
        });
      }
      // Accéder dynamiquement à la value de l'objet
      const itemValue = (item as any)[filter.key];
      /* filtre en function du type de value */
      if (typeof itemValue === "number") {
        return filter.value.includes(itemValue as never);
      }
      if (typeof itemValue === "string") {
        // Lowercase l'array puis vérifier la valeur
        const lowercaseArray = filter.value.map((value: any) =>
          value.toLowerCase()
        );
        return lowercaseArray.some((lowercaseItem: string) => {
          return itemValue.toLowerCase().includes(lowercaseItem);
        });
      }
      if (typeof itemValue === "boolean") {
        return filter.value.includes(itemValue as never);
      }
      if (typeof itemValue === "object") {
        // Vérifier si la valeur est dans le tableau
        return filter.value.some(
          (value: any) => itemValue !== null && itemValue.includes(value)
        );
      }

      return false;
    });
  });
}
