"use client";

import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { AppointmentForm } from "./AppointmentForm";

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultConcern?: string;
}

export function AppointmentModal({ isOpen, onClose, defaultConcern }: AppointmentModalProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0 : 0.25, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A2038]/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="appointment-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: prefersReduced ? 0 : 0.3, ease: "easeInOut" }}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded border border-[#E2E9F0] bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-[#E2E9F0] bg-[#F5F8FB] px-6 py-4">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#0B7A7C] uppercase">
                  Consultation Request
                </p>
                <h2
                  id="appointment-modal-title"
                  className="font-heading text-xl font-semibold text-[#0E2A47]"
                >
                  Request an Orthopaedic Consultation
                </h2>
                <p className="mt-0.5 text-xs text-[#5A6B7B]">
                  KIMS College and Hospital, Bhubaneswar &bull; +91 8104484295 / +91 8093680756
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close appointment dialog"
                className="rounded p-1.5 text-[#5A6B7B] transition-colors hover:bg-[#E2E9F0]/60 hover:text-[#0E2A47]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6">
              <AppointmentForm key={defaultConcern} defaultConcern={defaultConcern} compact />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
