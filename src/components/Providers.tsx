// components/Providers.tsx
'use client'
import NavBar from "./navBar";
import { SessionProvider } from "next-auth/react";

export default function Providers({ children }: { children: React.ReactNode }) {
  return <SessionProvider>  <div className="w-full  p-5">
             <div className="w-full p-5 md:p-10">
          <NavBar/>
           {children}
        </div>
            </div></SessionProvider>;
}
