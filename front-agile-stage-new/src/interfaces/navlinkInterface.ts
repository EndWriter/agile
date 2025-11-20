/**
 * Interface pour définir la structure des liens de navigation
 */
export interface NavLinkArray {
  title: string;

  links: NavLink[];
  disabled: boolean;
}
export interface NavLink {
  /**
   * Identifiant unique du lien
   */
  id: number;

  /**
   * URL vers laquelle le lien pointe
   */
  href: string;

  /**
   * Icône associée au lien
   */
  icon: React.ReactNode;

  /**
   * Texte descriptif du lien
   */
  text: string;

  /**
   * Nombre de notifications non lues (optionnel)
   */
  notification?: number;

  admin: boolean;

  onClick?: Function;
  disabled: boolean;
}
