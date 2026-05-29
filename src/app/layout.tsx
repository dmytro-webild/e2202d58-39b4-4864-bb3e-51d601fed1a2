import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Poppins } from "next/font/google";



export const metadata: Metadata = {
  title: 'QUALLISEC LAVANDARIAS | Lavandaria & Engomadoria Profissional',
  description: 'Mais de 30 anos de experiência a cuidar da sua roupa com qualidade e eficiência. Serviços completos de lavandaria, limpeza a seco, engomadoria e arranjos de costura para todas as suas necessidades.',
  keywords: ["lavandaria, dry cleaning, engomadoria, limpeza de tapetes, limpeza de cortinas, arranjos de costura, recolha e entrega, wet clean, póvoa de varzim, vila do conde, quallisec"],
  openGraph: {
    "title": "QUALLISEC LAVANDARIAS | A Sua Lavandaria de Confiança",
    "description": "Serviços completos de lavandaria, limpeza a seco e engomadoria com mais de 30 anos de experiência.",
    "url": "https://quallisec-lavandarias.com",
    "siteName": "QUALLISEC LAVANDARIAS",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/laundry-warm-clothes-hamper-wash_169016-3756.jpg",
        "alt": "QUALLISEC LAVANDARIAS - Professional Laundry"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "QUALLISEC LAVANDARIAS | A Sua Lavandaria de Confiança",
    "description": "Serviços completos de lavandaria, limpeza a seco e engomadoria com mais de 30 anos de experiência.",
    "images": [
      "http://img.b2bpic.net/free-photo/laundry-warm-clothes-hamper-wash_169016-3756.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${poppins.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
