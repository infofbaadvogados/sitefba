import { ImageResponse } from "next/og";
import { getSiteConfig } from "@/lib/content/site";

export const alt =
  "FBA Advogados — Direito Societário, Holding Familiar e Planejamento Sucessório em São Paulo";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const site = getSiteConfig();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#240811",
          color: "#FFFFFF",
          padding: "72px 80px",
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "10px",
            backgroundColor: "#890D32",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              style={{
                width: "40px",
                height: "2px",
                backgroundColor: "#D9A45B",
              }}
            />
            <span
              style={{
                fontSize: "18px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#D9A45B",
                fontFamily: "sans-serif",
                fontWeight: 700,
              }}
            >
              {site.name}
            </span>
          </div>

          <span
            style={{
              fontSize: "16px",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#E4D4D8",
              fontFamily: "sans-serif",
            }}
          >
            Av. Paulista • São Paulo, SP
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "22px",
            maxWidth: "980px",
          }}
        >
          <div
            style={{
              fontSize: "60px",
              lineHeight: 1.12,
              fontWeight: 400,
              color: "#FFFFFF",
            }}
          >
            Direito Societário, Holding Familiar e Planejamento Sucessório
          </div>
          <div
            style={{
              fontSize: "25px",
              lineHeight: 1.45,
              color: "#E4D4D8",
              fontFamily: "sans-serif",
              maxWidth: "880px",
            }}
          >
            Organização jurídica clara para empresas, sócios e famílias empresárias, com atendimento direto na Avenida Paulista.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.16)",
            paddingTop: "26px",
            fontFamily: "sans-serif",
            fontSize: "17px",
            color: "#D9A45B",
          }}
        >
          <span>Holding Familiar • Acordo de Sócios • Governança • Sucessão • M&A</span>
          <span style={{ color: "#FFFFFF" }}>fbaadvogados.com.br</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
