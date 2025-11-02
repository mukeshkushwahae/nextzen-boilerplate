import { getPageSEO } from "@/lib/seo";

export const metadata = getPageSEO({
  title: "DMCA Policy",
  description: "",
  path: "/dmca-policy/",
});

export default function DMCAPolicyPage() {
  return <h1>DMCA Policy</h1>;
}
