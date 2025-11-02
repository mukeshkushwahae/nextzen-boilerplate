import { getPageSEO } from "@/lib/seo";

export const metadata = getPageSEO({
  title: "Disclaimer",
  description: "",
  path: "/disclaimer/",
});

export default function DisclaimerPage() {
  return <h1>Disclaimer</h1>;
}
