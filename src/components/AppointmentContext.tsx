"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { AppointmentModal } from "./AppointmentModal";

interface AppointmentContextValue {
  openAppointmentModal: (concern?: string) => void;
  closeAppointmentModal: () => void;
}

const AppointmentContext = createContext<AppointmentContextValue>({
  openAppointmentModal: () => {},
  closeAppointmentModal: () => {},
});

export function useAppointmentModal() {
  return useContext(AppointmentContext);
}

export function AppProviders({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [defaultConcern, setDefaultConcern] = useState("");

  const openAppointmentModal = useCallback((concern = "") => {
    setDefaultConcern(concern);
    setIsOpen(true);
  }, []);

  const closeAppointmentModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <AppointmentContext.Provider value={{ openAppointmentModal, closeAppointmentModal }}>
        {children}
        <AppointmentModal
          isOpen={isOpen}
          onClose={closeAppointmentModal}
          defaultConcern={defaultConcern}
        />
      </AppointmentContext.Provider>
    </MotionConfig>
  );
}
