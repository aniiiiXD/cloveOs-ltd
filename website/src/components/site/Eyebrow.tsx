import type { ReactNode } from "react";
import s from "./site.module.css";

export default function Eyebrow({ children, square = false }: { children: ReactNode; square?: boolean }) {
  return <p className={`${s.eyebrow} ${square ? s.eyebrowSq : ""}`}>| · {children} · |</p>;
}
