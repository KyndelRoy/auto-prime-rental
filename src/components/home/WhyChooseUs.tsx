import { ShieldCheck, Sparkles, Wrench } from "lucide-react";
import { SectionHeader } from "@/components/common/SectionHeader";
import { testimonials } from "@/data/testimonials";

const reasons = [
  {
    title: "One automotive hub",
    description: "Rentals, sale units, and maintenance products are organized in one clean showroom.",
    icon: Sparkles
  },
  {
    title: "Future-ready operations",
    description: "The structure is ready for booking, inventory, payments, auth, and admin workflows.",
    icon: Wrench
  },
  {
    title: "Clear customer paths",
    description: "Every page leads to a focused inquiry form without visual clutter or confusing steps.",
    icon: ShieldCheck
  }
];

export function WhyChooseUs() {
  return (
    <section className="showroom-section bg-white py-20">
      <div className="content-shell">
        <SectionHeader
          description="A quiet interface that puts vehicles, products, and customer decisions first."
          eyebrow="Why choose us"
          title="Premium without the noise"
        />
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <article key={reason.title}>
                <Icon className="text-carbon" size={28} strokeWidth={1.7} />
                <h3 className="mt-5 font-display text-[17px] font-medium text-carbon">
                  {reason.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-graphite">{reason.description}</p>
              </article>
            );
          })}
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure className="bg-ash p-6" key={testimonial.id}>
              <blockquote className="text-sm leading-6 text-graphite">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-5">
                <p className="text-sm font-medium text-carbon">{testimonial.name}</p>
                <p className="mt-1 text-sm text-pewter">{testimonial.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
