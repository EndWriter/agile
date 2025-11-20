import Sidebar from "@/components/(dashboard)/Sidebar/Sidebar";
import { getServerSession } from "next-auth/next";
import { SessionProvider } from "next-auth/react";
import { redirect } from "next/navigation";
import AuthContext from "../AuthContext";
import { Session } from "next-auth";
import { Suspense } from "react";
import { auth } from "@/auth";
import { Metadata, ResolvingMetadata } from "next";
// import { FiltersProvider } from "@/context/FiltersContentContext";

export async function generateMetadata(
  { params }: { params: { tab: string } },
  parent: ResolvingMetadata
) {
  const buttonType = (type: any) => {
    switch (type) {
      case "module":
        return "Modules";
      case "competence":
        return "Compétences";
      case "bloc":
        return "Blocs";
      case "certification":
        return "Certifications";
      case "produit":
        return "Produits";
      case "formation":
        return "Formations";
      case "programme":
        return "Programmes";
      case "fiche-commerciale":
        return "Fiches commerciales";
      case "fiche-contractuelle":
        return "Fiches contractuelles";
      case "publication":
        return "Publication";
      case "users":
        return "Utilisateurs";
      case "configuration":
        return "Configuration";
      case "configuration-commerciale":
        return "Configuration commerciale";
      case "devis":
        return "Devis";
      case "export":
        return "Export";
      case "news":
        return "News";
      default:
        return null;
    }
  };
  return {
    title: buttonType(params.tab),
    icons: {
      icon: "/favicon.ico",
    },
  };
}

export default async function DashboardTabLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // const session = await auth()
  // if (!session) {
  //   redirect("/");
  // }
  return (
    // <AuthContext session={session as Session}>
    <div className="bg-uimm-fond flex flex-row h-screen w-full">
      <Sidebar />
      <div className="w-full mt-12 xl:mt-0  xl:pl-16 h-full overflow-y-scroll ">
        {children}
      </div>
    </div>
    // </AuthContext>
  );
}
