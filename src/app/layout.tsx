import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "JD Visual Craft — Systems That Grow Businesses | John Dasoy",
    template: "%s | JD Visual Craft",
  },
  description:
    "John Dasoy builds GoHighLevel CRMs, sales funnels, workflow automation, and premium video content engineered to grow marketing agencies, coaches, SaaS teams, and high-ticket brands.",
  keywords: [
    "GoHighLevel Specialist",
    "CRM Automation",
    "Sales Funnel Builder",
    "Video Editor",
    "Motion Graphics Designer",
    "Landing Page Designer",
    "Workflow Automation",
  ],
  openGraph: {
    title: "JD Visual Craft — Systems That Grow Businesses",
    description:
      "Automation, funnels, and content engineered to generate leads while you sleep.",
    siteName: "JD Visual Craft",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "JD Visual Craft — Systems That Grow Businesses",
    description:
      "Automation, funnels, and content engineered to generate leads while you sleep.",
  },
  robots: {
    index: true,
    follow: true,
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
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-noise">
        <script
          // Blocking script: applies the stored theme before first paint to avoid a flash.
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('jdvc-theme');if(t==='light'){document.documentElement.classList.add('light')}}catch(e){}`,
          }}
        />
        <ThemeProvider>
          <LoadingScreen />
          <ScrollProgress />
          <CustomCursor />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
