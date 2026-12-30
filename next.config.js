/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  ...(process.env.STATIC_EXPORT ? { output: "export" } : {}),
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
    ] }];
  },
  trailingSlash: true,
  images: { unoptimized: true },
};
