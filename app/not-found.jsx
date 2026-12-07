import Link from "next/link";
import { Frame, PageHead } from "../components/Chrome";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <Frame>
      <PageHead trail={[{ name: "Home", path: "/" }, { name: "Not found", path: "/404" }]} title="That page is not here" lede="The link may be old or mistyped." />
      <div className="wrap ex-sec pg-body">
        <Link className="text-link" href="/services">Browse our services</Link>
      </div>
    </Frame>
  );
}
