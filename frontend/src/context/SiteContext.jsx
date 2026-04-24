import { createContext, useContext, useState } from "react";
import { CALENDLY_URL, FOUNDER_EMAIL } from "@/lib/api";

const SiteContext = createContext({
  calendlyUrl: CALENDLY_URL,
  founderEmail: FOUNDER_EMAIL,
  leadOpen: false,
  setLeadOpen: () => {},
});

export function SiteProvider({ children }) {
  const [leadOpen, setLeadOpen] = useState(false);

  return (
    <SiteContext.Provider
      value={{
        calendlyUrl: CALENDLY_URL,
        founderEmail: FOUNDER_EMAIL,
        leadOpen,
        setLeadOpen,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export const useSite = () => useContext(SiteContext);
