import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        // The old Vercel URL is still indexed and shared; send it to the real domain.
        source: "/:path*",
        has: [{ type: "host", value: "acifuentes.vercel.app" }],
        destination: "https://www.alancifuentes.com/:path*",
        statusCode: 301,
      },
      {
        // Morpheus was renamed to LeadQuality.
        source: "/:locale(en|es)/projects/morpheus-whatsapp-platform",
        destination: "/:locale/projects/leadquality-whatsapp-platform",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
