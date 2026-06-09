import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "default" | "sm";

type ButtonVariantOptions = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

export function buttonVariants({
  variant = "primary",
  size = "default",
  className
}: ButtonVariantOptions = {}) {
  return cn(
    "inline-flex items-center justify-center rounded-[4px] text-sm font-medium transition-[background-color,border-color,color] duration-tesla ease-tesla focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-carbon disabled:pointer-events-none disabled:opacity-50",
    size === "default" && "min-h-10 min-w-[160px] px-5 py-2",
    size === "sm" && "min-h-8 px-4 py-1.5",
    variant === "primary" && "bg-electric text-white hover:bg-[#345cc4]",
    variant === "secondary" &&
      "border border-cloud bg-white text-graphite hover:border-silver",
    variant === "ghost" && "bg-transparent text-pewter hover:text-carbon",
    className
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & ButtonVariantOptions;

export function Button({
  className,
  variant,
  size,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      className={buttonVariants({ variant, size, className })}
      type={type}
      {...props}
    />
  );
}
