import type { NextConfig } from 'next'
// Windows disallows the symlinks Next uses while tracing standalone output.
// Coolify builds on Linux, where the Dockerfile uses the standalone bundle.
const nextConfig: NextConfig = { poweredByHeader: false, output: process.platform === 'win32' ? undefined : 'standalone' }
export default nextConfig
