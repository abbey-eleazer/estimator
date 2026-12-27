import { LOGO_MAX_SIDE_PX } from "./companyProfile";

const IMAGE_TYPE_PREFIX = "image/";

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("That file could not be read."));
    reader.readAsDataURL(file);
  });
}

function loadImage(source: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("That file is not an image."));
    image.src = source;
  });
}

/**
 * Reads a picked image, shrinks it to at most 512 px on its longest side
 * and returns it as a data URL (WebP when the browser can encode it,
 * otherwise PNG). Throws with a user-facing message on bad files.
 */
export async function prepareLogoDataUrl(file: File): Promise<string> {
  if (!file.type.startsWith(IMAGE_TYPE_PREFIX)) {
    throw new Error("That file is not an image.");
  }

  const image = await loadImage(await readFileAsDataUrl(file));
  const longestSide = Math.max(image.naturalWidth, image.naturalHeight);
  if (!longestSide) {
    throw new Error("That image has no size.");
  }

  const scale = Math.min(1, LOGO_MAX_SIDE_PX / longestSide);
  const width = Math.max(1, Math.round(image.naturalWidth * scale));
  const height = Math.max(1, Math.round(image.naturalHeight * scale));

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("This browser could not prepare the logo.");
  }
  context.drawImage(image, 0, 0, width, height);

  const webp = canvas.toDataURL("image/webp", 0.9);
  return webp.startsWith("data:image/webp")
    ? webp
    : canvas.toDataURL("image/png");
}
