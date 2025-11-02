import { getPageSEO } from "@/lib/seo";

export const metadata = getPageSEO({
  title: "Privacy Policy",
  description: "",
  path: "/privacy-policy/",
});

export default function PrivacyPolicyPage() {
  return <h1>Privacy Policy</h1>;
}
