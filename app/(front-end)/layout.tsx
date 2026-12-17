import "@/shared/styles/globals.css";
import QueryProvider from '@/providers/query-provider'
import type { Metadata } from "next";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "Nexora",
  description: "Nexora",
  icons: {
    icon: "https://res.cloudinary.com/dsnbjtkts/image/upload/v1797545300/copy_of_d1d3c978-8e27-40b2-b02f-f657756a3ddf_ff8xm3.webp",
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <QueryProvider>
            {children}
            <Toaster richColors position="bottom-right" />
        </QueryProvider>
      </body>
    </html>
  );
}
