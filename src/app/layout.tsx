import type { Metadata } from "next";
import { Anek_Latin, Inter } from "next/font/google";
import "./globals.css";
import ReduxWrapper from "@/redux/ReduxWrapper";
import { ClerkProvider } from "@clerk/nextjs";
import ClerkAuthProvider from "@/providers/ClerkAuthProvider";
import { Toaster } from "@/components/ui/sonner";

const anekLatin = Anek_Latin({
  variable: "--font-anek-latin",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Ishraq-Al-Adib",
  description:
    "i am a video editor and motion designer. i make videos for brands, agencies, and artists.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}>
      <html
        lang="en"
        className={`${anekLatin.variable} ${inter.variable} h-full antialiased`}
      >
        <body className="font-sans min-h-full flex flex-col">
          <ReduxWrapper>
            <ClerkAuthProvider>
              {children}
              <Toaster position="top-center" />
            </ClerkAuthProvider>
          </ReduxWrapper>
        </body>
      </html>
    </ClerkProvider>
  );
}