"use client";

import TableHeader from "@/components/(dashboard)/TableHeader/TableHeader";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { toast } from "react-toastify";
import { useSession } from "next-auth/react";
import { ResolvingMetadata } from "next";

const Dashboard = ({ params }: { params: { tab: string } }) => {
  const { tab } = params;
  const router = useRouter();
  const { data, status } = useSession();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (status !== "authenticated") {
      router.push("/");
    }
    if (searchParams.get("success") !== undefined) {
      toast.success(searchParams.get("success"));
    } else if (searchParams.get("error") !== undefined) {
      toast.error(searchParams.get("error"));
    }
  }, [status, router]);

  return <TableHeader activeTab={tab} mode="default" />;
};

export default Dashboard;
