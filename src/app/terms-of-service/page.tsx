import { getPageSEO } from "@/lib/seo";

export const metadata = getPageSEO({
  title: "Terms of Service",
  description: "",
  path: "/terms-of-service/",
});

export default function TermsofServicePage() {
  return <h1>Terms of Service</h1>;
}
