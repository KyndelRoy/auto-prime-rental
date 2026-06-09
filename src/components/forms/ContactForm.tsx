"use client";

import { useState } from "react";
import { Button } from "@/components/common/Button";
import { submitContactInquiry } from "@/lib/api";
import type { ContactInquiry } from "@/types/inquiry";

const initialState: ContactInquiry = {
  fullName: "",
  email: "",
  phone: "",
  inquiryType: "General Inquiry",
  message: ""
};

export function ContactForm() {
  const [form, setForm] = useState<ContactInquiry>(initialState);
  const [status, setStatus] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setStatus("");

    try {
      const response = await submitContactInquiry(form);
      setStatus(response.message);
      setForm(initialState);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Unable to submit inquiry.");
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
      <label className="text-sm text-pewter">
        <span className="mb-2 block">Full name</span>
        <input
          className="field"
          name="fullName"
          onChange={updateField}
          placeholder="Juan Dela Cruz"
          required
          value={form.fullName}
        />
      </label>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-sm text-pewter">
          <span className="mb-2 block">Email</span>
          <input
            className="field"
            name="email"
            onChange={updateField}
            placeholder="you@example.com"
            required
            type="email"
            value={form.email}
          />
        </label>
        <label className="text-sm text-pewter">
          <span className="mb-2 block">Phone number</span>
          <input
            className="field"
            name="phone"
            onChange={updateField}
            placeholder="+63 900 000 0000"
            required
            value={form.phone}
          />
        </label>
      </div>
      <label className="text-sm text-pewter">
        <span className="mb-2 block">Inquiry type</span>
        <select
          className="field"
          name="inquiryType"
          onChange={updateField}
          value={form.inquiryType}
        >
          <option>Car Rental</option>
          <option>Car Purchase</option>
          <option>Product Inquiry</option>
          <option>General Inquiry</option>
        </select>
      </label>
      <label className="text-sm text-pewter">
        <span className="mb-2 block">Message</span>
        <textarea
          className="field min-h-32 resize-y"
          name="message"
          onChange={updateField}
          placeholder="Tell us what you need."
          required
          value={form.message}
        />
      </label>
      <Button disabled={submitting} type="submit">
        {submitting ? "Sending..." : "Send Inquiry"}
      </Button>
      {status ? <p className="text-sm text-graphite">{status}</p> : null}
    </form>
  );
}
