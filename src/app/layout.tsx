import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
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

export const metadata: Metadata = {
  title: "Avishekh Raj | Data Analyst & ASP.NET Developer",
  description:
    "Passionate Computer Science Engineering student skilled in Data Science, Machine Learning, ASP.NET development, SQL, Docker, and backend technologies. Building scalable applications, data-driven solutions, and modern web systems.",
  keywords: [
    "Avishekh Raj",
    "Portfolio",
    "Data Analyst",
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
    title: "Avishekh Raj | Data Analyst & ASP.NET Developer",
    description: "Passionate CS Engineering student building data-driven solutions and scalable applications.",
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
