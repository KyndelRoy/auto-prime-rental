"use client";

import { useState } from "react";
import { Button } from "@/components/common/Button";
import { submitSalesInquiry } from "@/lib/api";
import type { SalesInquiry } from "@/types/inquiry";

type SalesInquiryFormProps = {
  selectedVehicle: string;
};

function createInitialState(selectedVehicle: string): SalesInquiry {
  return {
    fullName: "",
    email: "",
    phone: "",
    selectedVehicle,
    preferredPayment: "Not sure",
    preferredViewingDate: "",
    message: ""
  };
}

export function SalesInquiryForm({ selectedVehicle }: SalesInquiryFormProps) {
  const [form, setForm] = useState<SalesInquiry>(() => createInitialState(selectedVehicle));
  const [status, setStatus] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setStatus("");

    try {
      const response = await submitSalesInquiry(form);
      setStatus(response.message);
      setForm(createInitialState(selectedVehicle));
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Unable to submit sales inquiry.");
    } finally {
      setSubmitting(false);
    }
  }

  function updateField(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  return (
    <form className="grid gap-4" onSubmit={onSubmit}>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-sm text-pewter">
          <span className="mb-2 block">Full name</span>
          <input className="field" name="fullName" onChange={updateField} required value={form.fullName} />
        </label>
        <label className="text-sm text-pewter">
          <span className="mb-2 block">Email</span>
          <input className="field" name="email" onChange={updateField} required type="email" value={form.email} />
        </label>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-sm text-pewter">
          <span className="mb-2 block">Phone number</span>
          <input className="field" name="phone" onChange={updateField} required value={form.phone} />
        </label>
        <label className="text-sm text-pewter">
          <span className="mb-2 block">Selected vehicle</span>
          <input className="field" name="selectedVehicle" readOnly value={form.selectedVehicle} />
        </label>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-sm text-pewter">
          <span className="mb-2 block">Preferred payment</span>
          <select className="field" name="preferredPayment" onChange={updateField} value={form.preferredPayment}>
            <option>Cash</option>
            <option>Financing</option>
            <option>Not sure</option>
          </select>
        </label>
        <label className="text-sm text-pewter">
          <span className="mb-2 block">Preferred viewing date</span>
          <input className="field" name="preferredViewingDate" onChange={updateField} required type="date" value={form.preferredViewingDate} />
        </label>
      </div>
      <label className="text-sm text-pewter">
        <span className="mb-2 block">Message</span>
        <textarea className="field min-h-32 resize-y" name="message" onChange={updateField} required value={form.message} />
      </label>
      <Button disabled={submitting} type="submit">
        {submitting ? "Sending..." : "Send Sales Inquiry"}
      </Button>
      {status ? <p className="text-sm text-graphite">{status}</p> : null}
    </form>
  );
}
