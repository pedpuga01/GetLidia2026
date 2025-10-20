export const boltConfig = {
  version: '1.0.0',
  environment: process.env.NODE_ENV || 'development',
  features: {
    errorHandling: true,
    performance: true,
    testing: true,
    seo: true,
    documentation: true
  }
};