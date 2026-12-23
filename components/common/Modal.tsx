"use client";

import {
  type ReactNode,
  useEffect,
  useId,
  useRef,
} from "react";

import { X } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}

export default function Modal({
  isOpen,
  title,
  onClose,
  children,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    }

    if (!isOpen && dialog.open) {
      dialog.close();
    }

    if (!isOpen) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;

      if (dialog.open) {
        dialog.close();
      }
    };
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();

        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="
        m-auto
        max-h-[90vh]
        w-[92%]
        max-w-xl
        overflow-y-auto
        rounded-2xl
        border-0
        bg-background
        p-0
        text-foreground
        shadow-2xl
        backdrop:bg-black/40
        backdrop:backdrop-blur-sm
      "
    >
      <div
        className="animate-fade-up p-6 md:p-8"
      >
        {/* Modal Header */}

        <div className="mb-7 flex items-center justify-between gap-4">
          <h2
            id={titleId}
            className="font-heading text-3xl font-bold"
          >
            {title}
          </h2>

          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="
              flex h-10 w-10
              shrink-0
              items-center
              justify-center
              rounded-full
              transition-colors
              hover:bg-secondary
            "
          >
            <X size={24} />
          </button>
        </div>

        {/* Modal Content */}

        {children}
      </div>
    </dialog>
  );
}