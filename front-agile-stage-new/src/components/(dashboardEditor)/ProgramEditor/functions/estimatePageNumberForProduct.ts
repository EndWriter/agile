import { ProductDataInterface } from "@/interfaces/dataInterface";

export function estimatePageNumberForProduct(children: any, type: string) {
  let productPages = 0;
  if (type.toLowerCase() === "CERTIFICATION") {
    productPages += 2;

    let blocs = children.blocs;

    blocs.forEach((block: any) => {
      block.competences.forEach((skill: any) => {
        productPages += skill.modules.length;
      });
    });
  } else if (type.toLowerCase() === "BLOCK") {
    productPages += 1;

    let competences = children.competences;
    competences.forEach((skill: any) => {
      productPages += skill.modules.length;
    });
  } else if (type.toLowerCase() === "SKILL") {
    productPages += 1;
    productPages += children.modules.length;
  } else if (type.toLowerCase() === "MODULE") {
    productPages += 1;
  }

  return productPages;
}
