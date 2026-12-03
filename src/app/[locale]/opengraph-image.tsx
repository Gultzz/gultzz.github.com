import { ImageResponse } from "next/og";
import { getPortfolio, isLocale } from "../../data/portfolio";

export const alt = "Gustavo Schultz — Fullstack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export const dynamic = "force-static";

export function generateStaticParams() {
  return [{ locale: "pt" }, { locale: "en" }];
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const data = getPortfolio(isLocale(locale) ? locale : "pt");

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background:
          // unslop-anything-ignore slop-gradient
          "radial-gradient(circle at 18% 15%, #181d43 0%, #24134a 48%, #12051d 100%)",
        color: "#f4f4f7",
        fontFamily: "system-ui, -apple-system, sans-serif",
        padding: "56px 68px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
          borderBottom: "1px solid rgba(244, 244, 247, 0.16)",
          paddingBottom: 22,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <svg width="46" height="46" viewBox="255 255 514 514" fill="none">
            <path
              d="M582.039 413.584C670.073 413.385 673.065 413.484 681.24 415.378C698.389 419.466 714.54 429.336 728.199 444.092C739.864 456.654 747.341 470.313 752.227 487.96C754.42 495.437 754.421 497.432 754.819 568.916C755.118 630.131 754.918 643.89 753.622 652.165C749.833 677.688 739.166 699.124 721.12 717.867C701.978 737.707 679.147 749.772 650.932 755.155C641.062 756.95 658.905 756.95 367.685 756.451L263 756.352L334.784 684.567H486.327C609.656 684.567 638.769 684.269 642.856 683.172C651.032 681.078 658.41 676.691 664.292 670.709C671.071 663.73 674.76 657.15 677.253 647.08C679.147 639.802 679.246 635.913 679.246 574.898C679.246 502.815 679.446 504.609 672.268 497.331C664.89 489.654 673.762 490.153 534.881 490.353C466.816 490.552 411.104 490.452 411.055 490.153C411.055 489.156 455.521 441.4 469.18 427.642C481.642 415.08 482.439 414.481 486.727 414.082C489.221 413.883 532.19 413.684 582.039 413.584ZM727.9 267.025C746.044 266.926 760.998 267.125 761 267.523C761 267.823 756.214 273.107 750.332 279.288C744.35 285.37 727.899 302.518 713.643 317.473L687.721 344.492L638.37 344.691C611.252 344.791 539.866 344.99 479.847 345.09C359.609 345.389 367.386 344.89 359.809 351.57C357.815 353.365 354.923 357.154 353.428 359.945L350.736 365.03L350.437 456.654C350.237 536.613 350.338 548.976 351.733 553.563C353.528 559.943 356.917 564.031 363.099 567.72L367.685 570.411L438.272 570.71L508.76 571.01V531.03H582.538V589.255C582.538 621.358 582.239 647.778 581.84 647.978C581.339 648.177 530.394 648.078 468.382 647.679C346.051 646.881 351.434 647.08 335.682 641.198C321.126 635.715 309.46 627.839 298.394 616.174C286.828 603.811 278.653 589.055 274.366 572.405L271.974 563.433L272.272 463.732C272.472 404.212 272.97 360.842 273.568 356.156C277.257 327.842 294.904 300.325 320.228 283.675C328.602 278.191 338.672 273.705 350.038 270.515L357.715 268.321L526.207 267.822C618.928 267.523 709.655 267.225 727.9 267.025Z"
              fill="#ffffff"
            />
          </svg>
          <span style={{ fontSize: 22, fontWeight: 700, color: "#a07cff" }}>
            {data.locationShort}
          </span>
        </div>
        <span style={{ fontSize: 22, color: "#b6b9c8" }}>{data.position}</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <strong
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 92,
            lineHeight: 0.96,
            letterSpacing: -4,
          }}
        >
          <span>{data.firstName}</span>
          <span style={{ color: "#b6b9c8" }}>
            {data.lastName}
            <span style={{ color: "#a07cff" }}>.</span>
          </span>
        </strong>
        <span
          style={{
            maxWidth: 880,
            fontSize: 25,
            lineHeight: 1.4,
            color: "#b6b9c8",
          }}
        >
          {data.intro}
        </span>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid rgba(244, 244, 247, 0.16)",
          paddingTop: 22,
          fontSize: 20,
          color: "#8f93a8",
        }}
      >
        <span>React · Next.js · Angular · React Native · C# (.NET) · NestJS</span>
        <span style={{ color: "#f4f4f7", fontWeight: 700 }}>
          gultzz.github.io
        </span>
      </div>
    </div>,
    size,
  );
}
