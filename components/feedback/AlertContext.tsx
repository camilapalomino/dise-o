import React, { createContext, useContext } from "react";
import type { Variant } from "../system/variants";

const AlertContext = createContext<{ variant?: Variant }>({});
export const useAlertContext = () => useContext(AlertContext);

export const AlertGroup: React.FC<{
  variant?: Variant;
  children?: React.ReactNode;
}> = ({ variant, children }) => {
  return (
    <AlertContext.Provider value={{ variant }}>
      {children}
    </AlertContext.Provider>
  );
};
