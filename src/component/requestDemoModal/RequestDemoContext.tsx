"use client";

import * as React from "react";
import RequestDemoModal from "@/src/component/requestDemoModal/RequestDemoModal";
import TalkToExpertModal from "./TalkToExpertModal";

type RequestDemoContextValue = {
  isOpen: boolean;
  pageTitle?: string;
  formType: "demo" | "expert";
  open: (modeOrTitle?: string, pageTitle?: string) => void;
  close: () => void;
};

const RequestDemoContext = React.createContext<RequestDemoContextValue | undefined>(undefined);

export function RequestDemoProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [pageTitle, setPageTitle] = React.useState<string | undefined>(undefined);
  const [formType, setFormType] = React.useState<"demo" | "expert">("demo");

  const open = (modeOrTitle?: string, title?: string) => {
    // Backwards-compatible: if first arg explicitly 'expert' or 'demo', use as mode
    if (modeOrTitle === "expert" || modeOrTitle === "demo") {
      setFormType(modeOrTitle);
      setPageTitle(title);
    } else {
      // otherwise treat first arg as pageTitle and default to demo
      setFormType("demo");
      setPageTitle(modeOrTitle);
    }
    setIsOpen(true);
  };

  const close = () => {
    setIsOpen(false);
  };

  return (
    <RequestDemoContext.Provider value={{ isOpen, pageTitle, formType, open, close }}>
      {children}
      {formType === "demo" ? (
        <RequestDemoModal isOpen={isOpen} onClose={close} pageTitle={pageTitle} />
      ) : (
        <TalkToExpertModal isOpen={isOpen} onClose={close} pageTitle={pageTitle} />
      )}
    </RequestDemoContext.Provider>
  );
}

export function useRequestDemoContext() {
  const context = React.useContext(RequestDemoContext);
  if (!context) {
    throw new Error("useRequestDemoContext must be used within a RequestDemoProvider");
  }
  return context;
}
