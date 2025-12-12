
export const metadata = {
  title: "Endless Building | Driving Growth and Excellence Across Sectors",
  description:
    "Endless Building delivers tailored expertise and cutting-edge technology across multiple industries — driving sustainable growth and excellence.",
  keywords: [
    "Endless Building",
    "construction",
    "technology",
    "innovation",
    "multi-sector solutions",
    "engineering",
    "infrastructure",
  ],
  authors: [{ name: "Endless Building" }],
  

  openGraph: {
    title: "Endless Building | Driving Growth and Excellence Across Sectors",
    description:
      "Discover Endless Building — leading innovation and excellence across construction, technology, and infrastructure sectors.",
   
    siteName: "Endless Building",

    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Endless Building | Driving Growth and Excellence",
    description:
      "Multi-language website showcasing Endless Building’s innovation and sector expertise.",

    creator: "@EndlessBuilding", 
  },
};


export default function RootLayout({ children }) {
  return (
    <html lang="en">
            <head>
        {/* preload script */}
        <link rel="preload" as="script" href="/path/to/ogl.min.js" />

        {/* load OGL before anything else */}
        <script src="/path/to/ogl.min.js" strategy="beforeInteractive"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
