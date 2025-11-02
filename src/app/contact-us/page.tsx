import { getPageSEO } from "@/lib/seo";

export const metadata = getPageSEO({
  title: "Contact Us",
  description: "",
  path: "/contact-us/",
});

export default function ContactUsPage() {
  return <h1>Contact Us</h1>;
}
