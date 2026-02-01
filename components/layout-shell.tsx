"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const minimalRoutes = new Set(["/aduan", "/check-progress"]);

export function LayoutShell({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const useMinimalLayout = minimalRoutes.has(pathname);

    return (
        <>
            {!useMinimalLayout && <Navbar />}
            <main>{children}</main>
            {!useMinimalLayout && <Footer />}
        </>
    );
}
