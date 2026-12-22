"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { CloseIcon } from "@/components/icons";

type SheetProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  side?: "right" | "left" | "top" | "bottom";
  className?: string;
  /** Extra content next to the title. */
  aside?: ReactNode;
};

const sides = {
  right: "inset-y-0 right-0 left-auto h-dvh w-full sm:w-[28rem] [--from:100%_0]",
  left: "inset-y-0 left-0 right-auto h-dvh w-full sm:w-[28rem] [--from:-100%_0]",
  top: "inset-x-0 top-0 bottom-auto w-full max-h-dvh [--from:0_-100%]",
  bottom: "inset-x-0 top-auto bottom-0 w-full max-h-[85dvh] [--from:0_100%]",
};

export function Sheet({ open, onClose, title, children, side = "right", className = "", aside }: SheetProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={(event) => event.target === ref.current && onClose()}
      data-lenis-prevent
      className={`sheet bg-studio ${sides[side]} ${className}`}
    >
      <div className="flex h-full max-h-[inherit] flex-col">
        <div className="flex h-16 shrink-0 items-center justify-between gap-4 px-5">
          <h2 className="text-lg font-semibold">
            {title}
            {aside}
          </h2>
          <button type="button" onClick={onClose} aria-label={`Close ${title.toLowerCase()}`} className="-mr-2 p-2">
            <CloseIcon />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
