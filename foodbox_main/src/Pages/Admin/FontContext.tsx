import React, { createContext, useContext, useState, useEffect } from "react";

interface FontContextType {
  font: string;
  setFont: (font: string) => void;
}

const FontContext = createContext<FontContextType | undefined>(undefined);

export const FontProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [font, setFont] = useState<string>(() => {
    return localStorage.getItem("selectedFont") || "Arial, sans-serif";
  });

  useEffect(() => {
    document.body.style.fontFamily = font;
    localStorage.setItem("selectedFont", font);
  }, [font]);

  return (
    <FontContext.Provider value={{ font, setFont }}>
      {children}
    </FontContext.Provider>
  );
};

export const useFont = (): FontContextType => {
  const context = useContext(FontContext);
  if (!context) throw new Error("useFont must be used within FontProvider");
  return context;
};





