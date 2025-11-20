import { useSearchParams } from "next/navigation";
import { Dispatch, SetStateAction } from "react";

export const handleFilterChangeHelper = (
  key: string,
  value: string | number,
  setFilterConfig: Dispatch<
    SetStateAction<{ key: string; value: string[] | number[] | boolean[] }[]>
  >
) => {
  setFilterConfig((prevFilterConfig) => {
    if (typeof value == "string" && value.includes(",")) {
      value = value.replace(",", "/");
    }
    if (typeof value == "string" && value == "pret") {
      value = "valide";
    }
    if (key === "search") {
      /* SPECIFIC CASES */
      /*SEARCH BAR */
      // si il s'agit d'un filtre de recherche on change la value par la nouvelle valeur
      let indexToModify = prevFilterConfig.findIndex(
        (filter) => filter.key == "search"
      );
      const newArray = [...prevFilterConfig];
      newArray[indexToModify !== -1 ? indexToModify : 0] = {
        key: "search",
        value: [value as any],
      };
      return [...newArray];
    }
    /* DURATION */
    if (key == "duration_min" && typeof value === "number") {
      let indexToModify = prevFilterConfig.findIndex(
        (filter) => filter.key == "duration"
      );
      // Si c'est la même valeur qu'avant supprime le filtre
      if (indexToModify == -1) {
        // Si il n'y a pas de filtre de durée, on crée un nouveau filtre
        prevFilterConfig.push({ key: "duration", value: [value] });
      } else {
        if (prevFilterConfig[indexToModify].value[0] == value) {
          prevFilterConfig.splice(indexToModify, 1);
        } else {
          prevFilterConfig[indexToModify].value[0] = value;
        }
      }
      return [...prevFilterConfig];
    }

    if (key == "duration_max" && typeof value === "number") {
      let indexToModify = prevFilterConfig.findIndex(
        (filter) => filter.key == "duration"
      );
      if (indexToModify != -1) {
        prevFilterConfig[indexToModify].value[1] = value;
      }
      return [...prevFilterConfig];
    }

    /* IS CUSTOM */
    if (key === "product" && typeof value === "string") {
      return handleFilterProduct(key, value, prevFilterConfig);
    }

    /* GLOBAL CASES */
    if (prevFilterConfig.find((filter) => filter.key === key)) {
      value = value.toString();
      // Si la clé est bonne, récupérer l'index du filtre concerné
      let indexFilterToModify: number = prevFilterConfig.findIndex(
        (filter) => filter.key === key
      );
      // Si il ne trouve pas le filtre, return
      if (indexFilterToModify == undefined) {
        return prevFilterConfig;
      }
      // Si la valeur existe déja, la retire du tableau
      if (
        prevFilterConfig[indexFilterToModify].value.includes(value as never)
      ) {
        // récupere l'index du filtre a enlever puis l'enleve du tableau et return le nouveau state
        const indexFilterToRemove = prevFilterConfig[
          indexFilterToModify
        ].value.indexOf(value as never);
        prevFilterConfig[indexFilterToModify].value.splice(
          indexFilterToRemove,
          1
        );
        let newFilter = prevFilterConfig[indexFilterToModify];
        const newArray = [...prevFilterConfig];
        // si la value length est égale à 0 enlevé la clé du tableau, sinon l'enlève du tableau
        if (newFilter.value.length === 0) {
          newArray.splice(indexFilterToModify, 1);
        } else {
          newArray[indexFilterToModify] = newFilter;
        }
        return [...newArray];
      } // Sinon l'ajoute au tableau
      else {
        const newArray = [...prevFilterConfig];
        newArray[indexFilterToModify].value.push(value as never);
        return [...newArray];
      }
    } else {
      // Si la clé est pas trouvée, en crée une nouvelle et l'ajouter
      const newArray = [...prevFilterConfig];
      newArray.push({ key: key, value: [value as any] });
      return [...newArray];
    }
  });
};

const handleFilterProduct = (
  key: string,
  value: string,
  prevFilterConfig: { key: string; value: string[] | number[] | boolean[] }[]
) => {
  let indexToModify = prevFilterConfig.findIndex(
    (filter) => filter.key == "is_custom"
  );

  const newArray = [...prevFilterConfig];

  if (value.toLowerCase() === "habilitation") {
    // Find if key already exist
    let indexToModify = prevFilterConfig.findIndex(
      (filter) => filter.key == "accreditation_month_duration"
    );
    // If not existing, create new element
    if (indexToModify == -1) {
      newArray.push({
        key: "accreditation_month_duration",
        value: [1],
      });
      // else remove element from the array
    } else {
      newArray.splice(indexToModify, 1);
      return newArray;
    }
  } else if (value.toLowerCase() === "sur mesure") {
    if (
      indexToModify !== -1 &&
      newArray[indexToModify].value.includes(true as never)
    ) {
      newArray.splice(indexToModify, 1);
      return newArray;
    }
    if (indexToModify !== -1) {
      newArray[indexToModify] = {
        key: "is_custom",
        value: [true],
      };
    } else {
      newArray.push({
        key: "is_custom",
        value: [true],
      });
    }
  } else {
    if (
      indexToModify !== -1 &&
      newArray[indexToModify].value.includes(false as never)
    ) {
      newArray.splice(indexToModify, 1);
      return newArray;
    }
    if (indexToModify !== -1) {
      newArray[indexToModify] = {
        key: "is_custom",
        value: [false],
      };
    } else {
      newArray.push({
        key: "is_custom",
        value: [false],
      });
    }
  }
  return [...newArray];
};
