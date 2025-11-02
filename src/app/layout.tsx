import "../styles/index.css";
import { getDefaultViewport, getPageSEO } from "@/lib/seo";
import GoogleAnalytics from "@/lib/analytics";
import GoogleAdSense from "@/lib/adsense";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const viewport = getDefaultViewport();
export const metadata = getPageSEO({});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <GoogleAnalytics id={process.env.NEXT_PUBLIC_GA_ID!} />
        <GoogleAdSense id={process.env.NEXT_PUBLIC_ADSENSE_ID!} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
