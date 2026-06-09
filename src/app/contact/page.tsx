import Link from "next/link";
import { ContactForm } from "@/components/forms/ContactForm";
import { SectionHeader } from "@/components/common/SectionHeader";
import { branches } from "@/data/branches";
import { site } from "@/lib/constants";

export default function ContactPage() {
  return (
    <section className="bg-white pb-20 pt-28">
      <div className="content-shell">
        <SectionHeader
          description="Send a rental, purchase, product, or general inquiry. The current version returns a mock success message."
          eyebrow="Contact"
          title="Tell us what you need"
        />
        <div className="mt-14 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <ContactForm />
          <aside className="grid gap-8">
            <div>
              <h2 className="font-display text-[17px] font-medium text-carbon">
                Contact details
              </h2>
              <div className="mt-4 grid gap-2 text-sm text-graphite">
                <p>{site.phone}</p>
                <p>{site.email}</p>
                <p>Business hours: Mon-Sat, 9:00 AM-7:00 PM</p>
                <Link className="text-pewter hover:text-carbon" href={site.facebook}>
                  Facebook placeholder
                </Link>
                <Link className="text-pewter hover:text-carbon" href={site.instagram}>
                  Instagram placeholder
                </Link>
              </div>
            </div>
            <div className="flex min-h-56 items-center justify-center bg-ash text-center text-sm text-pewter">
              Google Map placeholder
            </div>
            <div className="grid gap-4">
              {branches.map((branch) => (
                <article className="border-t border-cloud pt-4" key={branch.id}>
                  <h3 className="font-display text-[17px] font-medium text-carbon">
                    {branch.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-graphite">{branch.address}</p>
                </article>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
