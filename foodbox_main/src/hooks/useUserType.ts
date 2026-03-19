import { useEffect, useState } from "react";
const useUserType = (): string | null => {
  const [userType, setUserType] = useState<string | null>(
    localStorage.getItem("userType")
  );

  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "userType") {
        setUserType(e.newValue);
      }
    };

    const handleCustomUpdate = () => {
      setUserType(localStorage.getItem("userType"));
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("userTypeUpdated", handleCustomUpdate);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("userTypeUpdated", handleCustomUpdate);
    };
  }, []);

  return userType;
};

export default useUserType;
