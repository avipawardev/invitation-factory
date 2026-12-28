/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  distDir: process.env.NODE_ENV === "development" ? ".next" : "out",
  images: { unoptimized: true },
};
