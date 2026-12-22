/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  serverExternalPackages: ["mysql2"],
  experimental: {
    // Requests through middleware are buffered and capped (default 10 MB). Uploads allow a 10 MB
    // image (src/app/api/admin/uploads/route.ts), plus room for the multipart headers.
    middlewareClientMaxBodySize: "12mb",
  },
};

export default nextConfig;
