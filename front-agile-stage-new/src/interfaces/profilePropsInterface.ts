import { ComponentPropsWithoutRef } from "react";

/**
 * Cette interface définit la structure des propriétés pour le composant "ProfilIcon",
 * qui est un composant SVG affichant les initiales d'un utilisateur.
 */

export interface ProfilIconProps extends ComponentPropsWithoutRef<"svg"> {
  initials: string;
  white: boolean;
  rounded:boolean;
}
