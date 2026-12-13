"use client";

import { Role } from "@/types";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function VectorPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "loading") return;

    if (!session?.user) {
      const callback = `${window.location.pathname}${window.location.search}`;
      router.replace(`/login?callback=${encodeURIComponent(callback)}`);
      return;
    }

    const role = (session.user.activeRole as Role) ?? "venture";
    router.replace(`/dashboard/${role}`);
  }, [session, status, router]);

  return null;
}
