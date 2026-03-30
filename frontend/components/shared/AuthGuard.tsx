"use client";

import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";

type AuthGuardProps = {
  children: ReactNode;
};

const PUBLIC_ROUTES = ["/login"];

export function AuthGuard({ children }: AuthGuardProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [ready, setReady] = useState(false);

  const isPublicRoute = useMemo(() => PUBLIC_ROUTES.includes(pathname), [pathname]);

  useEffect(() => {
    const token = window.localStorage.getItem("access_token");

    if (!token && !isPublicRoute) {
      router.replace("/login");
      setReady(true);
      return;
    }

    if (token && pathname === "/login") {
      router.replace("/");
      setReady(true);
      return;
    }

    setReady(true);
  }, [isPublicRoute, pathname, router]);

  if (!ready) {
    return <div className="min-h-screen bg-[#070B14]" />;
  }

  return <>{children}</>;
}
