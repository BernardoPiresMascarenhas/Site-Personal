import localFont from "next/font/local";

export const archivo = localFont({
  src: [
    { path: "../fonts/archivo-latin-standard-normal.woff2", style: "normal", weight: "100 900" },
  ],
  variable: "--font-archivo",
  display: "swap",
  preload: true,
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

export const interTight = localFont({
  src: [{ path: "../fonts/inter-tight-latin-wght-normal.woff2", style: "normal", weight: "100 900" }],
  variable: "--font-inter-tight",
  display: "swap",
  preload: true,
});
