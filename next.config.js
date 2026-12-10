/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
];

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ];
  },
  async redirects() {
    return [
      // /agents dublowało tematy stron usługowych i nie było nigdzie linkowane —
      // 301 przenosi jego moc na hub usług. Plik strony zostaje w repo na wypadek powrotu.
      {
        source: '/agents',
        destination: '/uslugi',
        permanent: true,
      },
      // OpenClaw pokazujemy tylko przy ClawLabs, które na nim stoi. Stara strona
      // „OpenClaw Polska” sugerowała, że wdrażamy sam framework.
      {
        source: '/openclaw',
        destination: 'https://clawlabs.pro',
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
