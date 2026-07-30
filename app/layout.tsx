import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const siteName = "УралСтройСталь";
const siteDescription =
  "ООО «УралСтройСталь» — проектирование, строительство, монтаж и демонтаж промышленных объектов. Генеральный подрядчик ПАО «ММК».";

export const metadata: Metadata = {
  metadataBase: new URL("https://uss-mgn.ru"),

  title: {
    default: "УралСтройСталь — промышленное строительство",
    template: "%s | УралСтройСталь",
  },

  description: siteDescription,

  applicationName: siteName,

  keywords: [
    "УралСтройСталь",
    "УСС",
    "промышленное строительство",
    "строительство Магнитогорск",
    "проектирование промышленных объектов",
    "строительно-монтажные работы",
    "промышленный монтаж",
    "демонтаж промышленных объектов",
    "генеральный подрядчик ММК",
    "ПАО ММК",
    "металлоконструкции",
    "инженерно-строительная компания",
  ],

  authors: [
    {
      name: "ООО «УралСтройСталь»",
    },
  ],

  creator: "ООО «УралСтройСталь»",
  publisher: "ООО «УралСтройСталь»",

  category: "construction",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: "/",
    siteName,
    title: "УралСтройСталь — инженерные решения для промышленности",
    description: siteDescription,
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "ООО «УралСтройСталь» — промышленное строительство",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "УралСтройСталь — инженерные решения для промышленности",
    description: siteDescription,
    images: ["/opengraph-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: [
      {
        url: "/favicon.ico",
      },
      {
        url: "/icon.png",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/apple-icon.png",
        type: "image/png",
      },
    ],
  },

  manifest: "/site.webmanifest",

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#07101b",
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#07101b] font-sans text-[#111827]">
        {children}
      </body>
    </html>
  );
}