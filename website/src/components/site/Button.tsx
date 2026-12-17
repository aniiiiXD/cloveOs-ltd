import Link from "next/link";
import type { ReactNode } from "react";
import s from "./site.module.css";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "text";
  external?: boolean;
  className?: string;
};

export default function Button({ href, children, variant = "primary", external, className = "" }: Props) {
  const cls = `${variant === "primary" ? s.btnPrimary : variant === "secondary" ? s.btnSecondary : s.btnText} ${className}`;
  if (external || href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
