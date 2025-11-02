import { getPageSEO } from "@/lib/seo";

export const metadata = getPageSEO({
  title: "About Us",
  description: "",
  path: "/about-us/",
});

export default function AboutUsPage() {
  return <h1>About Us</h1>;
}
