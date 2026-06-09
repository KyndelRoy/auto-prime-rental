import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  className
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mx-auto max-w-3xl",
        align === "center" ? "text-center" : "text-left",
        className
      )}
    >
      {eyebrow ? <p className="text-sm text-pewter">{eyebrow}</p> : null}
      <h2 className="mt-2 font-display text-[28px] font-medium leading-tight text-carbon md:text-[40px]">
        {title}
      </h2>
      {description ? (
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-graphite md:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}
