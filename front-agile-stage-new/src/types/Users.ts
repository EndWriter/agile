/**
 * Cette interface définit la structure des objets "Users",
 * qui représentent les utilisateurs avec leurs informations personnelles et leur rôle dans le système.
 */

export interface Users {
    id: number;
    prenom: string;
    nom: string;
    roleId: number | null;
    role?: string;
}