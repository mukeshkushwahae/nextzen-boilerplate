import { getPageSEO } from "@/lib/seo";

export const metadata = getPageSEO({
  title: "Page Not Found",
  description: "",
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
});

export default function NotFoundPage() {
  return <h1>Not Found</h1>;
}
