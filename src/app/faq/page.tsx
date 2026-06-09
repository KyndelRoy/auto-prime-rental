import { SectionHeader } from "@/components/common/SectionHeader";
import { faqs } from "@/data/faqs";

export default function FaqPage() {
  return (
    <section className="bg-white pb-20 pt-28">
      <div className="content-shell">
        <SectionHeader
          description="Rental requirements, reservations, car buying, financing, products, payments, and pickup questions."
          eyebrow="FAQ"
          title="Common questions"
        />
        <div className="mx-auto mt-14 max-w-3xl divide-y divide-cloud">
          {faqs.map((faq) => (
            <details className="py-6" key={faq.question}>
              <summary className="cursor-pointer font-medium text-carbon">
                {faq.question}
              </summary>
              <p className="mt-3 text-sm leading-6 text-graphite">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
