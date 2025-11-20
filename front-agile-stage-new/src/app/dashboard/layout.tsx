import { Session } from "next-auth";
import { auth } from "@/auth";
import AuthContext from "./AuthContext";

export default async function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // const session = await auth();
  // if (!session) {
  //   redirect("/");
  // }
  return (
     <>
      <div>
          {children}
      </div>
     </>
  );
}
