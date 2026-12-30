const nextConfig = process.env.STATIC_EXPORT === '1' ? { output: 'export' } : {}

module.exports = nextConfig
