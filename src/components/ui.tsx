"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import type { Product } from "@/data/catalog";
export function Photo({
  src,
  alt,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={`photo ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={priority ? "100vw" : "(max-width: 700px) 90vw, 50vw"}
        priority={priority}
      />
    </div>
  );
}
export function ProductPhoto({ product }: { product: Product }) {
  return (
    <Photo
      src={product.image}
      alt={product.name}
      className={`product-photo ${product.crop || ""}`}
    />
  );
}
export function Modal({
  title,
  children,
  onClose,
  wide = false,
  drawer = false,
}: {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
  wide?: boolean;
  drawer?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const d = ref.current;
    const previous = document.activeElement as HTMLElement;
    d?.showModal();
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      d?.close();
      document.body.style.overflow = original;
      previous?.focus();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className={`modal ${wide ? "wide" : ""} ${drawer ? "drawer" : ""}`}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      aria-label={title}
      data-lenis-prevent
    >
      <motion.div
        initial={reduced ? false : { opacity: 0, y: drawer ? 0 : 24, x: drawer ? 80 : 0 }}
        animate={{ opacity: 1, y: 0, x: 0 }}
        className="modal-inner"
      >
        <div className="modal-head">
          <h2>{title}</h2>
          <button className="icon" onClick={onClose} aria-label="Close dialog">
            <X />
          </button>
        </div>
        {children}
      </motion.div>
    </dialog>
  );
}
