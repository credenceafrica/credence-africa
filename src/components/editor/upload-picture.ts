import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { storage } from "@/firebase";

const MAX_WIDTH = 1600;
const MAX_BYTES = 5 * 1024 * 1024;

/** Stores a picture beside the featured images, shrunk first so a photo straight off a phone doesn't weigh the page down. */
export async function uploadPicture(file: File) {
  // No SVG: it can carry scripts that run when its address is opened.
  if (!/^image\/(jpeg|png|webp|gif)$/.test(file.type)) throw new Error("Choose a JPG, PNG, WebP or GIF picture.");
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" }).catch(() => null);
  if (!bitmap) throw new Error("This picture could not be opened. Save it again as a JPG or PNG, then try that.");

  const scale = Math.min(1, MAX_WIDTH / bitmap.width);
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);
  let blob: Blob = file;
  // A GIF may be animated, which drawing it would lose.
  if (scale < 1 && file.type !== "image/gif") {
    const canvas = Object.assign(document.createElement("canvas"), { width, height });
    canvas.getContext("2d")!.drawImage(bitmap, 0, 0, width, height);
    blob = (await new Promise<Blob | null>((done) => canvas.toBlob(done, file.type, 0.85))) ?? file;
  }
  if (blob.size > MAX_BYTES) throw new Error("This picture is over 5 MB. Choose a smaller one.");

  const stored = ref(storage!, `insights/${Date.now()}_${file.name.replace(/[^\w.-]+/g, "-")}`);
  await uploadBytes(stored, blob);
  return { src: await getDownloadURL(stored), width, height };
}
