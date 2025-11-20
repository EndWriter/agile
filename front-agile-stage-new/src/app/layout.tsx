import type { Metadata } from "next";
import { Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import ToastComponent from "@/utils/ToastComponent";
import StoreProvider from "@/context/StoreProvider";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import AuthContext from "./dashboard/AuthContext";
import { Session } from "next-auth";

const source = Source_Sans_3({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Agile",
  description: "",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const session = await auth();

  return (
    <html lang="fr">
      <AuthContext session={session as Session}>
        <body className={source.className}>
          <ToastComponent />
          <StoreProvider>{children}</StoreProvider>
        </body>
      </AuthContext>
    </html>
  );
}
