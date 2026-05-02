import { createContext, useContext, useState } from "react";
import { CALENDLY_URL, FOUNDER_EMAIL } from "@/lib/api";

const SiteContext = createContext({
  calendlyUrl: CALENDLY_URL,
  founderEmail: FOUNDER_EMAIL,
  leadOpen: false,
  setLeadOpen: () => {},
});

export function SiteProvider({ children }) {
  const [leadOpen, setLeadOpenState] = useState(false);

  // Every "Schedule a Discovery Call" CTA across the app calls setLeadOpen(true).
  // Route those clicks straight to Calendly in a new tab.
  const setLeadOpen = (v) => {
    if (v) {
      window.open(CALENDLY_URL, "_blank", "noopener,noreferrer");
      return;
    }
    setLeadOpenState(false);
  };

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
