import type { Metadata } from "next";
import { Overpass, Overpass_Mono } from "next/font/google";
import { Toaster } from "sonner";
import { ActiveSectionProvider } from "@/components/active-section-context";
import { ContactDialogProvider } from "@/components/contact-dialog-context";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const overpass = Overpass({
  variable: "--font-overpass",
  subsets: ["latin"],
  display: "swap",
});

const overpassMono = Overpass_Mono({
  variable: "--font-overpass-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nahid Hasan | Full-Stack Software Engineer",
  description:
    "Full-Stack Software Engineer with 4+ years of remote experience building data-intensive traffic-safety analytics SaaS with React, TypeScript, Node.js, and AWS serverless. Also runs Talkswarm: every customer enquiry answered in seconds, day and night.",
};

const themeScript = `
  (function() {
    const stored = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = stored === 'light' ? 'light' : stored === 'dark' ? 'dark' : (prefersDark ? 'dark' : 'light');
    document.documentElement.classList.add(theme);
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${overpass.variable} ${overpassMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <ActiveSectionProvider>
            <ContactDialogProvider>
              <Toaster
                position="bottom-right"
                richColors
                toastOptions={{
                  classNames: { toast: "rounded-sm! shadow-none!" },
                }}
              />
              <Nav />
              <div className="flex-1">{children}</div>
              <Footer />
            </ContactDialogProvider>
          </ActiveSectionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
