"use client";

import { useState } from "react";
import { Button } from "@/components/common/Button";
import { submitProductInquiry } from "@/lib/api";
import type { ProductInquiry } from "@/types/inquiry";

type ProductInquiryFormProps = {
  selectedProduct: string;
};

function createInitialState(selectedProduct: string): ProductInquiry {
  return {
    fullName: "",
    email: "",
    phone: "",
    selectedProduct,
    quantity: "1",
    message: ""
  };
}

export function ProductInquiryForm({ selectedProduct }: ProductInquiryFormProps) {
  const [form, setForm] = useState<ProductInquiry>(() => createInitialState(selectedProduct));
  const [status, setStatus] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setStatus("");

    try {
      const response = await submitProductInquiry(form);
      setStatus(response.message);
      setForm(createInitialState(selectedProduct));
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Unable to submit product inquiry.");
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
          <span className="mb-2 block">Selected product</span>
          <input className="field" name="selectedProduct" readOnly value={form.selectedProduct} />
        </label>
      </div>
      <label className="text-sm text-pewter">
        <span className="mb-2 block">Quantity</span>
        <input className="field" min="1" name="quantity" onChange={updateField} required type="number" value={form.quantity} />
      </label>
      <label className="text-sm text-pewter">
        <span className="mb-2 block">Message</span>
        <textarea className="field min-h-32 resize-y" name="message" onChange={updateField} required value={form.message} />
      </label>
      <Button disabled={submitting} type="submit">
        {submitting ? "Sending..." : "Send Product Inquiry"}
      </Button>
      {status ? <p className="text-sm text-graphite">{status}</p> : null}
    </form>
  );
}
