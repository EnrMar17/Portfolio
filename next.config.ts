import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // El español pasó a la raíz: los enlaces viejos a /es siguen funcionando.
  async redirects() {
    return [{ source: "/es", destination: "/", permanent: true }];
  },
};

export default nextConfig;
