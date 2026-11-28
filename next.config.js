/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  // Shown in the footer as the last-updated date.
  env: { BUILD_DATE: new Date().toISOString().slice(0, 10) },
  swcMinify: true,
  // GitHub Pages serves static files only.
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  // Set NEXT_PUBLIC_BASE_PATH=/repo-name when deploying to a project page
  // (https://user.github.io/repo-name). Leave empty for user.github.io.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || ''
}
