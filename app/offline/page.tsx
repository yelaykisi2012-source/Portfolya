import type { Metadata } from "next";
import { BareChrome } from "@/components/bare-chrome";
import { OfflineScene } from "@/components/offline/scene";
import "./offline.css";

export const metadata: Metadata = {
  title: "offline — log off",
  description: "Everything you need to know before you finally log off.",
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return (
    <>
      <BareChrome />
      <OfflineScene />
    </>
  );
}
