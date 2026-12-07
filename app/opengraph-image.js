import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Lawniche: Insolvency and Bankruptcy, Legal and Secretarial, Auditing and Taxation";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/logo-t.png"));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#fcfcfd" }}>
        <img src={`data:image/png;base64,${logo.toString("base64")}`} width={760} height={249} />
        <div style={{ display: "flex", marginTop: 48, fontSize: 32, color: "#0a2342" }}>
          Insolvency and Bankruptcy | Legal and Secretarial | Auditing and Taxation
        </div>
        <div style={{ position: "absolute", left: 0, bottom: 0, width: 1200, height: 14, display: "flex", background: "linear-gradient(90deg, #2565a3, #062c51, #129b93)" }} />
      </div>
    ),
    size
  );
}
