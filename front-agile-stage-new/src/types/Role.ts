/**
 * Cette interface définit la structure des objets "Role",
 * qui représentent les rôles des utilisateurs avec leurs identifiants et noms abrégés.
 */

export interface Role {
    id: number;
    nom: string;
    abrege: string;
}