// The phone-size and full-size copies made by scripts/images.mjs; the browser picks the one that fits.
export const webp = (jpg: string, widths: number[]) => {
  const at = (w: number) => jpg.replace(".jpg", `-${w}.webp`);
  return { src: at(widths[widths.length - 1]), srcSet: widths.map((w) => `${at(w)} ${w}w`).join(", ") };
};
