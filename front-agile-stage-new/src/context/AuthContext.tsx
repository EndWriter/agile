"use client";

import { AuthContextType } from "@/interfaces/authContextInterface";
import roles from "../lib/role.json";
import users from "../lib/users.json";
import React, { createContext, ReactNode, useContext, useState } from "react";
import { Users } from "@/types/Users";

/**
 * Création d'un contexte d'authentification
 */
const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * Composant fournisseur du contexte d'authentification
 * @param param0
 * @returns 
 */
export const AuthProvider = ({ children }: { children: ReactNode }) => {
    /**
     * État local pour stocker l'utilisateur actuellement connecté
     */
    const [user, setUser] = useState<Users | null>(null);

    /**
     * Fonction pour connecter un utilisateur
     * @param userId
     */
    const login = (userId: number) => {

        /**
         * Recherche de l'utilisateur dans la liste des utilisateurs
         */
        const foundUser = users.find(u => u.id === userId);
        if (foundUser) {

            /**
             * Recherche du rôle de l'utilisateur trouvé
             */
            const userRole = roles.find(r => r.id === foundUser.roleId);
            if (userRole) {

                /**
                 * Création d'un nouvel objet utilisateur avec le rôle
                 */
                const newUser = {
                    ...foundUser,
                    role: userRole.abrege
                };

                /**
                 * Mise à jour de l'état avec l'utilisateur connecté
                 */
                setUser(newUser);
            }
        }
    };

    /**
     * Fonction pour déconnecter l'utilisateur
     */
    const logout = () => {
        /**
         * Réinitialisation de l'état utilisateur à null
         */
        setUser(null);
    };

    /**
     * Rendu du fournisseur de contexte avec l'utilisateur actuel et les fonctions de gestion
     */
    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

/**
 * Hook personnalisé pour utiliser le contexte d'authentification
 * @returns
 */
export const useAuth = () => {
    /**
     * Obtention du contexte d'authentification
     */
    const context = useContext(AuthContext);

    /**
     * Vérification que le hook est utilisé à l'intérieur d'un AuthProvider
     */
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }

    /**
     * Retourne le contexte d'authentification
     */
    return context;
};