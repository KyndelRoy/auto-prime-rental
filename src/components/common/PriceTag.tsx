import { formatCurrency } from "@/lib/formatCurrency";
import { cn } from "@/lib/utils";

type PriceTagProps = {
  amount: number;
  suffix?: string;
  className?: string;
};

export function PriceTag({ amount, suffix, className }: PriceTagProps) {
  return (
    <p className={cn("font-display text-[22px] font-medium text-carbon", className)}>
      {formatCurrency(amount)}
      {suffix ? <span className="font-text text-sm font-normal text-pewter"> {suffix}</span> : null}
    </p>
  );
}
