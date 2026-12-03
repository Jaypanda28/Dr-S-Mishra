"use client";

import type { ReactNode } from "react";
import { useAppointmentModal } from "./AppointmentContext";

interface BookAppointmentButtonProps {
  concern?: string;
  className?: string;
  children?: ReactNode;
}

export function BookAppointmentButton({
  concern = "",
  className = "inline-flex items-center justify-center rounded bg-[#0B7A7C] px-6 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#096466]",
  children = "Book an Appointment",
}: BookAppointmentButtonProps) {
  const { openAppointmentModal } = useAppointmentModal();

  return (
    <button type="button" onClick={() => openAppointmentModal(concern)} className={className}>
      {children}
    </button>
  );
}
