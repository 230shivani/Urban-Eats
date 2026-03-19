import React, { useEffect, useState } from "react";
import useOnline from "../../hooks/useOnline";

const OnlineStatus: React.FC = () => {
  const isOnline = useOnline();
  const [visible, setVisible] = useState(false);
  const [wasOffline, setWasOffline] = useState(false);

  useEffect(() => {
    if (!isOnline) {
      setVisible(true);
      setWasOffline(true);
    } else if (wasOffline) {
      setVisible(true);
      const timer = setTimeout(() => setVisible(false), 3000);
      return () => clearTimeout(timer);
    } else {
      setVisible(false);
    }
  }, [isOnline, wasOffline]);

  if (!visible) return null;

  return (
      <div
      className={`fixed bottom-6 right-6 px-5 py-3 rounded-full text-white font-semibold shadow-2xl 
        backdrop-blur-sm transform transition-all duration-700 ease-in-out z-50
        ${isOnline ? "bg-green-500/90" : "bg-red-500/90"}
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}
      `}
    >
      {isOnline ? "You’re Online" : "You’re Offline"}
    </div>
  );
};

export default OnlineStatus;
