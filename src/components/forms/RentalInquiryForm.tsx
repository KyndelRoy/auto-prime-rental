"use client";

import { useState } from "react";
import { Button } from "@/components/common/Button";
import { submitRentalInquiry } from "@/lib/api";
import type { RentalInquiry } from "@/types/inquiry";

type RentalInquiryFormProps = {
  selectedVehicle: string;
};

function createInitialState(selectedVehicle: string): RentalInquiry {
  return {
    fullName: "",
    email: "",
    phone: "",
    selectedVehicle,
    pickupDate: "",
    returnDate: "",
    pickupLocation: "",
    rentalType: "Self-drive",
    message: ""
  };
}

export function RentalInquiryForm({ selectedVehicle }: RentalInquiryFormProps) {
  const [form, setForm] = useState<RentalInquiry>(() => createInitialState(selectedVehicle));
  const [status, setStatus] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setStatus("");

    try {
      const response = await submitRentalInquiry(form);
      setStatus(response.message);
      setForm(createInitialState(selectedVehicle));
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Unable to submit rental inquiry.");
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
          <span className="mb-2 block">Pickup date</span>
          <input className="field" name="pickupDate" onChange={updateField} required type="date" value={form.pickupDate} />
        </label>
        <label className="text-sm text-pewter">
          <span className="mb-2 block">Return date</span>
          <input className="field" name="returnDate" onChange={updateField} required type="date" value={form.returnDate} />
        </label>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-sm text-pewter">
          <span className="mb-2 block">Pickup location</span>
          <input className="field" name="pickupLocation" onChange={updateField} required value={form.pickupLocation} />
        </label>
        <label className="text-sm text-pewter">
          <span className="mb-2 block">Rental type</span>
          <select className="field" name="rentalType" onChange={updateField} value={form.rentalType}>
            <option>Self-drive</option>
            <option>With driver</option>
          </select>
        </label>
      </div>
      <label className="text-sm text-pewter">
        <span className="mb-2 block">Message</span>
        <textarea className="field min-h-32 resize-y" name="message" onChange={updateField} required value={form.message} />
      </label>
      <Button disabled={submitting} type="submit">
        {submitting ? "Sending..." : "Send Rental Inquiry"}
      </Button>
      {status ? <p className="text-sm text-graphite">{status}</p> : null}
    </form>
  );
}
