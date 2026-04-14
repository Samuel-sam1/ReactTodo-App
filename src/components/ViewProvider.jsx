import { createContext, useContext, useEffect, useState } from "react";

const ViewContext = createContext();

export function ViewProvider({ children }) {
  const [view, setView] = useState(() => {
    const storedView = localStorage.getItem("view");
    return storedView || "list";
  });

  useEffect(() => {
    localStorage.setItem("view", view);
  }, [view]);

  const toggleView = () => {
    setView(prevView => (prevView === "list" ? "block" : "list"));
  };

  return (
    <ViewContext.Provider value={{ view, toggleView }}>
      {children}
    </ViewContext.Provider>
  );
}

export const useView = () => {
  const context = useContext(ViewContext);
  if (context === undefined) {
    throw new Error("useView must be used within a ViewProvider");
  }
  return context;
};
