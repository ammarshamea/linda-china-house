// Image loader for the static export: there is no image server, so serve files as-is
// and prefix local paths with the base path (next/image does not add it on its own).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function imageLoader({ src }: { src: string; width: number; quality?: number }) {
  return src.startsWith("/") ? `${basePath}${src}` : src;
}
