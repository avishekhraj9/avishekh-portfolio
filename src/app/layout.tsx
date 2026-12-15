import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { profile } from "@/profile";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const title = `${profile.name} | ${profile.headline}`;

export const metadata: Metadata = {
  title,
  description: profile.summary,
  keywords: [
    "Avishekh Raj",
    "Portfolio",
    "Wipro",
    "C#",
    "ASP.NET Core",
    "Microsoft Azure",
    "SQL Server",
    "ASP.NET Developer",
    "Machine Learning",
    "Data Science",
    "Python",
    "SQL",
    "Docker",
    "Tableau",
    "Computer Science",
  ],
  authors: [{ name: "Avishekh Raj" }],
  openGraph: {
    title,
    description: profile.summary,
    type: "website",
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
      className={`${inter.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg-primary text-text-primary font-sans">
        {children}
      </body>
    </html>
  );
}
