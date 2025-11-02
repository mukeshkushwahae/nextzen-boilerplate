import { getPageSEO } from "@/lib/seo";

export const metadata = getPageSEO({
  title: "Cookie Policy",
  description: "",
  path: "/cookie-policy/",
});

export default function CookiePolicyPage() {
  return <h1>Cookie Policy</h1>;
}
