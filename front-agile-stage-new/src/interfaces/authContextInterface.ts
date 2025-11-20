import { Users } from "@/types/Users";

/**
 * Cette interface définit la structure du contexte d'authentification,
 * permettant de gérer l'utilisateur actuellement connecté et les actions d'authentification.
 */
export interface AuthContextType {
    /**
     * Utilisateur actuellement connecté, ou null si aucun utilisateur n'est connecté.
     */
    user: Users | null;

    /**
     * Fonction pour connecter un utilisateur.
     * Elle prend en paramètre l'identifiant de l'utilisateur et ne retourne rien.
     * @param id 
     * @returns 
     */
    login: (id: number) => void;

    /**
     * Fonction pour déconnecter l'utilisateur actuellement connecté.
     * @returns 
     */
    logout: () => void;
}