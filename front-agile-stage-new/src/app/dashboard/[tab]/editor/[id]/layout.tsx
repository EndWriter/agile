import { authOptions } from "@/auth";
import { fetchItem } from "@/components/(dashboard)/TableBody/FetchItem";
import { ResolvingMetadata } from "next";
import { getServerSession, User } from "next-auth";
import { useSession } from "next-auth/react";

export async function generateMetadata(
  { params }: { params: { tab: string; id: string } },
  parent: ResolvingMetadata
) {
  const session = await getServerSession(authOptions);
  const user = session?.user;
  const item = await fetchItem(
    Number.parseInt(params.id),
    params.tab,
    user as User
  );
  if (item !== undefined && item !== null) {
    return {
      title: item.title.charAt(0).toUpperCase() + item.title.slice(1),
    };
  } else {
    return {
      title: "Agile",
    };
  }
}

export default async function DashboardTabEditorLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
