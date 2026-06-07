import type { Metadata, Viewport } from "next";
import { Anton, Archivo } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const siteUrl = "https://aashi1511.github.io/portfolio";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Aashi Sharma — Data Scientist & AI / ML Engineer",
    template: "%s · Aashi Sharma",
  },
  description:
    "Aashi Sharma is a Data Scientist & AI Engineer (M.S. Data Science, Indiana University Bloomington) building LLM-powered systems, RAG pipelines, causal-inference workflows, and analytics dashboards.",
  keywords: [
    "Aashi Sharma", "Data Scientist", "AI Engineer", "Machine Learning Engineer",
    "Generative AI", "LLM", "RAG", "NLP", "Data Engineer", "LangChain", "Python", "SQL",
    "Indiana University Bloomington", "MS Data Science",
  ],
  authors: [{ name: "Aashi Sharma" }],
  openGraph: {
    title: "Aashi Sharma — Data Scientist & AI / ML Engineer",
    description:
      "Building LLM-powered systems, data pipelines, and analytics that turn complex data into trusted decisions.",
    url: siteUrl,
    siteName: "Aashi Sharma Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aashi Sharma — Data Scientist & AI / ML Engineer",
    description: "LLM systems, RAG, causal inference, and analytics. M.S. Data Science, IU Bloomington.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f5f4ec",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Aashi Sharma",
    jobTitle: "Data Scientist & AI/ML Engineer",
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Indiana University Bloomington" },
      { "@type": "CollegeOrUniversity", name: "Vellore Institute of Technology" },
    ],
    knowsAbout: ["Machine Learning", "Generative AI", "LLMs", "RAG", "NLP", "Data Engineering", "Causal Inference"],
    url: siteUrl,
    sameAs: [
      "https://linkedin.com/in/aashi-sharma-802324217",
      "https://github.com/aashi1511",
    ],
  };
  return (
    <html lang="en" className={`${anton.variable} ${archivo.variable}`}>
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
