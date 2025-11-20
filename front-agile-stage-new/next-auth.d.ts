import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: User & DefaultSession["user"];
  }
  interface User {
    id: string;
    firstName: string;
    lastName: string;
    phone: string;
    role: {
      CONTENT: string;
      PRODUCT: string;
      OFFER: string;
      COMMERCIAL: string;
      DEVIS: string;
      EXPORT: string;
      ADMIN: string;
    };
    token: string;
    pole: string;
  }
  interface JWT {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    token: string;
    pole: string;
  }
}
