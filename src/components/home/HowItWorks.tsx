import { CalendarCheck, CarFront, MessageSquareText } from "lucide-react";
import { SectionHeader } from "@/components/common/SectionHeader";

const steps = [
  {
    title: "Choose",
    description: "Browse rental cars, sale units, or products from structured mock inventory.",
    icon: CarFront
  },
  {
    title: "Inquire",
    description: "Send a focused form with the exact vehicle, product, schedule, or request.",
    icon: MessageSquareText
  },
  {
    title: "Confirm",
    description: "Receive a mock success message now, with backend confirmation planned later.",
    icon: CalendarCheck
  }
];

export function HowItWorks() {
  return (
    <section className="showroom-section bg-ash py-20">
      <div className="content-shell">
        <SectionHeader
          description="The current version keeps the customer path simple while leaving room for bookings, payments, and admin tracking."
          eyebrow="How it works"
          title="A direct path from browsing to inquiry"
        />
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <article className="text-center" key={step.title}>
                <div className="mx-auto flex size-12 items-center justify-center rounded-[4px] bg-white text-carbon">
                  <Icon size={24} strokeWidth={1.7} />
                </div>
                <h3 className="mt-5 font-display text-[17px] font-medium text-carbon">
                  {step.title}
                </h3>
                <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-graphite">
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
