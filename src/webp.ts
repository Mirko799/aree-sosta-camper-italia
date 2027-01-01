import { readFile } from "node:fs/promises";
import { imageMetadata } from "astro/assets/utils";

export async function webp(src: string) {
  if (!/^\/(?:[\w-]+\/)*[\w-]+\.webp$/.test(src)) return;
  try {
    const { width, height, format } = await imageMetadata(
      await readFile("public" + src),
      src,
    );
    if (format === "webp" && width && height) return { src, width, height };
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT")
      console.warn("WebP non leggibile", src, error);
  }
}

export const defaultImage = webp("/images/og-default.webp");

export async function coverImage(src: string, alt: string) {
  const image = await webp(src);
  return image && { ...image, alt };
}

export type Cover = Awaited<ReturnType<typeof coverImage>>;
