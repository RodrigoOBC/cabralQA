import { notFound } from "next/navigation";
import { blogEnabled } from "@/lib/feature-flags";

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  if (!blogEnabled) notFound();
  return children;
}
