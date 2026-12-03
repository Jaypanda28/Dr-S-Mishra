"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Phone } from "lucide-react";

const CONCERNS = [
  "Hip Replacement",
  "Knee Replacement",
  "Revision Joint Replacement",
  "Complex Trauma",
  "Fracture Management",
  "Pelvi-Acetabular Surgery",
  "Avascular Necrosis (AVN)",
  "Foot & Ankle Disorders",
  "Prosthetic Joint Infection",
  "General Orthopaedic Consultation",
];

interface AppointmentFormProps {
  defaultConcern?: string;
  onSuccess?: () => void;
  compact?: boolean;
}

interface FormErrors {
  name?: string;
  mobile?: string;
  email?: string;
  preferredDate?: string;
  concern?: string;
}

export function AppointmentForm({
  defaultConcern = "",
  onSuccess,
  compact = false,
}: AppointmentFormProps) {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("KIMS College and Hospital, Bhubaneswar");
  const [preferredDate, setPreferredDate] = useState("");
  const [concern, setConcern] = useState(defaultConcern || CONCERNS[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = "Please enter the patient's full name.";
    }
    const digits = mobile.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13) {
      next.mobile = "Please enter a valid 10-digit mobile number.";
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!preferredDate) {
      next.preferredDate = "Please select a preferred consultation date.";
    }
    if (!concern) {
      next.concern = "Please choose a medical concern.";
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
    onSuccess?.();
  };

  if (submitted) {
    return (
      <div className="rounded border border-[#C7E0E0] bg-[#E8F3F3] p-6 text-[#1B2B3A]">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#0B7A7C]" />
          <div className="space-y-2">
            <h3 className="font-heading text-lg font-semibold text-[#0E2A47]">
              Appointment Request Received
            </h3>
            <p className="text-sm leading-relaxed text-[#1B2B3A]">
              Thank you, <span className="font-medium">{name}</span>. Your consultation inquiry for{" "}
              <span className="font-medium">{concern}</span> ({location}, preferred date{" "}
              <span className="font-medium">{preferredDate}</span>) has been recorded.
            </p>
            <p className="text-sm leading-relaxed text-[#5A6B7B]">
              Please note: submitting this form sends an appointment request only and does not
              confirm a scheduled slot. Dr. Shaswat Mishra&apos;s team will contact you to confirm
              outpatient consultation availability. For urgent inquiries, please call{" "}
              <a href="tel:+918104484295" className="font-medium text-[#0B7A7C] underline">
                +91 8104484295
              </a>{" "}
              or{" "}
              <a href="tel:+918093680756" className="font-medium text-[#0B7A7C] underline">
                +91 8093680756
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setName("");
                setMobile("");
                setEmail("");
                setPreferredDate("");
                setMessage("");
              }}
              className="mt-2 inline-flex items-center text-sm font-medium text-[#0B7A7C] hover:underline"
            >
              Submit another inquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={compact ? "space-y-4" : "space-y-5"}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="appt-name" className="mb-1.5 block text-sm font-medium text-[#1B2B3A]">
            Patient Name <span className="text-[#0B7A7C]">*</span>
          </label>
          <input
            id="appt-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="w-full rounded border border-[#E2E9F0] bg-white px-3.5 py-2.5 text-sm text-[#1B2B3A] outline-none transition-colors focus:border-[#0B7A7C]"
          />
          {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="appt-mobile" className="mb-1.5 block text-sm font-medium text-[#1B2B3A]">
            Mobile Number <span className="text-[#0B7A7C]">*</span>
          </label>
          <input
            id="appt-mobile"
            type="tel"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="+91 XXXXX XXXXX"
            className="w-full rounded border border-[#E2E9F0] bg-white px-3.5 py-2.5 text-sm text-[#1B2B3A] outline-none transition-colors focus:border-[#0B7A7C]"
          />
          {errors.mobile && <p className="mt-1 text-xs text-red-700">{errors.mobile}</p>}
        </div>

        <div>
          <label htmlFor="appt-email" className="mb-1.5 block text-sm font-medium text-[#1B2B3A]">
            Email Address
          </label>
          <input
            id="appt-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="patient@example.com"
            className="w-full rounded border border-[#E2E9F0] bg-white px-3.5 py-2.5 text-sm text-[#1B2B3A] outline-none transition-colors focus:border-[#0B7A7C]"
          />
          {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="appt-location" className="mb-1.5 block text-sm font-medium text-[#1B2B3A]">
            Consultation Location
          </label>
          <select
            id="appt-location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full rounded border border-[#E2E9F0] bg-white px-3.5 py-2.5 text-sm text-[#1B2B3A] outline-none transition-colors focus:border-[#0B7A7C]"
          >
            <option value="KIMS College and Hospital, Bhubaneswar">
              KIMS College and Hospital, Bhubaneswar
            </option>
            <option value="Telephonic / Opinion Inquiry">Telephonic / Opinion Inquiry</option>
          </select>
        </div>

        <div>
          <label htmlFor="appt-date" className="mb-1.5 block text-sm font-medium text-[#1B2B3A]">
            Preferred Date <span className="text-[#0B7A7C]">*</span>
          </label>
          <input
            id="appt-date"
            type="date"
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="w-full rounded border border-[#E2E9F0] bg-white px-3.5 py-2.5 text-sm text-[#1B2B3A] outline-none transition-colors focus:border-[#0B7A7C]"
          />
          {errors.preferredDate && (
            <p className="mt-1 text-xs text-red-700">{errors.preferredDate}</p>
          )}
        </div>

        <div>
          <label htmlFor="appt-concern" className="mb-1.5 block text-sm font-medium text-[#1B2B3A]">
            Medical Concern <span className="text-[#0B7A7C]">*</span>
          </label>
          <select
            id="appt-concern"
            value={concern}
            onChange={(e) => setConcern(e.target.value)}
            className="w-full rounded border border-[#E2E9F0] bg-white px-3.5 py-2.5 text-sm text-[#1B2B3A] outline-none transition-colors focus:border-[#0B7A7C]"
          >
            {CONCERNS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          {errors.concern && <p className="mt-1 text-xs text-red-700">{errors.concern}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="appt-message" className="mb-1.5 block text-sm font-medium text-[#1B2B3A]">
          Clinical Summary / Message
        </label>
        <textarea
          id="appt-message"
          rows={compact ? 3 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Briefly describe symptoms, duration, or prior investigations (avoid sharing sensitive documents here)."
          className="w-full rounded border border-[#E2E9F0] bg-white px-3.5 py-2.5 text-sm text-[#1B2B3A] outline-none transition-colors focus:border-[#0B7A7C]"
        />
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-1.5 text-xs text-[#5A6B7B]">
          <Phone className="h-3.5 w-3.5 text-[#0B7A7C]" />
          Direct phone desk: +91 8104484295
        </p>
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded bg-[#0B7A7C] px-6 py-2.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#096466]"
        >
          Submit Appointment Request
        </button>
      </div>
    </form>
  );
}
