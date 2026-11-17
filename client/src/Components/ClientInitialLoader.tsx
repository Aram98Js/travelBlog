
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import Loading from "./Loading";



interface ClientInitialLoaderProps {
  children: ReactNode;
}

const ClientInitialLoader = ({
  children
}: ClientInitialLoaderProps) => {
  const [isLoading, setIsLoading] = useState(() => {
    return sessionStorage.getItem("clientLoaded") !== "true";
  });

  useEffect(() => {
    if (!isLoading) return;

    // Առաջին մուտքի Loading անիմացիա
    const timer = window.setTimeout(() => {
      sessionStorage.setItem("clientLoaded", "true");
      setIsLoading(false);
    }, 1800);

    return () => window.clearTimeout(timer);
  }, [isLoading]);

  if (isLoading) {
    return <Loading />;
  }

  return <>{children}</>;
};

export default ClientInitialLoader;
