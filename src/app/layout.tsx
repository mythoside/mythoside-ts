import type { Metadata } from "next";
import { GlobalStyle } from "@/Design/GlobalStyle";

export const metadata: Metadata = {
  title: "Mythos",
  description: "A local-first writing environment for novelists.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
        <GlobalStyle />
      </head>
      <body>{children}</body>
    </html>
  );
}
