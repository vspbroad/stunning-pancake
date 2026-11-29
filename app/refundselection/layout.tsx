import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Selection",
};

export default function RefundSelectionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
