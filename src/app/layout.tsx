import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mythos",
  description: "A local-first writing environment for novelists.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
