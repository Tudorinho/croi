import Link from "next/link";
import type { ComponentProps } from "react";

const base =
  "group/button relative inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-full px-7 font-semibold transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-45";

const variants = {
  solid: "bg-oxblood text-white hover:bg-chalk hover:text-oxblood disabled:hover:bg-oxblood disabled:hover:text-white",
  chalk: "bg-chalk text-oxblood hover:bg-white",
  outline: "border border-oxblood/30 hover:border-oxblood hover:bg-oxblood hover:text-white",
};

type Variant = { variant?: keyof typeof variants };

export function Button({ variant = "solid", className = "", ...props }: ComponentProps<"button"> & Variant) {
  return <button type="button" className={`${base} ${variants[variant]} ${className}`} {...props} />;
}

export function ButtonLink({ variant = "solid", className = "", ...props }: ComponentProps<typeof Link> & Variant) {
  return <Link className={`${base} ${variants[variant]} ${className}`} {...props} />;
}
