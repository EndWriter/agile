"use client";

import { Session } from "next-auth";
import { SessionProvider } from "next-auth/react";

export interface AuthContextProps {
  children: React.ReactNode;
}

export default function AuthContext({ children, session }: {
    children: React.ReactNode;
    session: Session ;
  }) {
    
  return <SessionProvider session={session as any}>{children}</SessionProvider>;
}
