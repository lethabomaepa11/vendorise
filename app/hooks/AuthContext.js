"use client";

import { createContext, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const router = useRouter();
  const pathname = usePathname();
  const isAuthPath = pathname === "/login" || pathname === "/signup";
  const redirectTo = isLoggedIn && isAuthPath
    ? "/"
    : !isLoggedIn && pathname === "/profile"
      ? "/login"
      : null;

  useEffect(() => {
    if (redirectTo) router.replace(redirectTo);
  }, [redirectTo, router]);

  return (
    <AuthContext.Provider value={{ isLoggedIn, setIsLoggedIn }}>
      {redirectTo ? null : children}
    </AuthContext.Provider>
  );
}
