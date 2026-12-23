/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  // /api 요청을 페르소나 백엔드로 넘깁니다. heeda(8080)와 함께 켤 수 있게 8081을 씁니다.
  async rewrites() {
    return [{ source: "/api/:path*", destination: "http://127.0.0.1:8081/api/:path*" }];
  },
};

export default nextConfig;
