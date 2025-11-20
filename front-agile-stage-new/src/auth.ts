import {
  GetServerSidePropsContext,
  NextApiRequest,
  NextApiResponse,
} from "next";
import { getServerSession } from "next-auth/next";
import { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        pole: { label: "Pole", type: "select" },
      },
      async authorize(credentials) {
        const res = await fetch(
          process.env.NEXT_API_DOMAIN + "api/auth/loginWithPassword",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              email: credentials?.email,
              password: credentials?.password,
              pole: credentials?.pole,
            }),
          }
        );
        const data = await res.json();
        if (res.ok) {
          return {
            id: data.id,
            firstName: data.first_name,
            lastName: data.last_name,
            email: data.email,
            phone: data.phone,
            role: data.role,
            token: data.access_token,
            pole: data.pole,
          };
        } else {
          return null;
        }
      },
    }),
  ],
  session: {
    strategy: "jwt", // Utilisation du JWT pour la gestion de la session
    maxAge: 200 * 60,
  },
  callbacks: {
    async session({ session, token }: { session: any; token: any }) {
      if (token !== undefined) {
        session.user = {
          id: token.id,
          firstName: token.firstName,
          lastName: token.lastName,
          email: token.email,
          phone: token.phone,
          role: token.role,
          token: token.jwt, // Store the token
          pole: token.pole,
        };
      }

      return session;
    },
    async jwt({
      trigger,
      token,
      user,
      session,
    }: {
      trigger?: any;
      token: any;
      user: any;
      session?: any;
    }) {
      if (trigger === "update" && session?.last_name) {
        token.lastName = session.last_name;
        token.firstName = session.first_name;
        token.email = session.email;
        token.phone = session.phone;
      }
      if (user !== undefined) {
        token.id = user.id;
        token.firstName = user.firstName;
        token.lastName = user.lastName;
        token.email = user.email;
        token.role = user.role;
        token.phone = user.phone;
        token.jwt = user.token; // Store the token
        token.pole = user.pole;
      }
      return token;
    },
  },
};

export async function auth(
  ...args:
    | [GetServerSidePropsContext["req"], GetServerSidePropsContext["res"]]
    | [NextApiRequest, NextApiResponse]
    | []
) {
  return await getServerSession(...args, authOptions as any); // this!
}
