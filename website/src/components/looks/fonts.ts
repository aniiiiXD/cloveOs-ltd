import { Fraunces, Geist_Mono, Instrument_Sans, Instrument_Serif } from "next/font/google";

// Loaded for the ?look= variants only; variables are applied on the look wrapper.
export const sans = Instrument_Sans({ subsets: ["latin"], variable: "--look-sans", display: "swap" });
export const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--look-serif", display: "swap" });
export const mono = Geist_Mono({ subsets: ["latin"], variable: "--look-mono", display: "swap" });
export const display = Fraunces({ subsets: ["latin"], variable: "--look-display", display: "swap" });
