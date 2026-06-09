import type { ProductSpec } from "@/types/product";

type ProductSpecsProps = {
  specs: ProductSpec[];
};

export function ProductSpecs({ specs }: ProductSpecsProps) {
  return (
    <div className="grid gap-px overflow-hidden rounded-[12px] bg-cloud md:grid-cols-2">
      {specs.map((spec) => (
        <div className="bg-white p-5" key={spec.label}>
          <p className="text-sm text-pewter">{spec.label}</p>
          <p className="mt-1 text-sm font-medium text-carbon">{spec.value}</p>
        </div>
      ))}
    </div>
  );
}
