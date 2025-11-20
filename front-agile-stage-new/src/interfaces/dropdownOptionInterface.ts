import React from "react";

/**
 * Cette interface définit la structure des options avec icône pour un menu déroulant,
 * chaque option inclut un identifiant unique, un nom, et une icône facultative.
 */
export interface DropdownOptionIcon {
  id: number;
  nom: string | null;
  abrege?: string;
  icon?: React.ReactElement | null;
}
