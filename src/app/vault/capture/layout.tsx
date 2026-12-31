import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quick Capture",
  robots: { index: false, follow: false },
};

export default function VaultCaptureLayout({ children }: { children: React.ReactNode }) {
  return children;
}
